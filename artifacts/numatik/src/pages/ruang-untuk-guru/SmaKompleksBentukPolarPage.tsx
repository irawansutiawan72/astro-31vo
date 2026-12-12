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
  examples: ExampleCopy[];
};

const id = {
  title: "Bentuk Polar: Konversi Bentuk, Perkalian, dan Pembagian",
  eyebrow: "BILANGAN KOMPLEKS · PEMINATAN MIPA · BUKU ANIMASI SMA",
  intro:
    "Bilangan kompleks bisa ditulis dengan koordinat, atau lewat panjang dan arah. Bentuk polar membuat perkalian dan pembagian terasa lebih ringkas. Yuk, ubah bentuknya lalu lihat bagaimana modulus dan argumen bekerja sama!",
  back: "Kembali ke Bilangan Kompleks",
  summaryTitle: "Ringkasan Intisari",
  summary:
    "Bentuk polar menulis bilangan kompleks sebagai panjang $r$ dan sudut $\\theta$. Untuk mengalikan, kalikan panjang dan jumlahkan sudut; untuk membagi, bagi panjang dan kurangkan sudut.",
  polarTitle: "Kenalan dengan Bentuk Polar",
  polarText:
    "Jika $z=a+bi$, maka $r=|z|$ dan $\\theta$ adalah salah satu argumennya. Hubungannya dengan bentuk aljabar adalah $a=r\\cos\\theta$ dan $b=r\\sin\\theta$.",
  conversionTitle: "Bolak-balik Antar Bentuk",
  conversionText:
    "Dari bentuk aljabar, hitung $r=\\sqrt{a^2+b^2}$ lalu tentukan sudut dengan memperhatikan kuadran. Dari bentuk polar, gunakan kosinus dan sinus untuk memperoleh komponen real dan imajiner.",
  operationTitle: "Kali dan Bagi Lebih Ringkas",
  operationText:
    "Perkalian polar mengalikan modulus dan menjumlahkan argumen. Pembagian polar membagi modulus dan mengurangkan argumen pembagi dari argumen yang dibagi.",
  formulaLabel: "Rumus inti",
  examplesTitle: "Contoh dan Pembahasan",
  questionLabel: "Soal",
  solutionLabel: "Langkah demi langkah",
  answerLabel: "Jawaban",
  easyLabel: "Mudah",
  mediumLabel: "Sedang",
  hardLabel: "Sulit",
  visualTitle: "Studio Bentuk Polar",
  visualIntro:
    "Atur modulus dan argumen dua bilangan. Pilih konversi, perkalian, atau pembagian untuk melihat bentuk polar, bentuk aljabar, dan gerak titiknya pada diagram.",
  chartAria: "Diagram Argand interaktif yang menampilkan dua bilangan polar dan hasil operasinya.",
  realAxis: "Sumbu real",
  imaginaryAxis: "Sumbu imajiner",
  z1Modulus: "Modulus bilangan pertama",
  z1Argument: "Argumen bilangan pertama (derajat)",
  z2Modulus: "Modulus bilangan kedua",
  z2Argument: "Argumen bilangan kedua (derajat)",
  convertMode: "Konversi ke aljabar",
  multiplyMode: "Kalikan",
  divideMode: "Bagi",
  degrees: "Derajat",
  radians: "Radian",
  polarOutput: "Hasil bentuk polar",
  rectangularOutput: "Hasil bentuk aljabar",
  zeroDivisorWarning: "Pembagi tidak boleh bernilai nol. Atur modulus bilangan kedua lebih dari nol.",
  zeroArgumentWarning: "Bilangan nol tidak memiliki argumen.",
  firstLegend: "Bilangan pertama",
  secondLegend: "Bilangan kedua",
  resultLegend: "Hasil",
  reset: "Atur ulang",
  tipTitle: "Trik jitu",
  tip:
    "Pastikan sudut mengarah ke kuadran yang benar sebelum mengubah bentuk. Saat membagi, urutannya penting: argumen pembilang dikurangi argumen penyebut.",
  outroTitle: "Bentuk polar siap diajak berhitung!",
  outro:
    "Coba ubah sudut dan modulus di Studio, lalu cocokkan hasil polar dengan koordinat kartesiusnya. Aturan kali-bagi ini menjadi bekal penting untuk Teorema De Moivre!",
  sections: [
    {
      title: "Mengubah Bentuk Aljabar dan Polar",
      summary:
        "Bentuk polar menampilkan jarak titik dari pusat dan sudut arahnya. Gunakan Pythagoras untuk modulus serta periksa kuadran sebelum menentukan argumen.",
      examples: [
        {
          title: "Dari bentuk aljabar ke polar",
          prompt: "Tuliskan bilangan ini dalam bentuk polar dengan argumen utama.",
          questionMath: "z=1+\\sqrt{3}i",
          steps: [
            { text: "Hitung modulusnya dari bagian real dan imajiner.", math: "r=|z|=\\sqrt{1^2+(\\sqrt{3})^2}=2" },
            { text: "Titiknya di kuadran I dan nilai tangen sudutnya $\\sqrt{3}$.", math: "\\theta=\\frac{\\pi}{3}" },
            { text: "Masukkan modulus dan sudut ke bentuk polar.", math: "z=2\\left(\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}\\right)" },
          ],
          answerMath: "z=2\\left(\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}\\right)",
          conclusion: "Modulus 2 memberi panjang vektor, sedangkan sudut $\\pi/3$ memberi arahnya.",
        },
        {
          title: "Menentukan sudut di kuadran II",
          prompt: "Ubah bilangan ini ke bentuk polar dengan sudut dalam derajat dan radian.",
          questionMath: "z=-\\sqrt{3}+i",
          steps: [
            { text: "Tentukan panjang vektor dari titik asal.", math: "r=\\sqrt{(-\\sqrt{3})^2+1^2}=2" },
            { text: "Titik berada di kuadran II dengan sudut acuan $\\pi/6$.", math: "\\theta=\\pi-\\frac{\\pi}{6}=\\frac{5\\pi}{6}=150^\\circ" },
            { text: "Tuliskan bentuk polar lengkapnya.", math: "z=2\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)" },
          ],
          answerMath: "z=2\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)",
          conclusion: "Pemeriksaan kuadran memastikan sudutnya $150^\\circ$, bukan sudut acuan $30^\\circ$.",
        },
        {
          title: "Dari polar kembali ke bentuk aljabar",
          prompt: "Ubah bilangan polar berikut menjadi bentuk $a+bi$.",
          questionMath: "z=3\\left(\\cos\\frac{\\pi}{4}+i\\sin\\frac{\\pi}{4}\\right)",
          steps: [
            { text: "Gunakan kosinus untuk komponen real.", math: "a=3\\cos\\frac{\\pi}{4}=\\frac{3\\sqrt{2}}{2}" },
            { text: "Gunakan sinus untuk koefisien imajiner.", math: "b=3\\sin\\frac{\\pi}{4}=\\frac{3\\sqrt{2}}{2}" },
            { text: "Gabungkan kedua komponen.", math: "z=\\frac{3\\sqrt{2}}{2}+\\frac{3\\sqrt{2}}{2}i" },
          ],
          answerMath: "z=\\frac{3\\sqrt{2}}{2}+\\frac{3\\sqrt{2}}{2}i",
          conclusion: "Nilai $a=r\\cos\\theta$ dan $b=r\\sin\\theta$ mengembalikan koordinat kompleksnya.",
        },
      ],
    },
    {
      title: "Perkalian Bilangan Kompleks dalam Bentuk Polar",
      summary:
        "Kalikan modulus kedua bilangan, lalu jumlahkan argumennya. Bentuk polar menghindarkan kita dari pengembangan banyak suku.",
      examples: [
        {
          title: "Perkalian dengan sudut istimewa",
          prompt: "Hitung hasil kali dalam bentuk polar dan bentuk aljabar.",
          questionMath: "z_1=2\\left(\\cos\\frac{\\pi}{6}+i\\sin\\frac{\\pi}{6}\\right),\\quad z_2=3\\left(\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}\\right)",
          steps: [
            { text: "Kalikan modulusnya.", math: "r_1r_2=2\\cdot3=6" },
            { text: "Jumlahkan argumen kedua faktor.", math: "\\theta_1+\\theta_2=\\frac{\\pi}{6}+\\frac{\\pi}{3}=\\frac{\\pi}{2}" },
            { text: "Susun bentuk polar dan kenali koordinatnya.", math: "z_1z_2=6\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)=6i" },
          ],
          answerMath: "z_1z_2=6i",
          conclusion: "Panjang hasilnya 6 dan arahnya $\\pi/2$, tepat pada sumbu imajiner positif.",
        },
        {
          title: "Membandingkan hasil polar dan aljabar",
          prompt: "Kalikan kedua bilangan, lalu nyatakan hasilnya dalam dua bentuk.",
          questionMath: "z_1=1+i,\\quad z_2=1+\\sqrt{3}i",
          steps: [
            { text: "Tentukan modulus dan argumen setiap faktor.", math: "|z_1|=\\sqrt{2},\\quad\\arg(z_1)=\\frac{\\pi}{4};\\qquad |z_2|=2,\\quad\\arg(z_2)=\\frac{\\pi}{3}" },
            { text: "Gunakan aturan kali pada bentuk polar.", math: "|z_1z_2|=2\\sqrt{2},\\quad\\arg(z_1z_2)=\\frac{7\\pi}{12}" },
            { text: "Kalikan bentuk aljabar untuk memperoleh komponennya.", math: "(1+i)(1+\\sqrt{3}i)=(1-\\sqrt{3})+(1+\\sqrt{3})i" },
          ],
          answerMath: "z_1z_2=(1-\\sqrt{3})+(1+\\sqrt{3})i=2\\sqrt{2}\\left(\\cos\\frac{7\\pi}{12}+i\\sin\\frac{7\\pi}{12}\\right)",
          conclusion: "Kedua cara cocok: modulusnya $2\\sqrt{2}$ dan argumennya $7\\pi/12$.",
        },
        {
          title: "Menentukan faktor dari hasil kali",
          prompt: "Bilangan $z$ dikalikan dengan bilangan polar yang diketahui. Tentukan $z$.",
          questionMath: "z\\cdot\\frac{1}{2}\\left(\\cos\\left(-\\frac{\\pi}{3}\\right)+i\\sin\\left(-\\frac{\\pi}{3}\\right)\\right)=2i",
          steps: [
            { text: "Ubah hasil $2i$ ke bentuk polar.", math: "2i=2\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)" },
            { text: "Bagi modulus hasil dengan modulus faktor yang diketahui.", math: "r=\\frac{2}{1/2}=4" },
            { text: "Kurangkan argumen faktor dari argumen hasil.", math: "\\theta=\\frac{\\pi}{2}-\\left(-\\frac{\\pi}{3}\\right)=\\frac{5\\pi}{6}" },
          ],
          answerMath: "z=4\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)",
          conclusion: "Untuk mencari faktor yang hilang, gunakan aturan pembagian pada modulus dan argumen.",
        },
      ],
    },
    {
      title: "Pembagian Bilangan Kompleks dalam Bentuk Polar",
      summary:
        "Bagi modulus pembilang dengan modulus penyebut. Setelah itu, kurangkan argumen penyebut dari argumen pembilang. Pembagi harus bukan nol.",
      examples: [
        {
          title: "Pembagian yang berujung pada sumbu imajiner",
          prompt: "Hitung hasil bagi dalam bentuk polar dan bentuk aljabar.",
          questionMath: "\\frac{6\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)}{2\\left(\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}\\right)}",
          steps: [
            { text: "Bagi modulus pembilang dengan modulus penyebut.", math: "r=\\frac{6}{2}=3" },
            { text: "Kurangkan argumen penyebut dari argumen pembilang.", math: "\\theta=\\frac{5\\pi}{6}-\\frac{\\pi}{3}=\\frac{\\pi}{2}" },
            { text: "Tuliskan hasil polar dan sederhanakan.", math: "z=3\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)=3i" },
          ],
          answerMath: "z=3i",
          conclusion: "Hasil baginya memiliki modulus 3 dan terletak pada sumbu imajiner positif.",
        },
        {
          title: "Membagi bentuk aljabar dengan aturan polar",
          prompt: "Tentukan hasil bagi berikut memakai modulus dan argumen.",
          questionMath: "\\frac{1+i}{\\sqrt{3}+i}",
          steps: [
            { text: "Nyatakan modulus serta argumen kedua bilangan.", math: "|1+i|=\\sqrt{2},\\quad\\arg(1+i)=\\frac{\\pi}{4};\\qquad |\\sqrt{3}+i|=2,\\quad\\arg(\\sqrt{3}+i)=\\frac{\\pi}{6}" },
            { text: "Bagi modulus dan kurangkan argumennya.", math: "r=\\frac{\\sqrt{2}}{2},\\quad\\theta=\\frac{\\pi}{4}-\\frac{\\pi}{6}=\\frac{\\pi}{12}" },
            { text: "Periksa dengan merasionalkan penyebut.", math: "\\frac{1+i}{\\sqrt{3}+i}=\\frac{(\\sqrt{3}+1)+(\\sqrt{3}-1)i}{4}" },
          ],
          answerMath: "\\frac{1+i}{\\sqrt{3}+i}=\\frac{(\\sqrt{3}+1)+(\\sqrt{3}-1)i}{4}=\\frac{\\sqrt{2}}{2}\\left(\\cos\\frac{\\pi}{12}+i\\sin\\frac{\\pi}{12}\\right)",
          conclusion: "Modulus hasil bagi adalah $\\sqrt{2}/2$, dengan arah $\\pi/12$.",
        },
        {
          title: "Menerapkan pembagian pada sudut lebih dari satu putaran",
          prompt: "Tentukan bentuk polar utama dari hasil bagi ini.",
          questionMath: "\\frac{5\\left(\\cos\\frac{7\\pi}{6}+i\\sin\\frac{7\\pi}{6}\\right)}{2\\left(\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}\\right)}",
          steps: [
            { text: "Bagi panjang kedua bilangan.", math: "r=\\frac{5}{2}" },
            { text: "Kurangkan sudutnya dan sederhanakan.", math: "\\theta=\\frac{7\\pi}{6}-\\frac{\\pi}{3}=\\frac{5\\pi}{6}" },
            { text: "Tuliskan hasil dalam bentuk polar.", math: "z=\\frac{5}{2}\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)" },
          ],
          answerMath: "z=\\frac{5}{2}\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)",
          conclusion: "Argumen hasil sudah berada pada interval utama $(-\\pi,\\pi]$.",
        },
      ],
    },
  ],
};

type LessonCopy = typeof id;

const en: LessonCopy = {
  title: "Polar Form: Conversion, Multiplication, and Division",
  eyebrow: "COMPLEX NUMBERS · MATHEMATICS SPECIALIZATION · HIGH SCHOOL ANIMATED BOOK",
  intro:
    "A complex number can be described by coordinates or by its length and direction. Polar form makes multiplication and division feel much shorter. Let’s convert between forms and see modulus and argument work together!",
  back: "Back to Complex Numbers",
  summaryTitle: "Key Takeaways",
  summary:
    "Polar form writes a complex number using its length $r$ and angle $\\theta$. To multiply, multiply lengths and add angles; to divide, divide lengths and subtract angles.",
  polarTitle: "Meet Polar Form",
  polarText:
    "For $z=a+bi$, we have $r=|z|$ and $\\theta$ is an argument of $z$. The connection to rectangular form is $a=r\\cos\\theta$ and $b=r\\sin\\theta$.",
  conversionTitle: "Convert in Either Direction",
  conversionText:
    "From rectangular form, find $r=\\sqrt{a^2+b^2}$ and determine the angle with the quadrant in mind. From polar form, use cosine and sine to recover the real and imaginary components.",
  operationTitle: "Shortcuts for Products and Quotients",
  operationText:
    "Polar multiplication multiplies moduli and adds arguments. Polar division divides moduli and subtracts the divisor’s argument from the dividend’s.",
  formulaLabel: "Core formulas",
  examplesTitle: "Examples and Solutions",
  questionLabel: "Question",
  solutionLabel: "Step-by-step solution",
  answerLabel: "Answer",
  easyLabel: "Easy",
  mediumLabel: "Medium",
  hardLabel: "Hard",
  visualTitle: "Polar Form Studio",
  visualIntro:
    "Adjust the moduli and arguments of two numbers. Choose conversion, multiplication, or division to see polar form, rectangular form, and the moving points on the diagram.",
  chartAria: "Interactive Argand diagram showing two polar numbers and the operation result.",
  realAxis: "Real axis",
  imaginaryAxis: "Imaginary axis",
  z1Modulus: "First number’s modulus",
  z1Argument: "First number’s argument (degrees)",
  z2Modulus: "Second number’s modulus",
  z2Argument: "Second number’s argument (degrees)",
  convertMode: "Convert to rectangular",
  multiplyMode: "Multiply",
  divideMode: "Divide",
  degrees: "Degrees",
  radians: "Radians",
  polarOutput: "Polar-form result",
  rectangularOutput: "Rectangular-form result",
  zeroDivisorWarning: "The divisor cannot be zero. Set the second number’s modulus above zero.",
  zeroArgumentWarning: "Zero has no argument.",
  firstLegend: "First number",
  secondLegend: "Second number",
  resultLegend: "Result",
  reset: "Reset",
  tipTitle: "Quick tip",
  tip:
    "Check the quadrant before converting forms. For division, order matters: subtract the denominator’s argument from the numerator’s.",
  outroTitle: "Polar form is ready for action!",
  outro:
    "Change the angles and moduli in the studio, then compare the polar result with its Cartesian coordinates. These product and quotient rules set you up for De Moivre’s theorem!",
  sections: [
    {
      title: "Converting Between Rectangular and Polar Forms",
      summary:
        "Polar form shows a point’s distance from the origin and its direction. Use Pythagoras for the modulus, and check the quadrant before choosing the argument.",
      examples: [
        {
          title: "From rectangular form to polar form",
          prompt: "Write this number in polar form using its principal argument.",
          questionMath: "z=1+\\sqrt{3}i",
          steps: [
            { text: "Find the modulus from the real and imaginary components.", math: "r=|z|=\\sqrt{1^2+(\\sqrt{3})^2}=2" },
            { text: "The point is in quadrant I and its tangent ratio is $\\sqrt{3}$.", math: "\\theta=\\frac{\\pi}{3}" },
            { text: "Place the modulus and angle into polar form.", math: "z=2\\left(\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}\\right)" },
          ],
          answerMath: "z=2\\left(\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}\\right)",
          conclusion: "The modulus 2 gives the vector’s length, and the angle $\\pi/3$ gives its direction.",
        },
        {
          title: "Choosing an angle in quadrant II",
          prompt: "Convert this number to polar form, giving the angle in degrees and radians.",
          questionMath: "z=-\\sqrt{3}+i",
          steps: [
            { text: "Find the vector’s length from the origin.", math: "r=\\sqrt{(-\\sqrt{3})^2+1^2}=2" },
            { text: "The point is in quadrant II, with reference angle $\\pi/6$.", math: "\\theta=\\pi-\\frac{\\pi}{6}=\\frac{5\\pi}{6}=150^\\circ" },
            { text: "Write the complete polar form.", math: "z=2\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)" },
          ],
          answerMath: "z=2\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)",
          conclusion: "Checking the quadrant gives $150^\\circ$, not the $30^\\circ$ reference angle.",
        },
        {
          title: "From polar form back to rectangular form",
          prompt: "Convert this polar number into the form $a+bi$.",
          questionMath: "z=3\\left(\\cos\\frac{\\pi}{4}+i\\sin\\frac{\\pi}{4}\\right)",
          steps: [
            { text: "Use cosine to find the real component.", math: "a=3\\cos\\frac{\\pi}{4}=\\frac{3\\sqrt{2}}{2}" },
            { text: "Use sine to find the imaginary coefficient.", math: "b=3\\sin\\frac{\\pi}{4}=\\frac{3\\sqrt{2}}{2}" },
            { text: "Combine the two components.", math: "z=\\frac{3\\sqrt{2}}{2}+\\frac{3\\sqrt{2}}{2}i" },
          ],
          answerMath: "z=\\frac{3\\sqrt{2}}{2}+\\frac{3\\sqrt{2}}{2}i",
          conclusion: "The rules $a=r\\cos\\theta$ and $b=r\\sin\\theta$ recover the rectangular coordinates.",
        },
      ],
    },
    {
      title: "Multiplying Complex Numbers in Polar Form",
      summary:
        "Multiply the two moduli, then add their arguments. Polar form saves you from expanding a long product of terms.",
      examples: [
        {
          title: "Multiplying special angles",
          prompt: "Find the product in polar and rectangular form.",
          questionMath: "z_1=2\\left(\\cos\\frac{\\pi}{6}+i\\sin\\frac{\\pi}{6}\\right),\\quad z_2=3\\left(\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}\\right)",
          steps: [
            { text: "Multiply the moduli.", math: "r_1r_2=2\\cdot3=6" },
            { text: "Add the arguments of the two factors.", math: "\\theta_1+\\theta_2=\\frac{\\pi}{6}+\\frac{\\pi}{3}=\\frac{\\pi}{2}" },
            { text: "Write the polar product and recognize its coordinates.", math: "z_1z_2=6\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)=6i" },
          ],
          answerMath: "z_1z_2=6i",
          conclusion: "The result has modulus 6 and argument $\\pi/2$, right on the positive imaginary axis.",
        },
        {
          title: "Comparing polar and rectangular results",
          prompt: "Multiply the numbers and express the result in both forms.",
          questionMath: "z_1=1+i,\\quad z_2=1+\\sqrt{3}i",
          steps: [
            { text: "Find each factor’s modulus and argument.", math: "|z_1|=\\sqrt{2},\\quad\\arg(z_1)=\\frac{\\pi}{4};\\qquad |z_2|=2,\\quad\\arg(z_2)=\\frac{\\pi}{3}" },
            { text: "Apply the polar multiplication rule.", math: "|z_1z_2|=2\\sqrt{2},\\quad\\arg(z_1z_2)=\\frac{7\\pi}{12}" },
            { text: "Multiply in rectangular form to obtain the components.", math: "(1+i)(1+\\sqrt{3}i)=(1-\\sqrt{3})+(1+\\sqrt{3})i" },
          ],
          answerMath: "z_1z_2=(1-\\sqrt{3})+(1+\\sqrt{3})i=2\\sqrt{2}\\left(\\cos\\frac{7\\pi}{12}+i\\sin\\frac{7\\pi}{12}\\right)",
          conclusion: "Both methods agree: the modulus is $2\\sqrt{2}$ and the argument is $7\\pi/12$.",
        },
        {
          title: "Finding an unknown factor",
          prompt: "The number $z$ is multiplied by a known polar number. Find $z$.",
          questionMath: "z\\cdot\\frac{1}{2}\\left(\\cos\\left(-\\frac{\\pi}{3}\\right)+i\\sin\\left(-\\frac{\\pi}{3}\\right)\\right)=2i",
          steps: [
            { text: "Write the product $2i$ in polar form.", math: "2i=2\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)" },
            { text: "Divide the product modulus by the known factor’s modulus.", math: "r=\\frac{2}{1/2}=4" },
            { text: "Subtract the known factor’s argument from the product’s argument.", math: "\\theta=\\frac{\\pi}{2}-\\left(-\\frac{\\pi}{3}\\right)=\\frac{5\\pi}{6}" },
          ],
          answerMath: "z=4\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)",
          conclusion: "To find a missing factor, use the quotient rules for both modulus and argument.",
        },
      ],
    },
    {
      title: "Dividing Complex Numbers in Polar Form",
      summary:
        "Divide the numerator’s modulus by the denominator’s modulus. Then subtract the denominator’s argument from the numerator’s. The divisor must not be zero.",
      examples: [
        {
          title: "A quotient on the imaginary axis",
          prompt: "Find the quotient in polar and rectangular form.",
          questionMath: "\\frac{6\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)}{2\\left(\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}\\right)}",
          steps: [
            { text: "Divide the numerator’s modulus by the denominator’s.", math: "r=\\frac{6}{2}=3" },
            { text: "Subtract the denominator’s argument from the numerator’s.", math: "\\theta=\\frac{5\\pi}{6}-\\frac{\\pi}{3}=\\frac{\\pi}{2}" },
            { text: "Write the polar result and simplify.", math: "z=3\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)=3i" },
          ],
          answerMath: "z=3i",
          conclusion: "The quotient has modulus 3 and lies on the positive imaginary axis.",
        },
        {
          title: "Dividing rectangular numbers with polar rules",
          prompt: "Find this quotient using modulus and argument.",
          questionMath: "\\frac{1+i}{\\sqrt{3}+i}",
          steps: [
            { text: "Write the modulus and argument of each number.", math: "|1+i|=\\sqrt{2},\\quad\\arg(1+i)=\\frac{\\pi}{4};\\qquad |\\sqrt{3}+i|=2,\\quad\\arg(\\sqrt{3}+i)=\\frac{\\pi}{6}" },
            { text: "Divide the moduli and subtract the arguments.", math: "r=\\frac{\\sqrt{2}}{2},\\quad\\theta=\\frac{\\pi}{4}-\\frac{\\pi}{6}=\\frac{\\pi}{12}" },
            { text: "Check by rationalizing the denominator.", math: "\\frac{1+i}{\\sqrt{3}+i}=\\frac{(\\sqrt{3}+1)+(\\sqrt{3}-1)i}{4}" },
          ],
          answerMath: "\\frac{1+i}{\\sqrt{3}+i}=\\frac{(\\sqrt{3}+1)+(\\sqrt{3}-1)i}{4}=\\frac{\\sqrt{2}}{2}\\left(\\cos\\frac{\\pi}{12}+i\\sin\\frac{\\pi}{12}\\right)",
          conclusion: "The quotient’s modulus is $\\sqrt{2}/2$ and its direction is $\\pi/12$.",
        },
        {
          title: "Dividing angles across a full turn",
          prompt: "Find the principal polar form of this quotient.",
          questionMath: "\\frac{5\\left(\\cos\\frac{7\\pi}{6}+i\\sin\\frac{7\\pi}{6}\\right)}{2\\left(\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}\\right)}",
          steps: [
            { text: "Divide the lengths of the two numbers.", math: "r=\\frac{5}{2}" },
            { text: "Subtract the angles and simplify.", math: "\\theta=\\frac{7\\pi}{6}-\\frac{\\pi}{3}=\\frac{5\\pi}{6}" },
            { text: "Write the result in polar form.", math: "z=\\frac{5}{2}\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)" },
          ],
          answerMath: "z=\\frac{5}{2}\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)",
          conclusion: "The resulting argument is already in the principal interval $(-\\pi,\\pi]$.",
        },
      ],
    },
  ],
};

const msMY: LessonCopy = {
  title: "Bentuk Kutub: Penukaran, Pendaraban dan Pembahagian",
  eyebrow: "NOMBOR KOMPLEKS · PENGKHUSUSAN MATEMATIK · BUKU ANIMASI SEKOLAH MENENGAH",
  intro:
    "Nombor kompleks boleh ditulis melalui koordinat, atau melalui panjang dan arah. Bentuk kutub menjadikan pendaraban dan pembahagian lebih ringkas. Jom tukar bentuk dan lihat modulus serta argumen bekerjasama!",
  back: "Kembali ke Nombor Kompleks",
  summaryTitle: "Inti Pati",
  summary:
    "Bentuk kutub menulis nombor kompleks menggunakan panjang $r$ dan sudut $\\theta$. Untuk mendarab, darabkan panjang dan tambah sudut; untuk membahagi, bahagikan panjang dan tolak sudut.",
  polarTitle: "Kenali Bentuk Kutub",
  polarText:
    "Bagi $z=a+bi$, $r=|z|$ dan $\\theta$ ialah salah satu argumen $z$. Hubungannya dengan bentuk algebra ialah $a=r\\cos\\theta$ dan $b=r\\sin\\theta$.",
  conversionTitle: "Tukar dalam Kedua-dua Arah",
  conversionText:
    "Daripada bentuk algebra, cari $r=\\sqrt{a^2+b^2}$ dan tentukan sudut dengan mengambil kira kuadran. Daripada bentuk kutub, gunakan kosinus dan sinus untuk mendapatkan komponen nyata dan imajiner.",
  operationTitle: "Pendaraban dan Pembahagian Lebih Ringkas",
  operationText:
    "Pendaraban kutub mendarabkan modulus dan menjumlahkan argumen. Pembahagian kutub membahagikan modulus dan menolak argumen pembahagi daripada argumen yang dibahagi.",
  formulaLabel: "Rumus utama",
  examplesTitle: "Contoh dan Penyelesaian",
  questionLabel: "Soalan",
  solutionLabel: "Penyelesaian langkah demi langkah",
  answerLabel: "Jawapan",
  easyLabel: "Mudah",
  mediumLabel: "Sederhana",
  hardLabel: "Sukar",
  visualTitle: "Studio Bentuk Kutub",
  visualIntro:
    "Laraskan modulus dan argumen dua nombor. Pilih penukaran, pendaraban atau pembahagian untuk melihat bentuk kutub, bentuk algebra dan pergerakan titik pada rajah.",
  chartAria: "Rajah Argand interaktif yang menunjukkan dua nombor kutub dan hasil operasinya.",
  realAxis: "Paksi nyata",
  imaginaryAxis: "Paksi imajiner",
  z1Modulus: "Modulus nombor pertama",
  z1Argument: "Argumen nombor pertama (darjah)",
  z2Modulus: "Modulus nombor kedua",
  z2Argument: "Argumen nombor kedua (darjah)",
  convertMode: "Tukar kepada algebra",
  multiplyMode: "Darab",
  divideMode: "Bahagi",
  degrees: "Darjah",
  radians: "Radian",
  polarOutput: "Hasil bentuk kutub",
  rectangularOutput: "Hasil bentuk algebra",
  zeroDivisorWarning: "Pembahagi tidak boleh sifar. Tetapkan modulus nombor kedua melebihi sifar.",
  zeroArgumentWarning: "Nombor sifar tidak mempunyai argumen.",
  firstLegend: "Nombor pertama",
  secondLegend: "Nombor kedua",
  resultLegend: "Hasil",
  reset: "Tetapkan semula",
  tipTitle: "Petua pantas",
  tip:
    "Pastikan sudut menunjuk ke kuadran yang betul sebelum menukar bentuk. Untuk pembahagian, tertib penting: tolak argumen penyebut daripada argumen pengangka.",
  outroTitle: "Bentuk kutub sedia untuk beraksi!",
  outro:
    "Ubah sudut dan modulus dalam Studio, kemudian bandingkan hasil kutub dengan koordinat Kartesiusnya. Peraturan darab dan bahagi ini menjadi persediaan untuk Teorem De Moivre!",
  sections: [
    {
      title: "Menukar Bentuk Algebra dan Kutub",
      summary:
        "Bentuk kutub menunjukkan jarak titik dari asalan dan arah vektornya. Gunakan Pythagoras untuk modulus dan semak kuadran sebelum memilih argumen.",
      examples: [
        {
          title: "Daripada algebra kepada bentuk kutub",
          prompt: "Tuliskan nombor ini dalam bentuk kutub dengan argumen utama.",
          questionMath: "z=1+\\sqrt{3}i",
          steps: [
            { text: "Cari modulus daripada komponen nyata dan imajiner.", math: "r=|z|=\\sqrt{1^2+(\\sqrt{3})^2}=2" },
            { text: "Titik berada di kuadran I dan nisbah tangennya ialah $\\sqrt{3}$.", math: "\\theta=\\frac{\\pi}{3}" },
            { text: "Masukkan modulus dan sudut ke dalam bentuk kutub.", math: "z=2\\left(\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}\\right)" },
          ],
          answerMath: "z=2\\left(\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}\\right)",
          conclusion: "Modulus 2 memberikan panjang vektor, manakala sudut $\\pi/3$ memberikan arahnya.",
        },
        {
          title: "Memilih sudut di kuadran II",
          prompt: "Tukarkan nombor ini kepada bentuk kutub dengan sudut dalam darjah dan radian.",
          questionMath: "z=-\\sqrt{3}+i",
          steps: [
            { text: "Cari panjang vektor dari asalan.", math: "r=\\sqrt{(-\\sqrt{3})^2+1^2}=2" },
            { text: "Titik berada di kuadran II dengan sudut rujukan $\\pi/6$.", math: "\\theta=\\pi-\\frac{\\pi}{6}=\\frac{5\\pi}{6}=150^\\circ" },
            { text: "Tuliskan bentuk kutub yang lengkap.", math: "z=2\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)" },
          ],
          answerMath: "z=2\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)",
          conclusion: "Semakan kuadran memberikan $150^\\circ$, bukannya sudut rujukan $30^\\circ$.",
        },
        {
          title: "Daripada kutub kembali kepada bentuk algebra",
          prompt: "Tukarkan nombor kutub ini kepada bentuk $a+bi$.",
          questionMath: "z=3\\left(\\cos\\frac{\\pi}{4}+i\\sin\\frac{\\pi}{4}\\right)",
          steps: [
            { text: "Gunakan kosinus untuk mencari komponen nyata.", math: "a=3\\cos\\frac{\\pi}{4}=\\frac{3\\sqrt{2}}{2}" },
            { text: "Gunakan sinus untuk mencari pekali imajiner.", math: "b=3\\sin\\frac{\\pi}{4}=\\frac{3\\sqrt{2}}{2}" },
            { text: "Gabungkan kedua-dua komponen.", math: "z=\\frac{3\\sqrt{2}}{2}+\\frac{3\\sqrt{2}}{2}i" },
          ],
          answerMath: "z=\\frac{3\\sqrt{2}}{2}+\\frac{3\\sqrt{2}}{2}i",
          conclusion: "Rumus $a=r\\cos\\theta$ dan $b=r\\sin\\theta$ mengembalikan koordinat algebra.",
        },
      ],
    },
    {
      title: "Pendaraban Nombor Kompleks dalam Bentuk Kutub",
      summary:
        "Darabkan modulus kedua-dua nombor, kemudian jumlahkan argumennya. Bentuk kutub mengelakkan pengembangan banyak sebutan.",
      examples: [
        {
          title: "Mendarab sudut istimewa",
          prompt: "Cari hasil darab dalam bentuk kutub dan algebra.",
          questionMath: "z_1=2\\left(\\cos\\frac{\\pi}{6}+i\\sin\\frac{\\pi}{6}\\right),\\quad z_2=3\\left(\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}\\right)",
          steps: [
            { text: "Darabkan modulus.", math: "r_1r_2=2\\cdot3=6" },
            { text: "Jumlahkan argumen kedua-dua faktor.", math: "\\theta_1+\\theta_2=\\frac{\\pi}{6}+\\frac{\\pi}{3}=\\frac{\\pi}{2}" },
            { text: "Tulis hasil kutub dan kenal pasti koordinatnya.", math: "z_1z_2=6\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)=6i" },
          ],
          answerMath: "z_1z_2=6i",
          conclusion: "Hasilnya bermodulus 6 dan berargumen $\\pi/2$, tepat pada paksi imajiner positif.",
        },
        {
          title: "Membandingkan hasil kutub dan algebra",
          prompt: "Darabkan kedua-dua nombor dan nyatakan hasil dalam dua bentuk.",
          questionMath: "z_1=1+i,\\quad z_2=1+\\sqrt{3}i",
          steps: [
            { text: "Cari modulus dan argumen setiap faktor.", math: "|z_1|=\\sqrt{2},\\quad\\arg(z_1)=\\frac{\\pi}{4};\\qquad |z_2|=2,\\quad\\arg(z_2)=\\frac{\\pi}{3}" },
            { text: "Gunakan aturan pendaraban kutub.", math: "|z_1z_2|=2\\sqrt{2},\\quad\\arg(z_1z_2)=\\frac{7\\pi}{12}" },
            { text: "Darabkan bentuk algebra untuk mendapatkan komponennya.", math: "(1+i)(1+\\sqrt{3}i)=(1-\\sqrt{3})+(1+\\sqrt{3})i" },
          ],
          answerMath: "z_1z_2=(1-\\sqrt{3})+(1+\\sqrt{3})i=2\\sqrt{2}\\left(\\cos\\frac{7\\pi}{12}+i\\sin\\frac{7\\pi}{12}\\right)",
          conclusion: "Kedua-dua cara sepadan: modulusnya $2\\sqrt{2}$ dan argumennya $7\\pi/12$.",
        },
        {
          title: "Mencari faktor yang belum diketahui",
          prompt: "Nombor $z$ didarab dengan nombor kutub yang diketahui. Cari $z$.",
          questionMath: "z\\cdot\\frac{1}{2}\\left(\\cos\\left(-\\frac{\\pi}{3}\\right)+i\\sin\\left(-\\frac{\\pi}{3}\\right)\\right)=2i",
          steps: [
            { text: "Tukarkan hasil $2i$ kepada bentuk kutub.", math: "2i=2\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)" },
            { text: "Bahagikan modulus hasil dengan modulus faktor yang diketahui.", math: "r=\\frac{2}{1/2}=4" },
            { text: "Tolak argumen faktor daripada argumen hasil.", math: "\\theta=\\frac{\\pi}{2}-\\left(-\\frac{\\pi}{3}\\right)=\\frac{5\\pi}{6}" },
          ],
          answerMath: "z=4\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)",
          conclusion: "Untuk mencari faktor yang hilang, gunakan aturan pembahagian bagi modulus dan argumen.",
        },
      ],
    },
    {
      title: "Pembahagian Nombor Kompleks dalam Bentuk Kutub",
      summary:
        "Bahagikan modulus pengangka dengan modulus penyebut. Kemudian tolak argumen penyebut daripada argumen pengangka. Pembahagi mestilah bukan sifar.",
      examples: [
        {
          title: "Hasil bahagi pada paksi imajiner",
          prompt: "Cari hasil bahagi dalam bentuk kutub dan algebra.",
          questionMath: "\\frac{6\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)}{2\\left(\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}\\right)}",
          steps: [
            { text: "Bahagikan modulus pengangka dengan modulus penyebut.", math: "r=\\frac{6}{2}=3" },
            { text: "Tolak argumen penyebut daripada argumen pengangka.", math: "\\theta=\\frac{5\\pi}{6}-\\frac{\\pi}{3}=\\frac{\\pi}{2}" },
            { text: "Tulis hasil kutub dan permudahkan.", math: "z=3\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)=3i" },
          ],
          answerMath: "z=3i",
          conclusion: "Hasil bahagi bermodulus 3 dan berada pada paksi imajiner positif.",
        },
        {
          title: "Membahagi bentuk algebra dengan aturan kutub",
          prompt: "Cari hasil bahagi ini menggunakan modulus dan argumen.",
          questionMath: "\\frac{1+i}{\\sqrt{3}+i}",
          steps: [
            { text: "Nyatakan modulus dan argumen setiap nombor.", math: "|1+i|=\\sqrt{2},\\quad\\arg(1+i)=\\frac{\\pi}{4};\\qquad |\\sqrt{3}+i|=2,\\quad\\arg(\\sqrt{3}+i)=\\frac{\\pi}{6}" },
            { text: "Bahagikan modulus dan tolak argumennya.", math: "r=\\frac{\\sqrt{2}}{2},\\quad\\theta=\\frac{\\pi}{4}-\\frac{\\pi}{6}=\\frac{\\pi}{12}" },
            { text: "Semak dengan merasionalkan penyebut.", math: "\\frac{1+i}{\\sqrt{3}+i}=\\frac{(\\sqrt{3}+1)+(\\sqrt{3}-1)i}{4}" },
          ],
          answerMath: "\\frac{1+i}{\\sqrt{3}+i}=\\frac{(\\sqrt{3}+1)+(\\sqrt{3}-1)i}{4}=\\frac{\\sqrt{2}}{2}\\left(\\cos\\frac{\\pi}{12}+i\\sin\\frac{\\pi}{12}\\right)",
          conclusion: "Modulus hasil bahagi ialah $\\sqrt{2}/2$ dan arahnya $\\pi/12$.",
        },
        {
          title: "Membahagi sudut merentasi satu pusingan",
          prompt: "Cari bentuk kutub utama bagi hasil bahagi ini.",
          questionMath: "\\frac{5\\left(\\cos\\frac{7\\pi}{6}+i\\sin\\frac{7\\pi}{6}\\right)}{2\\left(\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}\\right)}",
          steps: [
            { text: "Bahagikan panjang kedua-dua nombor.", math: "r=\\frac{5}{2}" },
            { text: "Tolak sudut dan permudahkan.", math: "\\theta=\\frac{7\\pi}{6}-\\frac{\\pi}{3}=\\frac{5\\pi}{6}" },
            { text: "Tulis hasil dalam bentuk kutub.", math: "z=\\frac{5}{2}\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)" },
          ],
          answerMath: "z=\\frac{5}{2}\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)",
          conclusion: "Argumen hasil sudah berada dalam julat utama $(-\\pi,\\pi]$.",
        },
      ],
    },
  ],
};

const ja: LessonCopy = {
  title: "極形式：変換・乗法・除法",
  eyebrow: "複素数 · 数学発展 · 高校アニメーション教材",
  intro:
    "複素数は座標でも、長さと向きでも表せます。極形式を使うと、乗法と除法がすっきりします。形を変換しながら、絶対値と偏角の連携を見てみましょう！",
  back: "複素数に戻る",
  summaryTitle: "要点まとめ",
  summary:
    "極形式では複素数を長さ $r$ と角度 $\\theta$ で表します。乗法では長さを掛けて角度を足し、除法では長さを割って角度を引きます。",
  polarTitle: "極形式を知ろう",
  polarText:
    "$z=a+bi$ に対して $r=|z|$、$\\theta$ は $z$ の偏角です。直交形式との関係は $a=r\\cos\\theta$、$b=r\\sin\\theta$ です。",
  conversionTitle: "二つの形式を変換",
  conversionText:
    "直交形式からは $r=\\sqrt{a^2+b^2}$ を求め、象限を確認して角度を決めます。極形式からは余弦と正弦を使い、実部と虚部を求めます。",
  operationTitle: "積と商をすっきり計算",
  operationText:
    "極形式の乗法では絶対値を掛け、偏角を足します。除法では絶対値を割り、分子の偏角から分母の偏角を引きます。",
  formulaLabel: "基本公式",
  examplesTitle: "例題と解説",
  questionLabel: "問題",
  solutionLabel: "手順を追った解説",
  answerLabel: "答え",
  easyLabel: "基本",
  mediumLabel: "標準",
  hardLabel: "発展",
  visualTitle: "極形式スタジオ",
  visualIntro:
    "二つの複素数の絶対値と偏角を調整しましょう。変換・乗法・除法を選ぶと、極形式、直交形式、図上の点の動きが見られます。",
  chartAria: "二つの極形式の数と演算結果を表示する操作可能なアルガン図。",
  realAxis: "実軸",
  imaginaryAxis: "虚軸",
  z1Modulus: "1つ目の数の絶対値",
  z1Argument: "1つ目の数の偏角（度）",
  z2Modulus: "2つ目の数の絶対値",
  z2Argument: "2つ目の数の偏角（度）",
  convertMode: "直交形式に変換",
  multiplyMode: "掛ける",
  divideMode: "割る",
  degrees: "度",
  radians: "ラジアン",
  polarOutput: "極形式の結果",
  rectangularOutput: "直交形式の結果",
  zeroDivisorWarning: "除数を0にはできません。2つ目の数の絶対値を0より大きくしてください。",
  zeroArgumentWarning: "0の偏角は定義されません。",
  firstLegend: "1つ目の数",
  secondLegend: "2つ目の数",
  resultLegend: "結果",
  reset: "リセット",
  tipTitle: "計算のコツ",
  tip:
    "形式を変換する前に、角度が正しい象限を向いているか確認しましょう。除法では順序が大切です。分子の偏角から分母の偏角を引きます。",
  outroTitle: "極形式で計算しよう！",
  outro:
    "スタジオで角度と絶対値を変え、極形式の結果と直交座標を比べてみましょう。乗法と除法の規則は、ド・モアブルの定理を学ぶ準備になります！",
  sections: [
    {
      title: "直交形式と極形式の変換",
      summary:
        "極形式は点と原点との距離と、ベクトルの向きを表します。絶対値には三平方の定理を使い、偏角を選ぶ前に象限を確認しましょう。",
      examples: [
        {
          title: "直交形式から極形式へ",
          prompt: "この数を主偏角を使った極形式で表しましょう。",
          questionMath: "z=1+\\sqrt{3}i",
          steps: [
            { text: "実部と虚部から絶対値を求めます。", math: "r=|z|=\\sqrt{1^2+(\\sqrt{3})^2}=2" },
            { text: "点は第I象限にあり、角度の正接の値は $\\sqrt{3}$ です。", math: "\\theta=\\frac{\\pi}{3}" },
            { text: "絶対値と角度を極形式に代入します。", math: "z=2\\left(\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}\\right)" },
          ],
          answerMath: "z=2\\left(\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}\\right)",
          conclusion: "絶対値2が長さ、角度 $\\pi/3$ が向きを表します。",
        },
        {
          title: "第II象限の角度を選ぶ",
          prompt: "この数を極形式に変換し、角度を度とラジアンで表しましょう。",
          questionMath: "z=-\\sqrt{3}+i",
          steps: [
            { text: "原点からのベクトルの長さを求めます。", math: "r=\\sqrt{(-\\sqrt{3})^2+1^2}=2" },
            { text: "点は第II象限にあり、基準角は $\\pi/6$ です。", math: "\\theta=\\pi-\\frac{\\pi}{6}=\\frac{5\\pi}{6}=150^\\circ" },
            { text: "極形式を完成させます。", math: "z=2\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)" },
          ],
          answerMath: "z=2\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)",
          conclusion: "象限を確認すると、基準角の30°ではなく $150^\\circ$ になります。",
        },
        {
          title: "極形式から直交形式へ",
          prompt: "この極形式の数を $a+bi$ の形に直しましょう。",
          questionMath: "z=3\\left(\\cos\\frac{\\pi}{4}+i\\sin\\frac{\\pi}{4}\\right)",
          steps: [
            { text: "余弦を使って実部を求めます。", math: "a=3\\cos\\frac{\\pi}{4}=\\frac{3\\sqrt{2}}{2}" },
            { text: "正弦を使って虚部の係数を求めます。", math: "b=3\\sin\\frac{\\pi}{4}=\\frac{3\\sqrt{2}}{2}" },
            { text: "二つの成分を合わせます。", math: "z=\\frac{3\\sqrt{2}}{2}+\\frac{3\\sqrt{2}}{2}i" },
          ],
          answerMath: "z=\\frac{3\\sqrt{2}}{2}+\\frac{3\\sqrt{2}}{2}i",
          conclusion: "$a=r\\cos\\theta$、$b=r\\sin\\theta$ で直交座標に戻せます。",
        },
      ],
    },
    {
      title: "極形式で複素数を掛ける",
      summary:
        "二つの数の絶対値を掛け、偏角を足します。極形式なら、たくさんの項を展開せずに済みます。",
      examples: [
        {
          title: "特別な角どうしの乗法",
          prompt: "積を極形式と直交形式で求めましょう。",
          questionMath: "z_1=2\\left(\\cos\\frac{\\pi}{6}+i\\sin\\frac{\\pi}{6}\\right),\\quad z_2=3\\left(\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}\\right)",
          steps: [
            { text: "絶対値を掛けます。", math: "r_1r_2=2\\cdot3=6" },
            { text: "二つの因数の偏角を足します。", math: "\\theta_1+\\theta_2=\\frac{\\pi}{6}+\\frac{\\pi}{3}=\\frac{\\pi}{2}" },
            { text: "積を極形式で表し、座標を読み取ります。", math: "z_1z_2=6\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)=6i" },
          ],
          answerMath: "z_1z_2=6i",
          conclusion: "絶対値は6、偏角は $\\pi/2$ なので、正の虚軸上にあります。",
        },
        {
          title: "極形式と直交形式の結果を比べる",
          prompt: "二つの数を掛け、結果を二つの形式で表しましょう。",
          questionMath: "z_1=1+i,\\quad z_2=1+\\sqrt{3}i",
          steps: [
            { text: "それぞれの絶対値と偏角を求めます。", math: "|z_1|=\\sqrt{2},\\quad\\arg(z_1)=\\frac{\\pi}{4};\\qquad |z_2|=2,\\quad\\arg(z_2)=\\frac{\\pi}{3}" },
            { text: "極形式の乗法規則を使います。", math: "|z_1z_2|=2\\sqrt{2},\\quad\\arg(z_1z_2)=\\frac{7\\pi}{12}" },
            { text: "直交形式で掛けて成分を確かめます。", math: "(1+i)(1+\\sqrt{3}i)=(1-\\sqrt{3})+(1+\\sqrt{3})i" },
          ],
          answerMath: "z_1z_2=(1-\\sqrt{3})+(1+\\sqrt{3})i=2\\sqrt{2}\\left(\\cos\\frac{7\\pi}{12}+i\\sin\\frac{7\\pi}{12}\\right)",
          conclusion: "どちらの方法でも絶対値は $2\\sqrt{2}$、偏角は $7\\pi/12$ です。",
        },
        {
          title: "未知の因数を求める",
          prompt: "数 $z$ と既知の極形式の数の積が与えられています。$z$ を求めましょう。",
          questionMath: "z\\cdot\\frac{1}{2}\\left(\\cos\\left(-\\frac{\\pi}{3}\\right)+i\\sin\\left(-\\frac{\\pi}{3}\\right)\\right)=2i",
          steps: [
            { text: "積 $2i$ を極形式で表します。", math: "2i=2\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)" },
            { text: "積の絶対値を既知の因数の絶対値で割ります。", math: "r=\\frac{2}{1/2}=4" },
            { text: "積の偏角から既知の因数の偏角を引きます。", math: "\\theta=\\frac{\\pi}{2}-\\left(-\\frac{\\pi}{3}\\right)=\\frac{5\\pi}{6}" },
          ],
          answerMath: "z=4\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)",
          conclusion: "未知の因数を求めるには、絶対値と偏角の除法規則を使います。",
        },
      ],
    },
    {
      title: "極形式で複素数を割る",
      summary:
        "分子の絶対値を分母の絶対値で割り、分子の偏角から分母の偏角を引きます。除数は0以外でなければなりません。",
      examples: [
        {
          title: "虚軸上にある商",
          prompt: "商を極形式と直交形式で求めましょう。",
          questionMath: "\\frac{6\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)}{2\\left(\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}\\right)}",
          steps: [
            { text: "分子の絶対値を分母の絶対値で割ります。", math: "r=\\frac{6}{2}=3" },
            { text: "分子の偏角から分母の偏角を引きます。", math: "\\theta=\\frac{5\\pi}{6}-\\frac{\\pi}{3}=\\frac{\\pi}{2}" },
            { text: "極形式で書いて整理します。", math: "z=3\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)=3i" },
          ],
          answerMath: "z=3i",
          conclusion: "商の絶対値は3で、点は正の虚軸上にあります。",
        },
        {
          title: "極形式の規則で直交形式を割る",
          prompt: "絶対値と偏角を使って商を求めましょう。",
          questionMath: "\\frac{1+i}{\\sqrt{3}+i}",
          steps: [
            { text: "それぞれの絶対値と偏角を表します。", math: "|1+i|=\\sqrt{2},\\quad\\arg(1+i)=\\frac{\\pi}{4};\\qquad |\\sqrt{3}+i|=2,\\quad\\arg(\\sqrt{3}+i)=\\frac{\\pi}{6}" },
            { text: "絶対値を割り、偏角を引きます。", math: "r=\\frac{\\sqrt{2}}{2},\\quad\\theta=\\frac{\\pi}{4}-\\frac{\\pi}{6}=\\frac{\\pi}{12}" },
            { text: "分母を有理化して確認します。", math: "\\frac{1+i}{\\sqrt{3}+i}=\\frac{(\\sqrt{3}+1)+(\\sqrt{3}-1)i}{4}" },
          ],
          answerMath: "\\frac{1+i}{\\sqrt{3}+i}=\\frac{(\\sqrt{3}+1)+(\\sqrt{3}-1)i}{4}=\\frac{\\sqrt{2}}{2}\\left(\\cos\\frac{\\pi}{12}+i\\sin\\frac{\\pi}{12}\\right)",
          conclusion: "商の絶対値は $\\sqrt{2}/2$、向きは $\\pi/12$ です。",
        },
        {
          title: "一周を越える角度の除法",
          prompt: "この商を主偏角による極形式で表しましょう。",
          questionMath: "\\frac{5\\left(\\cos\\frac{7\\pi}{6}+i\\sin\\frac{7\\pi}{6}\\right)}{2\\left(\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}\\right)}",
          steps: [
            { text: "二つの数の長さを割ります。", math: "r=\\frac{5}{2}" },
            { text: "角度を引いて整理します。", math: "\\theta=\\frac{7\\pi}{6}-\\frac{\\pi}{3}=\\frac{5\\pi}{6}" },
            { text: "極形式で結果を書きます。", math: "z=\\frac{5}{2}\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)" },
          ],
          answerMath: "z=\\frac{5}{2}\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)",
          conclusion: "結果の偏角は主偏角の範囲 $(-\\pi,\\pi]$ に入っています。",
        },
      ],
    },
  ],
};

const zhCN: LessonCopy = {
  title: "复数的极形式：转换、乘法与除法",
  eyebrow: "复数 · 数学拓展 · 高中动画教材",
  intro:
    "复数既可以用坐标表示，也可以用长度和方向表示。极形式能让乘法与除法变得更简洁。让我们转换形式，看看模与辐角怎样配合起来！",
  back: "返回复数专题",
  summaryTitle: "要点总结",
  summary:
    "极形式用长度 $r$ 和角度 $\\theta$ 表示复数。相乘时模相乘、角相加；相除时模相除、角相减。",
  polarTitle: "认识极形式",
  polarText:
    "对于 $z=a+bi$，有 $r=|z|$，而 $\\theta$ 是它的一个辐角。它与直角形式的关系是 $a=r\\cos\\theta$、$b=r\\sin\\theta$。",
  conversionTitle: "两种形式互相转换",
  conversionText:
    "从直角形式出发，先求 $r=\\sqrt{a^2+b^2}$，再结合象限确定角度。从极形式出发，则用余弦和正弦求出实部与虚部。",
  operationTitle: "乘除运算更简洁",
  operationText:
    "极形式乘法将模相乘、辐角相加。极形式除法将模相除，并用被除数的辐角减去除数的辐角。",
  formulaLabel: "核心公式",
  examplesTitle: "例题与解析",
  questionLabel: "题目",
  solutionLabel: "逐步解析",
  answerLabel: "答案",
  easyLabel: "简单",
  mediumLabel: "中等",
  hardLabel: "困难",
  visualTitle: "极形式工作室",
  visualIntro:
    "调整两个复数的模与辐角，再选择转换、乘法或除法，观察极形式、直角形式以及点在图上的运动。",
  chartAria: "显示两个极形式复数和运算结果的交互式阿尔冈图。",
  realAxis: "实轴",
  imaginaryAxis: "虚轴",
  z1Modulus: "第一个复数的模",
  z1Argument: "第一个复数的辐角（度）",
  z2Modulus: "第二个复数的模",
  z2Argument: "第二个复数的辐角（度）",
  convertMode: "转换为直角形式",
  multiplyMode: "相乘",
  divideMode: "相除",
  degrees: "角度",
  radians: "弧度",
  polarOutput: "极形式结果",
  rectangularOutput: "直角形式结果",
  zeroDivisorWarning: "除数不能为零。请将第二个复数的模调到大于零。",
  zeroArgumentWarning: "零没有辐角。",
  firstLegend: "第一个复数",
  secondLegend: "第二个复数",
  resultLegend: "结果",
  reset: "重置",
  tipTitle: "计算小窍门",
  tip:
    "转换形式前，先确认角度对应的象限。做除法时顺序很重要：用分子辐角减去分母辐角。",
  outroTitle: "极形式，计算起来真方便！",
  outro:
    "在工作室中改变角度和模，再把极形式结果与直角坐标进行比较。掌握乘除规则后，就能为学习棣莫弗定理做好准备！",
  sections: [
    {
      title: "直角形式与极形式的转换",
      summary:
        "极形式展示点到原点的距离和向量方向。模用勾股定理求出；选择辐角前，别忘了判断象限。",
      examples: [
        {
          title: "从直角形式转换为极形式",
          prompt: "使用主辐角，把这个数写成极形式。",
          questionMath: "z=1+\\sqrt{3}i",
          steps: [
            { text: "根据实部和虚部系数求模。", math: "r=|z|=\\sqrt{1^2+(\\sqrt{3})^2}=2" },
            { text: "点在第一象限，角度的正切值为 $\\sqrt{3}$。", math: "\\theta=\\frac{\\pi}{3}" },
            { text: "把模和角代入极形式。", math: "z=2\\left(\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}\\right)" },
          ],
          answerMath: "z=2\\left(\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}\\right)",
          conclusion: "模2表示向量长度，角 $\\pi/3$ 表示方向。",
        },
        {
          title: "确定第二象限的角",
          prompt: "把这个数转换成极形式，并用角度和弧度表示辐角。",
          questionMath: "z=-\\sqrt{3}+i",
          steps: [
            { text: "求向量从原点出发的长度。", math: "r=\\sqrt{(-\\sqrt{3})^2+1^2}=2" },
            { text: "点在第二象限，参考角为 $\\pi/6$。", math: "\\theta=\\pi-\\frac{\\pi}{6}=\\frac{5\\pi}{6}=150^\\circ" },
            { text: "写出完整的极形式。", math: "z=2\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)" },
          ],
          answerMath: "z=2\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)",
          conclusion: "检查象限后，辐角为 $150^\\circ$，而不是参考角 $30^\\circ$。",
        },
        {
          title: "从极形式转换回直角形式",
          prompt: "把这个极形式复数转换成 $a+bi$ 的形式。",
          questionMath: "z=3\\left(\\cos\\frac{\\pi}{4}+i\\sin\\frac{\\pi}{4}\\right)",
          steps: [
            { text: "用余弦求实部。", math: "a=3\\cos\\frac{\\pi}{4}=\\frac{3\\sqrt{2}}{2}" },
            { text: "用正弦求虚部系数。", math: "b=3\\sin\\frac{\\pi}{4}=\\frac{3\\sqrt{2}}{2}" },
            { text: "合并两个分量。", math: "z=\\frac{3\\sqrt{2}}{2}+\\frac{3\\sqrt{2}}{2}i" },
          ],
          answerMath: "z=\\frac{3\\sqrt{2}}{2}+\\frac{3\\sqrt{2}}{2}i",
          conclusion: "使用 $a=r\\cos\\theta$ 和 $b=r\\sin\\theta$ 就能还原直角坐标。",
        },
      ],
    },
    {
      title: "用极形式相乘",
      summary:
        "两个复数的模相乘，辐角相加。使用极形式，就不必展开一长串乘法项。",
      examples: [
        {
          title: "特殊角的乘法",
          prompt: "分别用极形式和直角形式求乘积。",
          questionMath: "z_1=2\\left(\\cos\\frac{\\pi}{6}+i\\sin\\frac{\\pi}{6}\\right),\\quad z_2=3\\left(\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}\\right)",
          steps: [
            { text: "将模相乘。", math: "r_1r_2=2\\cdot3=6" },
            { text: "把两个因数的辐角相加。", math: "\\theta_1+\\theta_2=\\frac{\\pi}{6}+\\frac{\\pi}{3}=\\frac{\\pi}{2}" },
            { text: "写出极形式，并识别对应坐标。", math: "z_1z_2=6\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)=6i" },
          ],
          answerMath: "z_1z_2=6i",
          conclusion: "结果的模为6，辐角为 $\\pi/2$，正好位于正虚轴上。",
        },
        {
          title: "比较极形式与直角形式",
          prompt: "求两个数的乘积，并用两种形式表示结果。",
          questionMath: "z_1=1+i,\\quad z_2=1+\\sqrt{3}i",
          steps: [
            { text: "求出每个因数的模和辐角。", math: "|z_1|=\\sqrt{2},\\quad\\arg(z_1)=\\frac{\\pi}{4};\\qquad |z_2|=2,\\quad\\arg(z_2)=\\frac{\\pi}{3}" },
            { text: "使用极形式乘法规则。", math: "|z_1z_2|=2\\sqrt{2},\\quad\\arg(z_1z_2)=\\frac{7\\pi}{12}" },
            { text: "用直角形式相乘，检查分量。", math: "(1+i)(1+\\sqrt{3}i)=(1-\\sqrt{3})+(1+\\sqrt{3})i" },
          ],
          answerMath: "z_1z_2=(1-\\sqrt{3})+(1+\\sqrt{3})i=2\\sqrt{2}\\left(\\cos\\frac{7\\pi}{12}+i\\sin\\frac{7\\pi}{12}\\right)",
          conclusion: "两种方法结果一致：模为 $2\\sqrt{2}$，辐角为 $7\\pi/12$。",
        },
        {
          title: "求未知因数",
          prompt: "已知复数 $z$ 与一个极形式复数的乘积，求 $z$。",
          questionMath: "z\\cdot\\frac{1}{2}\\left(\\cos\\left(-\\frac{\\pi}{3}\\right)+i\\sin\\left(-\\frac{\\pi}{3}\\right)\\right)=2i",
          steps: [
            { text: "把乘积 $2i$ 写成极形式。", math: "2i=2\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)" },
            { text: "用乘积的模除以已知因数的模。", math: "r=\\frac{2}{1/2}=4" },
            { text: "用乘积辐角减去已知因数的辐角。", math: "\\theta=\\frac{\\pi}{2}-\\left(-\\frac{\\pi}{3}\\right)=\\frac{5\\pi}{6}" },
          ],
          answerMath: "z=4\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)",
          conclusion: "求未知因数时，对模和辐角分别使用除法规则。",
        },
      ],
    },
    {
      title: "用极形式相除",
      summary:
        "用分子模除以分母模，再用分子辐角减去分母辐角。除数不能为零。",
      examples: [
        {
          title: "商落在虚轴上",
          prompt: "分别用极形式和直角形式求商。",
          questionMath: "\\frac{6\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)}{2\\left(\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}\\right)}",
          steps: [
            { text: "用分子模除以分母模。", math: "r=\\frac{6}{2}=3" },
            { text: "用分子辐角减去分母辐角。", math: "\\theta=\\frac{5\\pi}{6}-\\frac{\\pi}{3}=\\frac{\\pi}{2}" },
            { text: "写出极形式并化简。", math: "z=3\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)=3i" },
          ],
          answerMath: "z=3i",
          conclusion: "商的模为3，对应点位于正虚轴上。",
        },
        {
          title: "用极形式规则相除角形式复数",
          prompt: "使用模和辐角求这个商。",
          questionMath: "\\frac{1+i}{\\sqrt{3}+i}",
          steps: [
            { text: "分别写出两个数的模和辐角。", math: "|1+i|=\\sqrt{2},\\quad\\arg(1+i)=\\frac{\\pi}{4};\\qquad |\\sqrt{3}+i|=2,\\quad\\arg(\\sqrt{3}+i)=\\frac{\\pi}{6}" },
            { text: "模相除，辐角相减。", math: "r=\\frac{\\sqrt{2}}{2},\\quad\\theta=\\frac{\\pi}{4}-\\frac{\\pi}{6}=\\frac{\\pi}{12}" },
            { text: "通过分母有理化进行检查。", math: "\\frac{1+i}{\\sqrt{3}+i}=\\frac{(\\sqrt{3}+1)+(\\sqrt{3}-1)i}{4}" },
          ],
          answerMath: "\\frac{1+i}{\\sqrt{3}+i}=\\frac{(\\sqrt{3}+1)+(\\sqrt{3}-1)i}{4}=\\frac{\\sqrt{2}}{2}\\left(\\cos\\frac{\\pi}{12}+i\\sin\\frac{\\pi}{12}\\right)",
          conclusion: "商的模是 $\\sqrt{2}/2$，方向角为 $\\pi/12$。",
        },
        {
          title: "相除时处理跨整圈的角",
          prompt: "用主辐角写出这个商的极形式。",
          questionMath: "\\frac{5\\left(\\cos\\frac{7\\pi}{6}+i\\sin\\frac{7\\pi}{6}\\right)}{2\\left(\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}\\right)}",
          steps: [
            { text: "两个数的长度相除。", math: "r=\\frac{5}{2}" },
            { text: "角度相减并化简。", math: "\\theta=\\frac{7\\pi}{6}-\\frac{\\pi}{3}=\\frac{5\\pi}{6}" },
            { text: "写出极形式结果。", math: "z=\\frac{5}{2}\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)" },
          ],
          answerMath: "z=\\frac{5}{2}\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)",
          conclusion: "结果辐角已经位于主值范围 $(-\\pi,\\pi]$ 内。",
        },
      ],
    },
  ],
};

const ru: LessonCopy = {
  title: "Полярная форма: преобразование, умножение и деление",
  eyebrow: "КОМПЛЕКСНЫЕ ЧИСЛА · УГЛУБЛЁННАЯ МАТЕМАТИКА · АНИМИРОВАННЫЙ УЧЕБНИК",
  intro:
    "Комплексное число можно задать координатами, а можно — длиной и направлением. Полярная форма делает умножение и деление короче. Давайте преобразуем записи и посмотрим, как работают модуль и аргумент!",
  back: "Назад к комплексным числам",
  summaryTitle: "Ключевые идеи",
  summary:
    "В полярной форме комплексное число задаётся длиной $r$ и углом $\\theta$. При умножении длины перемножаются, а углы складываются; при делении длины делятся, а углы вычитаются.",
  polarTitle: "Знакомство с полярной формой",
  polarText:
    "Для $z=a+bi$ имеем $r=|z|$, а $\\theta$ является аргументом числа. Связь с алгебраической формой: $a=r\\cos\\theta$ и $b=r\\sin\\theta$.",
  conversionTitle: "Преобразование в обе стороны",
  conversionText:
    "Из алгебраической формы найдите $r=\\sqrt{a^2+b^2}$ и определите угол с учётом четверти. Из полярной формы восстановите действительную и мнимую компоненты с помощью косинуса и синуса.",
  operationTitle: "Умножение и деление проще",
  operationText:
    "При умножении в полярной форме модули перемножаются, а аргументы складываются. При делении модули делятся, а аргумент знаменателя вычитается из аргумента числителя.",
  formulaLabel: "Основные формулы",
  examplesTitle: "Примеры с решениями",
  questionLabel: "Задача",
  solutionLabel: "Решение по шагам",
  answerLabel: "Ответ",
  easyLabel: "Лёгкий",
  mediumLabel: "Средний",
  hardLabel: "Сложный",
  visualTitle: "Студия полярной формы",
  visualIntro:
    "Изменяйте модули и аргументы двух чисел. Выберите преобразование, умножение или деление, чтобы увидеть полярную и алгебраическую формы, а также движение точек на диаграмме.",
  chartAria: "Интерактивная диаграмма Аргана с двумя числами в полярной форме и результатом операции.",
  realAxis: "Действительная ось",
  imaginaryAxis: "Мнимая ось",
  z1Modulus: "Модуль первого числа",
  z1Argument: "Аргумент первого числа (градусы)",
  z2Modulus: "Модуль второго числа",
  z2Argument: "Аргумент второго числа (градусы)",
  convertMode: "Преобразовать в алгебраическую форму",
  multiplyMode: "Умножить",
  divideMode: "Разделить",
  degrees: "Градусы",
  radians: "Радианы",
  polarOutput: "Результат в полярной форме",
  rectangularOutput: "Результат в алгебраической форме",
  zeroDivisorWarning: "Делитель не может быть равен нулю. Увеличьте модуль второго числа.",
  zeroArgumentWarning: "У нуля нет аргумента.",
  firstLegend: "Первое число",
  secondLegend: "Второе число",
  resultLegend: "Результат",
  reset: "Сбросить",
  tipTitle: "Полезный совет",
  tip:
    "Перед преобразованием проверьте, в какой четверти находится угол. При делении важен порядок: из аргумента числителя вычитайте аргумент знаменателя.",
  outroTitle: "Полярная форма готова к вычислениям!",
  outro:
    "Меняйте углы и модули в студии, а затем сравнивайте полярный результат с декартовыми координатами. Эти правила умножения и деления пригодятся при изучении теоремы Муавра!",
  sections: [
    {
      title: "Преобразование алгебраической и полярной форм",
      summary:
        "Полярная форма показывает расстояние точки до начала координат и направление вектора. Для модуля используйте теорему Пифагора, а перед выбором аргумента проверьте четверть.",
      examples: [
        {
          title: "Из алгебраической формы в полярную",
          prompt: "Запишите число в полярной форме, используя главный аргумент.",
          questionMath: "z=1+\\sqrt{3}i",
          steps: [
            { text: "Найдите модуль по действительной и мнимой компонентам.", math: "r=|z|=\\sqrt{1^2+(\\sqrt{3})^2}=2" },
            { text: "Точка лежит в I четверти, тангенс угла равен $\\sqrt{3}$.", math: "\\theta=\\frac{\\pi}{3}" },
            { text: "Подставьте модуль и угол в полярную форму.", math: "z=2\\left(\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}\\right)" },
          ],
          answerMath: "z=2\\left(\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}\\right)",
          conclusion: "Модуль 2 задаёт длину вектора, а угол $\\pi/3$ — его направление.",
        },
        {
          title: "Выбор угла во II четверти",
          prompt: "Преобразуйте число в полярную форму, указав угол в градусах и радианах.",
          questionMath: "z=-\\sqrt{3}+i",
          steps: [
            { text: "Найдите длину вектора от начала координат.", math: "r=\\sqrt{(-\\sqrt{3})^2+1^2}=2" },
            { text: "Точка лежит во II четверти, опорный угол равен $\\pi/6$.", math: "\\theta=\\pi-\\frac{\\pi}{6}=\\frac{5\\pi}{6}=150^\\circ" },
            { text: "Запишите полную полярную форму.", math: "z=2\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)" },
          ],
          answerMath: "z=2\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)",
          conclusion: "Проверка четверти даёт $150^\\circ$, а не опорный угол $30^\\circ$.",
        },
        {
          title: "Из полярной формы в алгебраическую",
          prompt: "Преобразуйте число в форме $a+bi$.",
          questionMath: "z=3\\left(\\cos\\frac{\\pi}{4}+i\\sin\\frac{\\pi}{4}\\right)",
          steps: [
            { text: "Используйте косинус, чтобы найти действительную часть.", math: "a=3\\cos\\frac{\\pi}{4}=\\frac{3\\sqrt{2}}{2}" },
            { text: "Используйте синус, чтобы найти коэффициент мнимой части.", math: "b=3\\sin\\frac{\\pi}{4}=\\frac{3\\sqrt{2}}{2}" },
            { text: "Объедините две компоненты.", math: "z=\\frac{3\\sqrt{2}}{2}+\\frac{3\\sqrt{2}}{2}i" },
          ],
          answerMath: "z=\\frac{3\\sqrt{2}}{2}+\\frac{3\\sqrt{2}}{2}i",
          conclusion: "Формулы $a=r\\cos\\theta$ и $b=r\\sin\\theta$ возвращают декартовы координаты.",
        },
      ],
    },
    {
      title: "Умножение комплексных чисел в полярной форме",
      summary:
        "Перемножьте модули двух чисел и сложите их аргументы. Полярная форма избавляет от длинного раскрытия скобок.",
      examples: [
        {
          title: "Умножение с особыми углами",
          prompt: "Найдите произведение в полярной и алгебраической формах.",
          questionMath: "z_1=2\\left(\\cos\\frac{\\pi}{6}+i\\sin\\frac{\\pi}{6}\\right),\\quad z_2=3\\left(\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}\\right)",
          steps: [
            { text: "Перемножьте модули.", math: "r_1r_2=2\\cdot3=6" },
            { text: "Сложите аргументы множителей.", math: "\\theta_1+\\theta_2=\\frac{\\pi}{6}+\\frac{\\pi}{3}=\\frac{\\pi}{2}" },
            { text: "Запишите произведение в полярной форме и определите координаты.", math: "z_1z_2=6\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)=6i" },
          ],
          answerMath: "z_1z_2=6i",
          conclusion: "Модуль результата равен 6, аргумент $\\pi/2$ — это положительная мнимая ось.",
        },
        {
          title: "Сравнение полярного и алгебраического ответов",
          prompt: "Перемножьте числа и запишите результат в двух формах.",
          questionMath: "z_1=1+i,\\quad z_2=1+\\sqrt{3}i",
          steps: [
            { text: "Найдите модуль и аргумент каждого множителя.", math: "|z_1|=\\sqrt{2},\\quad\\arg(z_1)=\\frac{\\pi}{4};\\qquad |z_2|=2,\\quad\\arg(z_2)=\\frac{\\pi}{3}" },
            { text: "Примените правило умножения в полярной форме.", math: "|z_1z_2|=2\\sqrt{2},\\quad\\arg(z_1z_2)=\\frac{7\\pi}{12}" },
            { text: "Перемножьте числа в алгебраической форме, чтобы проверить компоненты.", math: "(1+i)(1+\\sqrt{3}i)=(1-\\sqrt{3})+(1+\\sqrt{3})i" },
          ],
          answerMath: "z_1z_2=(1-\\sqrt{3})+(1+\\sqrt{3})i=2\\sqrt{2}\\left(\\cos\\frac{7\\pi}{12}+i\\sin\\frac{7\\pi}{12}\\right)",
          conclusion: "Оба способа дают модуль $2\\sqrt{2}$ и аргумент $7\\pi/12$.",
        },
        {
          title: "Нахождение неизвестного множителя",
          prompt: "Дано произведение числа $z$ и известного числа в полярной форме. Найдите $z$.",
          questionMath: "z\\cdot\\frac{1}{2}\\left(\\cos\\left(-\\frac{\\pi}{3}\\right)+i\\sin\\left(-\\frac{\\pi}{3}\\right)\\right)=2i",
          steps: [
            { text: "Запишите произведение $2i$ в полярной форме.", math: "2i=2\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)" },
            { text: "Разделите модуль произведения на модуль известного множителя.", math: "r=\\frac{2}{1/2}=4" },
            { text: "Вычтите аргумент известного множителя из аргумента произведения.", math: "\\theta=\\frac{\\pi}{2}-\\left(-\\frac{\\pi}{3}\\right)=\\frac{5\\pi}{6}" },
          ],
          answerMath: "z=4\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)",
          conclusion: "Чтобы найти неизвестный множитель, примените правила деления для модуля и аргумента.",
        },
      ],
    },
    {
      title: "Деление комплексных чисел в полярной форме",
      summary:
        "Разделите модуль числителя на модуль знаменателя. Затем вычтите аргумент знаменателя из аргумента числителя. Делитель должен быть ненулевым.",
      examples: [
        {
          title: "Частное на мнимой оси",
          prompt: "Найдите частное в полярной и алгебраической формах.",
          questionMath: "\\frac{6\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)}{2\\left(\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}\\right)}",
          steps: [
            { text: "Разделите модуль числителя на модуль знаменателя.", math: "r=\\frac{6}{2}=3" },
            { text: "Вычтите аргумент знаменателя из аргумента числителя.", math: "\\theta=\\frac{5\\pi}{6}-\\frac{\\pi}{3}=\\frac{\\pi}{2}" },
            { text: "Запишите полярную форму и упростите.", math: "z=3\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)=3i" },
          ],
          answerMath: "z=3i",
          conclusion: "Модуль частного равен 3, точка лежит на положительной мнимой оси.",
        },
        {
          title: "Деление алгебраических чисел по полярному правилу",
          prompt: "Найдите частное, используя модули и аргументы.",
          questionMath: "\\frac{1+i}{\\sqrt{3}+i}",
          steps: [
            { text: "Запишите модуль и аргумент каждого числа.", math: "|1+i|=\\sqrt{2},\\quad\\arg(1+i)=\\frac{\\pi}{4};\\qquad |\\sqrt{3}+i|=2,\\quad\\arg(\\sqrt{3}+i)=\\frac{\\pi}{6}" },
            { text: "Разделите модули и вычтите аргументы.", math: "r=\\frac{\\sqrt{2}}{2},\\quad\\theta=\\frac{\\pi}{4}-\\frac{\\pi}{6}=\\frac{\\pi}{12}" },
            { text: "Проверьте ответ, рационализировав знаменатель.", math: "\\frac{1+i}{\\sqrt{3}+i}=\\frac{(\\sqrt{3}+1)+(\\sqrt{3}-1)i}{4}" },
          ],
          answerMath: "\\frac{1+i}{\\sqrt{3}+i}=\\frac{(\\sqrt{3}+1)+(\\sqrt{3}-1)i}{4}=\\frac{\\sqrt{2}}{2}\\left(\\cos\\frac{\\pi}{12}+i\\sin\\frac{\\pi}{12}\\right)",
          conclusion: "Модуль частного равен $\\sqrt{2}/2$, аргумент — $\\pi/12$.",
        },
        {
          title: "Деление с углом за пределами одного оборота",
          prompt: "Запишите результат деления в полярной форме с главным аргументом.",
          questionMath: "\\frac{5\\left(\\cos\\frac{7\\pi}{6}+i\\sin\\frac{7\\pi}{6}\\right)}{2\\left(\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}\\right)}",
          steps: [
            { text: "Разделите длины двух чисел.", math: "r=\\frac{5}{2}" },
            { text: "Вычтите углы и упростите.", math: "\\theta=\\frac{7\\pi}{6}-\\frac{\\pi}{3}=\\frac{5\\pi}{6}" },
            { text: "Запишите результат в полярной форме.", math: "z=\\frac{5}{2}\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)" },
          ],
          answerMath: "z=\\frac{5}{2}\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)",
          conclusion: "Аргумент результата уже находится в главном интервале $(-\\pi,\\pi]$.",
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

type PolarValues = {
  r1: number;
  theta1: number;
  r2: number;
  theta2: number;
};
type PolarMode = "convert" | "multiply" | "divide";
type PolarResult = { modulus: number; angleDegrees: number | null } | null;

const localizeFormula = (formula: string, language: Language) =>
  language === "id" || language === "ru"
    ? formula.replace(/(\d)\.(\d)/g, "$1{,}")
    : formula;

const InlineMathText = ({ text }: { text: string }) => (
  <>
    {text.split(/(\$[^$]+\$)/g).map((part, index) =>
      part.startsWith("$") && part.endsWith("$")
        ? <InlineMath key={index} math={part.slice(1, -1)} />
        : part,
    )}
  </>
);

const tidy = (value: number) => (Math.abs(value) < 1e-10 ? 0 : Number(value.toFixed(2)));
const formulaNumber = (value: number, language: Language) =>
  localizeFormula(String(tidy(value)), language);
const formatComplex = (real: number, imaginary: number, language: Language) => {
  const a = tidy(real);
  const b = tidy(imaginary);
  const aText = formulaNumber(a, language);
  const bText = formulaNumber(Math.abs(b), language);
  if (b === 0) return aText;
  const imaginaryPart = `${Math.abs(b) === 1 ? "" : bText}i`;
  if (a === 0) return `${b < 0 ? "-" : ""}${imaginaryPart}`;
  return `${aText}${b < 0 ? "-" : "+"}${imaginaryPart}`;
};

const normalizeDegrees = (angle: number) => {
  const normalized = ((angle + 180) % 360 + 360) % 360 - 180;
  return normalized === -180 ? 180 : normalized;
};

const PolarExplorer = ({
  copy,
  language,
}: {
  copy: LessonCopy;
  language: Language;
}) => {
  const [values, setValues] = useState<PolarValues>({
    r1: 2,
    theta1: 60,
    r2: 3,
    theta2: 30,
  });
  const [mode, setMode] = useState<PolarMode>("convert");
  const [unit, setUnit] = useState<"degrees" | "radians">("degrees");
  const angle1 = (values.theta1 * Math.PI) / 180;
  const angle2 = (values.theta2 * Math.PI) / 180;
  const first = {
    real: values.r1 * Math.cos(angle1),
    imaginary: values.r1 * Math.sin(angle1),
  };
  const second = {
    real: values.r2 * Math.cos(angle2),
    imaginary: values.r2 * Math.sin(angle2),
  };
  let result: PolarResult = {
    modulus: values.r1,
    angleDegrees: values.r1 === 0 ? null : normalizeDegrees(values.theta1),
  };
  let divisorIsZero = false;
  if (mode === "multiply") {
    const modulus = values.r1 * values.r2;
    result = {
      modulus,
      angleDegrees: modulus === 0 ? null : normalizeDegrees(values.theta1 + values.theta2),
    };
  } else if (mode === "divide") {
    divisorIsZero = values.r2 === 0;
    result = divisorIsZero
      ? null
      : {
          modulus: values.r1 / values.r2,
          angleDegrees: values.r1 === 0 ? null : normalizeDegrees(values.theta1 - values.theta2),
        };
  }

  const resultAngleRadians =
    result?.angleDegrees === null || result === null
      ? null
      : (result.angleDegrees * Math.PI) / 180;
  const resultRectangular = result && resultAngleRadians !== null
    ? {
        real: result.modulus * Math.cos(resultAngleRadians),
        imaginary: result.modulus * Math.sin(resultAngleRadians),
      }
    : result
      ? { real: 0, imaginary: 0 }
      : null;
  const extent = Math.max(
    5,
    Math.min(
      25,
      Math.ceil(Math.max(values.r1, mode === "convert" ? 0 : values.r2, result?.modulus ?? 0)),
    ),
  );
  const scale = 122 / extent;
  const origin = { x: 180, y: 154 };
  const vectorPoint = (radius: number, angleDegrees: number) => {
    const angleRadians = (angleDegrees * Math.PI) / 180;
    return {
      x: origin.x + radius * scale * Math.cos(angleRadians),
      y: origin.y - radius * scale * Math.sin(angleRadians),
    };
  };
  const firstPoint = vectorPoint(values.r1, values.theta1);
  const secondPoint = vectorPoint(values.r2, values.theta2);
  const resultPoint = result?.angleDegrees === null || result === null
    ? null
    : vectorPoint(result.modulus, result.angleDegrees);
  const outputAngle =
    result?.angleDegrees === null || result === null
      ? null
      : unit === "degrees"
        ? result.angleDegrees
        : (result.angleDegrees * Math.PI) / 180;
  const angleMath = outputAngle === null
    ? null
    : unit === "degrees"
      ? `${formulaNumber(outputAngle, language)}^\\circ`
      : formulaNumber(outputAngle, language);
  const outputPolarMath = !result
    ? null
    : result.modulus === 0
      ? "z=0"
      : angleMath === null
        ? "z=0"
        : `z=${formulaNumber(result.modulus, language)}\\left(\\cos\\left(${angleMath}\\right)+i\\sin\\left(${angleMath}\\right)\\right)`;
  const outputRectangularMath = resultRectangular
    ? `z=${formatComplex(resultRectangular.real, resultRectangular.imaginary, language)}`
    : null;
  const modes: { key: PolarMode; label: string }[] = [
    { key: "convert", label: copy.convertMode },
    { key: "multiply", label: copy.multiplyMode },
    { key: "divide", label: copy.divideMode },
  ];
  const updateValue = (key: keyof PolarValues, value: number) =>
    setValues((current) => ({ ...current, [key]: value }));
  const ringRadii = Array.from({ length: 5 }, (_, index) => ((index + 1) * extent) / 5);
  const sliders: { key: keyof PolarValues; label: string; min: number; max: number; step: number }[] = [
    { key: "r1", label: copy.z1Modulus, min: 0, max: 5, step: 0.5 },
    { key: "theta1", label: copy.z1Argument, min: -180, max: 180, step: 15 },
    { key: "r2", label: copy.z2Modulus, min: 0, max: 5, step: 0.5 },
    { key: "theta2", label: copy.z2Argument, min: -180, max: 180, step: 15 },
  ];

  return (
    <section className="overflow-hidden rounded-3xl border border-cyan-300/20 bg-gradient-to-br from-slate-900/95 via-indigo-950/80 to-slate-900/95 p-5 shadow-xl shadow-indigo-950/30 sm:p-6">
      <div className="mb-4 flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-cyan-200" aria-hidden="true" />
        <h2 className="font-display text-xl font-black text-white sm:text-2xl">{copy.visualTitle}</h2>
      </div>
      <p className="mb-5 text-sm leading-6 text-slate-300">{copy.visualIntro}</p>
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label={copy.visualTitle}>
        {modes.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            onClick={() => setMode(key)}
            aria-pressed={mode === key}
            className={`rounded-full border px-3 py-2 text-xs font-bold transition-colors sm:text-sm ${
              mode === key
                ? "border-cyan-200 bg-cyan-300 text-slate-950"
                : "border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"
            }`}
          >
            {label}
          </button>
        ))}
        <span className="mx-1 hidden h-9 w-px bg-white/15 sm:block" aria-hidden="true" />
        {([
          { key: "degrees" as const, label: copy.degrees },
          { key: "radians" as const, label: copy.radians },
        ]).map(({ key, label }) => (
          <button
            key={key}
            type="button"
            onClick={() => setUnit(key)}
            aria-pressed={unit === key}
            className={`rounded-full border px-3 py-2 text-xs font-bold transition-colors sm:text-sm ${
              unit === key
                ? "border-amber-200 bg-amber-200 text-slate-950"
                : "border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(270px,0.85fr)]">
        <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-2 sm:p-4">
          <svg
            viewBox="0 0 360 310"
            role="img"
            aria-label={copy.chartAria}
            className="h-auto w-full"
          >
            <defs>
              <marker id="polar-arrow-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#22d3ee" />
              </marker>
              <marker id="polar-arrow-violet" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#a78bfa" />
              </marker>
              <marker id="polar-arrow-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#fb7185" />
              </marker>
            </defs>
            <rect x="12" y="12" width="336" height="284" rx="18" fill="#0b1220" />
            {ringRadii.map((radius) => (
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
            <line x1={origin.x} y1="278" x2={origin.x} y2="28" stroke="#e2e8f0" strokeWidth="1.5" />
            <text x="329" y={origin.y - 9} textAnchor="end" fill="#e2e8f0" fontSize="10">{copy.realAxis}</text>
            <text x={origin.x + 8} y="25" fill="#e2e8f0" fontSize="10">{copy.imaginaryAxis}</text>
            <line
              x1={origin.x}
              y1={origin.y}
              x2={firstPoint.x}
              y2={firstPoint.y}
              stroke="#22d3ee"
              strokeWidth="3"
              markerEnd="url(#polar-arrow-cyan)"
              style={{ transition: "x2 350ms ease, y2 350ms ease" }}
            />
            {mode !== "convert" && (
              <line
                x1={origin.x}
                y1={origin.y}
                x2={secondPoint.x}
                y2={secondPoint.y}
                stroke="#a78bfa"
                strokeWidth="3"
                markerEnd="url(#polar-arrow-violet)"
                style={{ transition: "x2 350ms ease, y2 350ms ease" }}
              />
            )}
            {resultPoint && (
              <line
                x1={origin.x}
                y1={origin.y}
                x2={resultPoint.x}
                y2={resultPoint.y}
                stroke="#fb7185"
                strokeWidth="3.5"
                strokeDasharray="5 4"
                markerEnd="url(#polar-arrow-rose)"
                style={{ transition: "x2 350ms ease, y2 350ms ease" }}
              />
            )}
            <circle cx={firstPoint.x} cy={firstPoint.y} r="5" fill="#22d3ee" />
            {mode !== "convert" && <circle cx={secondPoint.x} cy={secondPoint.y} r="5" fill="#a78bfa" />}
            {resultPoint && (
              <circle cx={resultPoint.x} cy={resultPoint.y} r="7" fill="#fb7185" stroke="#fff1f2" strokeWidth="2">
                <animate attributeName="r" values="6;9;6" dur="1.4s" repeatCount="indefinite" />
              </circle>
            )}
            <circle cx={origin.x} cy={origin.y} r="4" fill="#f8fafc" />
          </svg>
          <div className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-slate-200">
            <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-cyan-400" />{copy.firstLegend}</span>
            {mode !== "convert" && <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-violet-400" />{copy.secondLegend}</span>}
            {resultPoint && <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-rose-400" />{copy.resultLegend}</span>}
          </div>
        </div>

        <div className="space-y-3">
          {sliders
            .filter(({ key }) => mode !== "convert" || key === "r1" || key === "theta1")
            .map(({ key, label, min, max, step }) => (
            <label key={key} className="block rounded-2xl border border-white/10 bg-white/5 p-3 text-xs text-slate-300">
              <span className="mb-2 flex justify-between gap-2">
                <span>{label}</span>
                <output className="font-bold text-white">
                  <InlineMath
                    math={key.startsWith("theta")
                      ? `${formulaNumber(values[key], language)}^\\circ`
                      : formulaNumber(values[key], language)}
                  />
                </output>
              </span>
              <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={values[key]}
                onChange={(event) => updateValue(key, Number(event.currentTarget.value))}
                aria-label={label}
                className="w-full accent-cyan-300"
              />
            </label>
          ))}
          <div className="rounded-2xl border border-rose-300/20 bg-rose-400/10 p-4">
            <p className="mb-2 text-xs font-black uppercase tracking-wider text-rose-100">{copy.polarOutput}</p>
            {divisorIsZero
              ? <p className="text-sm leading-6 text-amber-50">{copy.zeroDivisorWarning}</p>
              : outputPolarMath && <BlockMath math={localizeFormula(outputPolarMath, language)} />}
            {result?.modulus === 0 && <p className="mt-2 text-xs leading-5 text-amber-50">{copy.zeroArgumentWarning}</p>}
            <p className="mb-2 mt-4 text-xs font-black uppercase tracking-wider text-cyan-100">{copy.rectangularOutput}</p>
            {divisorIsZero
              ? <p className="text-sm leading-6 text-amber-50">{copy.zeroDivisorWarning}</p>
              : outputRectangularMath && <BlockMath math={localizeFormula(outputRectangularMath, language)} />}
          </div>
          <button
            type="button"
            onClick={() => {
              setValues({ r1: 2, theta1: 60, r2: 3, theta2: 30 });
              setMode("convert");
              setUnit("degrees");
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

const SmaKompleksBentukPolarPage = () => {
  const { language } = useLanguage();
  const copy = pickLang(translations, language);
  const sectionFormulas = [
    "z=r(\\cos\\theta+i\\sin\\theta),\\quad a=r\\cos\\theta,\\quad b=r\\sin\\theta",
    "z_1z_2=r_1r_2\\left(\\cos(\\theta_1+\\theta_2)+i\\sin(\\theta_1+\\theta_2)\\right)",
    "\\frac{z_1}{z_2}=\\frac{r_1}{r_2}\\left(\\cos(\\theta_1-\\theta_2)+i\\sin(\\theta_1-\\theta_2)\\right),\\quad r_2\\ne0",
  ];

  return (
    <div className="animation-submaterial-route sma-statistika-route relative min-h-[100dvh] overflow-hidden bg-[#080f1e] text-slate-100">
      <Starfield />
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/bilangan-kompleks" />
      <main className="relative z-10 mx-auto w-full max-w-5xl space-y-6 px-4 pb-14 pt-20 sm:px-6">
        <header className="relative overflow-hidden rounded-3xl border border-indigo-300/20 bg-gradient-to-br from-indigo-950/90 via-slate-900/90 to-cyan-950/80 p-5 shadow-2xl shadow-indigo-950/30 sm:p-8">
          <div className="absolute -right-7 -top-8 opacity-30" aria-hidden="true">
            <svg viewBox="0 0 180 140" className="w-44">
              <path d="M18 72 H155 M86 22 V122" stroke="#67e8f9" strokeWidth="3" />
              <path d="M86 72 L127 38 M127 38 L142 28" stroke="#a78bfa" strokeWidth="4" strokeLinecap="round" />
              <circle cx="127" cy="38" r="9" fill="#22d3ee">
                <animate attributeName="cy" values="38;49;38" dur="2.4s" repeatCount="indefinite" />
              </circle>
              <circle cx="142" cy="28" r="8" fill="#fb7185" />
              <circle cx="86" cy="72" r="11" fill="#facc15" />
              <circle cx="83" cy="70" r="1.5" fill="#713f12" />
              <circle cx="89" cy="70" r="1.5" fill="#713f12" />
              <path d="M82 76 Q86 80 90 76" fill="none" stroke="#713f12" strokeWidth="1.5" />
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
          <p className="mb-4 text-sm leading-7 text-slate-200"><InlineMathText text={copy.summary} /></p>
          <div className="grid gap-3 md:grid-cols-3">
            {([
              { title: copy.polarTitle, text: copy.polarText, formula: "z=r(\\cos\\theta+i\\sin\\theta)" },
              { title: copy.conversionTitle, text: copy.conversionText, formula: "a=r\\cos\\theta,\\quad b=r\\sin\\theta" },
              { title: copy.operationTitle, text: copy.operationText, formula: "|z_1z_2|=r_1r_2,\\quad\\arg(z_1z_2)=\\theta_1+\\theta_2" },
            ]).map(({ title, text, formula }, index) => (
              <article
                key={title}
                className={`rounded-2xl border p-4 text-center ${
                  index === 0
                    ? "border-cyan-300/20 bg-cyan-400/10"
                    : index === 1
                      ? "border-fuchsia-300/20 bg-fuchsia-400/10"
                      : "border-amber-300/20 bg-amber-400/10"
                }`}
              >
                <h3 className="mb-2 font-bold text-white">{title}</h3>
                <div className="overflow-x-auto text-cyan-50">
                  <BlockMath math={localizeFormula(formula, language)} />
                </div>
                <p className="text-sm leading-6 text-slate-200"><InlineMathText text={text} /></p>
              </article>
            ))}
          </div>
        </section>

        <PolarExplorer copy={copy} language={language} />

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
                <BlockMath math={localizeFormula(sectionFormulas[sectionIndex], language)} />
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

export default SmaKompleksBentukPolarPage;
