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
  title: "Modulus dan Argumen: Jarak, Sudut, dan Sifat-sifatnya",
  eyebrow: "BILANGAN KOMPLEKS · PEMINATAN MIPA · BUKU ANIMASI SMA",
  intro:
    "Setiap bilangan kompleks punya dua petunjuk seru: seberapa jauh titiknya dari pusat dan ke arah mana ia menunjuk. Dua petunjuk ini disebut modulus dan argumen. Yuk, ukur jarak, baca sudut, lalu intip sifat-sifatnya!",
  back: "Kembali ke Bilangan Kompleks",
  summaryTitle: "Ringkasan Intisari",
  summary:
    "Modulus adalah jarak titik kompleks dari titik asal, sedangkan argumen adalah sudut arah vektornya terhadap sumbu real positif. Modulus selalu tidak negatif; argumen suatu bilangan tak nol dapat berbeda sebesar kelipatan $2\\pi$.",
  modulusTitle: "Modulus sebagai Jarak",
  modulusText:
    "Jika $z=a+bi$, titiknya berada di $(a,b)$. Jaraknya dari titik asal dihitung dengan Teorema Pythagoras. Modulus bernilai nol hanya untuk bilangan kompleks nol.",
  argumentTitle: "Argumen sebagai Sudut",
  argumentText:
    "Argumen mengukur rotasi dari sumbu real positif menuju vektor $z$. Sudut utama dipilih pada interval $(-\\pi,\\pi]$; menambah atau mengurangi $2\\pi$ menghasilkan arah yang sama.",
  propertiesTitle: "Sifat Operasi yang Menarik",
  propertiesText:
    "Modulus hasil kali adalah hasil kali modulus. Argumen hasil kali dijumlahkan, sedangkan argumen hasil bagi dikurangkan (dengan memperhatikan kelipatan $2\\pi$). Konjugat menjaga modulus dan membalik arah sudut.",
  formulaLabel: "Rumus inti",
  examplesTitle: "Contoh dan Pembahasan",
  questionLabel: "Soal",
  solutionLabel: "Langkah demi langkah",
  answerLabel: "Jawaban",
  easyLabel: "Mudah",
  mediumLabel: "Sedang",
  hardLabel: "Sulit",
  visualTitle: "Kompas Modulus dan Argumen",
  visualIntro:
    "Geser komponen real dan imajiner. Vektor akan bergerak; panjangnya menunjukkan modulus, sedangkan sudutnya menunjukkan argumen. Pilih derajat atau radian untuk membaca arah!",
  chartAria: "Diagram kompleks interaktif dengan vektor, panjang, dan sudut argumen.",
  realAxis: "Sumbu real",
  imaginaryAxis: "Sumbu imajiner",
  realComponent: "Komponen real",
  imaginaryComponent: "Koefisien imajiner",
  degrees: "Derajat",
  radians: "Radian",
  modulusOutput: "Modulus",
  argumentOutput: "Argumen utama",
  originWarning: "Di titik asal, modulusnya nol dan argumennya tidak terdefinisi.",
  reset: "Atur ulang",
  tipTitle: "Trik jitu",
  tip:
    "Jangan hanya memakai $\\arctan(b/a)$ untuk menentukan sudut: periksa kuadrannya juga. Fungsi $\\operatorname{atan2}(b,a)$ mempertimbangkan tanda kedua komponen. Untuk $z=0$, argumen tidak terdefinisi.",
  outroTitle: "Jarak dan arah sudah terbaca!",
  outro:
    "Ubah komponen pada kompas dan perhatikan bagaimana panjang serta sudut berubah. Saat mengalikan bilangan kompleks, modulus mengalikan dan argumen menjumlah—bekal mantap untuk belajar bentuk polar!",
  sections: [
    {
      title: "Modulus: Jarak dari Titik Asal",
      summary:
        "Bilangan $z=a+bi$ diwakili titik $(a,b)$. Modulusnya adalah panjang vektor dari $(0,0)$ ke titik itu, sehingga dihitung menggunakan Teorema Pythagoras.",
      examples: [
        {
          title: "Menghitung modulus bilangan sederhana",
          prompt: "Tentukan jarak titik bilangan kompleks ini dari titik asal.",
          questionMath: "z=3+4i",
          steps: [
            { text: "Baca komponen real dan koefisien imajinernya.", math: "a=3,\\quad b=4" },
            { text: "Gunakan rumus jarak pada bidang.", math: "|z|=\\sqrt{a^2+b^2}" },
            { text: "Substitusikan nilai, lalu hitung.", math: "|z|=\\sqrt{3^2+4^2}=\\sqrt{25}=5" },
          ],
          answerMath: "|3+4i|=5",
          conclusion: "Titiknya berjarak 5 satuan dari titik asal.",
        },
        {
          title: "Modulus dengan komponen negatif",
          prompt: "Tentukan modulus dan kuadran titik yang mewakili bilangan ini.",
          questionMath: "z=-5-12i",
          steps: [
            { text: "Komponen real dan imajiner bernilai negatif, jadi titiknya berada di kuadran III.", math: "a=-5,\\quad b=-12" },
            { text: "Masukkan kedua komponen ke rumus modulus.", math: "|z|=\\sqrt{(-5)^2+(-12)^2}" },
            { text: "Kuadratkan, jumlahkan, lalu ambil akar positif.", math: "|z|=\\sqrt{25+144}=13" },
          ],
          answerMath: "|-5-12i|=13",
          conclusion: "Jarak selalu nonnegatif, meskipun kedua koordinatnya negatif.",
        },
        {
          title: "Mencari komponen yang belum diketahui",
          prompt: "Komponen imajiner bilangan ini positif. Tentukan nilai $b$ yang memenuhi informasi modulusnya.",
          questionMath: "z=6+bi,\\quad |z|=10",
          steps: [
            { text: "Gunakan hubungan antara modulus dan kedua komponen.", math: "10^2=6^2+b^2" },
            { text: "Sederhanakan persamaan kuadratnya.", math: "100=36+b^2\\quad\\Rightarrow\\quad b^2=64" },
            { text: "Ambil akar dan pilih tanda sesuai informasi bahwa $b$ positif.", math: "b=8" },
          ],
          answerMath: "b=8",
          conclusion: "Bilangan itu adalah $6+8i$; titiknya berada di kuadran I dan berjarak 10 satuan dari titik asal.",
        },
      ],
    },
    {
      title: "Argumen: Sudut yang Menunjukkan Arah",
      summary:
        "Argumen adalah sudut berarah dari sumbu real positif ke vektor bilangan kompleks. Posisi kuadran menentukan tanda dan besar sudut. Semua argumen suatu bilangan tak nol berbeda sebesar $2k\\pi$.",
      examples: [
        {
          title: "Sudut istimewa di kuadran I",
          prompt: "Tentukan modulus dan argumen utama dalam radian serta derajat.",
          questionMath: "z=1+\\sqrt{3}i",
          steps: [
            { text: "Titik $(1,\\sqrt{3})$ berada di kuadran I, sehingga sudutnya positif.", math: "\\theta=\\arctan\\left(\\frac{\\sqrt{3}}{1}\\right)" },
            { text: "Kenali perbandingan sudut istimewanya.", math: "\\theta=\\frac{\\pi}{3}=60^\\circ" },
            { text: "Hitung modulusnya untuk melengkapi pasangan polar.", math: "|z|=\\sqrt{1^2+(\\sqrt{3})^2}=2" },
          ],
          answerMath: "|z|=2,\\quad\\operatorname{Arg}(z)=\\frac{\\pi}{3}=60^\\circ",
          conclusion: "Vektornya sepanjang 2 satuan dan membentuk sudut $60^\\circ$ dari sumbu real positif.",
        },
        {
          title: "Menentukan sudut di kuadran II",
          prompt: "Tentukan argumen utama bilangan kompleks ini.",
          questionMath: "z=-1+i",
          steps: [
            { text: "Titik $(-1,1)$ berada di kuadran II.", math: "a<0,\\quad b>0" },
            { text: "Sudut acuan memiliki tangen dengan nilai mutlak 1.", math: "\\alpha=\\frac{\\pi}{4}" },
            { text: "Sudut kuadran II adalah $\\pi$ dikurangi sudut acuan.", math: "\\operatorname{Arg}(z)=\\pi-\\frac{\\pi}{4}=\\frac{3\\pi}{4}" },
          ],
          answerMath: "\\operatorname{Arg}(-1+i)=\\frac{3\\pi}{4}=135^\\circ",
          conclusion: "Pemeriksaan kuadran mencegah kita memilih sudut $-\\pi/4$ yang arahnya keliru.",
        },
        {
          title: "Sudut utama negatif",
          prompt: "Cari modulus, argumen utama, dan semua argumen bilangan ini.",
          questionMath: "z=-\\sqrt{3}-i",
          steps: [
            { text: "Titik berada di kuadran III. Sudut acuannya adalah $\\pi/6$.", math: "\\alpha=\\arctan\\left(\\frac{1}{\\sqrt{3}}\\right)=\\frac{\\pi}{6}" },
            { text: "Dalam interval sudut utama $(-\\pi,\\pi]$, arah kuadran III ditulis sebagai sudut negatif.", math: "\\operatorname{Arg}(z)=-\\pi+\\frac{\\pi}{6}=-\\frac{5\\pi}{6}" },
            { text: "Modulus dihitung dari kedua koordinat.", math: "|z|=\\sqrt{3+1}=2" },
            { text: "Argumen lainnya diperoleh dengan menambah kelipatan $2\\pi$.", math: "\\arg(z)=-\\frac{5\\pi}{6}+2k\\pi,\\quad k\\in\\mathbb{Z}" },
          ],
          answerMath: "|z|=2,\\quad\\operatorname{Arg}(z)=-\\frac{5\\pi}{6}",
          conclusion: "Sudut utama berada di kuadran III sebagai sudut negatif; sudut yang searah juga bisa ditulis $7\\pi/6$.",
        },
      ],
    },
    {
      title: "Sifat Modulus dan Argumen pada Operasi",
      summary:
        "Saat bilangan kompleks dikalikan, panjang dikalikan dan sudut dijumlahkan. Saat dibagi, panjang dibagi dan sudut dikurangkan. Konjugasi mencerminkan titik pada sumbu real.",
      examples: [
        {
          title: "Modulus dan argumen hasil kali",
          prompt: "Hitung hasil kali, modulusnya, dan argumen utama hasilnya.",
          questionMath: "z_1=1+i,\\quad z_2=\\sqrt{3}+i",
          steps: [
            { text: "Kalikan bentuk aljabarnya dan gunakan $i^2=-1$.", math: "z_1z_2=(1+i)(\\sqrt{3}+i)=(\\sqrt{3}-1)+(\\sqrt{3}+1)i" },
            { text: "Modulus hasil kali sama dengan hasil kali modulus.", math: "|z_1z_2|=|z_1||z_2|=\\sqrt{2}\\cdot2=2\\sqrt{2}" },
            { text: "Jumlahkan argumen kedua faktor.", math: "\\arg(z_1z_2)=\\frac{\\pi}{4}+\\frac{\\pi}{6}=\\frac{5\\pi}{12}" },
          ],
          answerMath: "|z_1z_2|=2\\sqrt{2},\\quad\\operatorname{Arg}(z_1z_2)=\\frac{5\\pi}{12}",
          conclusion: "Hasil kali memiliki panjang hasil kali kedua panjang dan arah jumlah kedua sudut.",
        },
        {
          title: "Sudut hasil bagi",
          prompt: "Tentukan hasil bagi serta modulus dan argumennya.",
          questionMath: "\\frac{1+i}{1-i}",
          steps: [
            { text: "Sederhanakan pecahan dengan mengalikan pembilang dan penyebut dengan konjugat penyebut.", math: "\\frac{1+i}{1-i}\\cdot\\frac{1+i}{1+i}=\\frac{(1+i)^2}{2}=i" },
            { text: "Modulus hasil bagi adalah perbandingan modulus pembilang dan penyebut.", math: "\\left|\\frac{1+i}{1-i}\\right|=\\frac{\\sqrt{2}}{\\sqrt{2}}=1" },
            { text: "Kurangkan argumen penyebut dari argumen pembilang.", math: "\\arg\\left(\\frac{1+i}{1-i}\\right)=\\frac{\\pi}{4}-\\left(-\\frac{\\pi}{4}\\right)=\\frac{\\pi}{2}" },
          ],
          answerMath: "\\frac{1+i}{1-i}=i,\\quad |i|=1,\\quad\\operatorname{Arg}(i)=\\frac{\\pi}{2}",
          conclusion: "Hasil baginya adalah titik satu satuan pada sumbu imajiner positif.",
        },
        {
          title: "Konjugat mencerminkan arah",
          prompt: "Tentukan modulus dan argumen utama bilangan serta konjugatnya.",
          questionMath: "z=1+\\sqrt{3}i",
          steps: [
            { text: "Bilangan awal memiliki modulus 2 dan argumen $\\pi/3$.", math: "|z|=2,\\quad\\operatorname{Arg}(z)=\\frac{\\pi}{3}" },
            { text: "Konjugat mempertahankan bagian real dan membalik tanda bagian imajiner.", math: "\\overline{z}=1-\\sqrt{3}i" },
            { text: "Modulus tetap, sedangkan sudutnya berlawanan tanda.", math: "|\\overline{z}|=2,\\quad\\operatorname{Arg}(\\overline{z})=-\\frac{\\pi}{3}" },
          ],
          answerMath: "|\\overline{z}|=|z|,\\quad\\arg(\\overline{z})\\equiv-\\arg(z)\\pmod{2\\pi}",
          conclusion: "Pada diagram Argand, titik konjugat merupakan pantulan terhadap sumbu real.",
        },
      ],
    },
  ],
};

type LessonCopy = typeof id;

const en: LessonCopy = {
  title: "Modulus and Argument: Distance, Angle, and Their Properties",
  eyebrow: "COMPLEX NUMBERS · MATHEMATICS SPECIALIZATION · HIGH SCHOOL ANIMATED BOOK",
  intro:
    "Every complex number comes with two handy clues: how far its point is from the center and which way it points. These are its modulus and argument. Let’s measure distance, read angles, and explore their properties!",
  back: "Back to Complex Numbers",
  summaryTitle: "Key Takeaways",
  summary:
    "The modulus is the distance from a complex point to the origin, while the argument is the direction angle from the positive real axis. Modulus is never negative; arguments of a nonzero number can differ by multiples of $2\\pi$.",
  modulusTitle: "Modulus as Distance",
  modulusText:
    "For $z=a+bi$, the point is $(a,b)$. Its distance from the origin follows from the Pythagorean theorem. The modulus is zero only for the zero complex number.",
  argumentTitle: "Argument as Direction",
  argumentText:
    "The argument measures the turn from the positive real axis to the vector $z$. The principal argument is chosen in $(-\\pi,\\pi]$; adding or subtracting $2\\pi$ gives the same direction.",
  propertiesTitle: "Handy Operation Properties",
  propertiesText:
    "The modulus of a product is the product of the moduli. Product arguments add, while quotient arguments subtract (accounting for multiples of $2\\pi$). Conjugation keeps the modulus and reverses the angle.",
  formulaLabel: "Core formulas",
  examplesTitle: "Examples and Solutions",
  questionLabel: "Question",
  solutionLabel: "Step-by-step solution",
  answerLabel: "Answer",
  easyLabel: "Easy",
  mediumLabel: "Medium",
  hardLabel: "Hard",
  visualTitle: "Modulus and Argument Compass",
  visualIntro:
    "Move the real and imaginary components. The vector moves with them: its length shows the modulus, and its direction shows the argument. Choose degrees or radians to read the angle!",
  chartAria: "Interactive complex-plane diagram with a vector, its length, and its argument angle.",
  realAxis: "Real axis",
  imaginaryAxis: "Imaginary axis",
  realComponent: "Real component",
  imaginaryComponent: "Imaginary coefficient",
  degrees: "Degrees",
  radians: "Radians",
  modulusOutput: "Modulus",
  argumentOutput: "Principal argument",
  originWarning: "At the origin, the modulus is zero and the argument is undefined.",
  reset: "Reset",
  tipTitle: "Quick tip",
  tip:
    "Do not use $\\arctan(b/a)$ alone to choose the angle: check the quadrant too. The function $\\operatorname{atan2}(b,a)$ accounts for both component signs. The argument of $z=0$ is undefined.",
  outroTitle: "Distance and direction—decoded!",
  outro:
    "Change the components in the compass and watch the length and angle shift. When complex numbers are multiplied, their moduli multiply and their arguments add—a great lead-in to polar form!",
  sections: [
    {
      title: "Modulus: Distance from the Origin",
      summary:
        "The complex number $z=a+bi$ is represented by $(a,b)$. Its modulus is the vector length from $(0,0)$ to that point, found with the Pythagorean theorem.",
      examples: [
        {
          title: "Finding a basic modulus",
          prompt: "Find the distance from the origin to the point for this complex number.",
          questionMath: "z=3+4i",
          steps: [
            { text: "Read its real component and imaginary coefficient.", math: "a=3,\\quad b=4" },
            { text: "Use the distance formula on the plane.", math: "|z|=\\sqrt{a^2+b^2}" },
            { text: "Substitute and calculate.", math: "|z|=\\sqrt{3^2+4^2}=\\sqrt{25}=5" },
          ],
          answerMath: "|3+4i|=5",
          conclusion: "The point is 5 units from the origin.",
        },
        {
          title: "A modulus with negative components",
          prompt: "Find the modulus and quadrant of the point for this number.",
          questionMath: "z=-5-12i",
          steps: [
            { text: "Both components are negative, so the point lies in quadrant III.", math: "a=-5,\\quad b=-12" },
            { text: "Substitute both components into the modulus formula.", math: "|z|=\\sqrt{(-5)^2+(-12)^2}" },
            { text: "Square, add, and take the positive square root.", math: "|z|=\\sqrt{25+144}=13" },
          ],
          answerMath: "|-5-12i|=13",
          conclusion: "Distance is always nonnegative, even when both coordinates are negative.",
        },
        {
          title: "Finding a missing component",
          prompt: "The imaginary component of this number is positive. Find the value of $b$ from its modulus.",
          questionMath: "z=6+bi,\\quad |z|=10",
          steps: [
            { text: "Use the relationship between the modulus and the two components.", math: "10^2=6^2+b^2" },
            { text: "Simplify the equation.", math: "100=36+b^2\\quad\\Rightarrow\\quad b^2=64" },
            { text: "Take the square root and choose the sign that makes $b$ positive.", math: "b=8" },
          ],
          answerMath: "b=8",
          conclusion: "The number is $6+8i$; its point lies in quadrant I, 10 units from the origin.",
        },
      ],
    },
    {
      title: "Argument: The Angle That Shows Direction",
      summary:
        "The argument is the directed angle from the positive real axis to the complex-number vector. Its quadrant determines the sign and size of the angle. Arguments of a nonzero number differ by $2k\\pi$.",
      examples: [
        {
          title: "A special angle in quadrant I",
          prompt: "Find the modulus and principal argument in radians and degrees.",
          questionMath: "z=1+\\sqrt{3}i",
          steps: [
            { text: "The point $(1,\\sqrt{3})$ is in quadrant I, so its angle is positive.", math: "\\theta=\\arctan\\left(\\frac{\\sqrt{3}}{1}\\right)" },
            { text: "Recognize the special-angle ratio.", math: "\\theta=\\frac{\\pi}{3}=60^\\circ" },
            { text: "Find the modulus to complete the polar information.", math: "|z|=\\sqrt{1^2+(\\sqrt{3})^2}=2" },
          ],
          answerMath: "|z|=2,\\quad\\operatorname{Arg}(z)=\\frac{\\pi}{3}=60^\\circ",
          conclusion: "The vector has length 2 and points $60^\\circ$ above the positive real axis.",
        },
        {
          title: "Finding an angle in quadrant II",
          prompt: "Find the principal argument of this complex number.",
          questionMath: "z=-1+i",
          steps: [
            { text: "The point $(-1,1)$ lies in quadrant II.", math: "a<0,\\quad b>0" },
            { text: "Its reference angle has tangent with magnitude 1.", math: "\\alpha=\\frac{\\pi}{4}" },
            { text: "The quadrant-II angle is $\\pi$ minus the reference angle.", math: "\\operatorname{Arg}(z)=\\pi-\\frac{\\pi}{4}=\\frac{3\\pi}{4}" },
          ],
          answerMath: "\\operatorname{Arg}(-1+i)=\\frac{3\\pi}{4}=135^\\circ",
          conclusion: "Checking the quadrant avoids choosing $-\\pi/4$, which points in the wrong direction.",
        },
        {
          title: "A negative principal angle",
          prompt: "Find the modulus, principal argument, and all arguments of this number.",
          questionMath: "z=-\\sqrt{3}-i",
          steps: [
            { text: "The point is in quadrant III, with reference angle $\\pi/6$.", math: "\\alpha=\\arctan\\left(\\frac{1}{\\sqrt{3}}\\right)=\\frac{\\pi}{6}" },
            { text: "In the principal interval $(-\\pi,\\pi]$, the quadrant-III direction is written as a negative angle.", math: "\\operatorname{Arg}(z)=-\\pi+\\frac{\\pi}{6}=-\\frac{5\\pi}{6}" },
            { text: "Find the modulus from the two coordinates.", math: "|z|=\\sqrt{3+1}=2" },
            { text: "Add multiples of $2\\pi$ to get the other arguments.", math: "\\arg(z)=-\\frac{5\\pi}{6}+2k\\pi,\\quad k\\in\\mathbb{Z}" },
          ],
          answerMath: "|z|=2,\\quad\\operatorname{Arg}(z)=-\\frac{5\\pi}{6}",
          conclusion: "The principal angle is negative in quadrant III; the same direction can also be written $7\\pi/6$.",
        },
      ],
    },
    {
      title: "Modulus and Argument Rules for Operations",
      summary:
        "When complex numbers are multiplied, their lengths multiply and their angles add. For division, lengths divide and angles subtract. Conjugation reflects the point across the real axis.",
      examples: [
        {
          title: "Modulus and argument of a product",
          prompt: "Find the product, its modulus, and its principal argument.",
          questionMath: "z_1=1+i,\\quad z_2=\\sqrt{3}+i",
          steps: [
            { text: "Multiply in standard form and use $i^2=-1$.", math: "z_1z_2=(1+i)(\\sqrt{3}+i)=(\\sqrt{3}-1)+(\\sqrt{3}+1)i" },
            { text: "The product modulus equals the product of the moduli.", math: "|z_1z_2|=|z_1||z_2|=\\sqrt{2}\\cdot2=2\\sqrt{2}" },
            { text: "Add the arguments of the two factors.", math: "\\arg(z_1z_2)=\\frac{\\pi}{4}+\\frac{\\pi}{6}=\\frac{5\\pi}{12}" },
          ],
          answerMath: "|z_1z_2|=2\\sqrt{2},\\quad\\operatorname{Arg}(z_1z_2)=\\frac{5\\pi}{12}",
          conclusion: "The product has the product of the lengths and the sum of the directions.",
        },
        {
          title: "The angle of a quotient",
          prompt: "Find the quotient, its modulus, and its argument.",
          questionMath: "\\frac{1+i}{1-i}",
          steps: [
            { text: "Simplify by multiplying top and bottom by the denominator’s conjugate.", math: "\\frac{1+i}{1-i}\\cdot\\frac{1+i}{1+i}=\\frac{(1+i)^2}{2}=i" },
            { text: "The quotient modulus is the numerator modulus divided by the denominator modulus.", math: "\\left|\\frac{1+i}{1-i}\\right|=\\frac{\\sqrt{2}}{\\sqrt{2}}=1" },
            { text: "Subtract the denominator’s argument from the numerator’s.", math: "\\arg\\left(\\frac{1+i}{1-i}\\right)=\\frac{\\pi}{4}-\\left(-\\frac{\\pi}{4}\\right)=\\frac{\\pi}{2}" },
          ],
          answerMath: "\\frac{1+i}{1-i}=i,\\quad |i|=1,\\quad\\operatorname{Arg}(i)=\\frac{\\pi}{2}",
          conclusion: "The quotient is one unit along the positive imaginary axis.",
        },
        {
          title: "Conjugation reflects direction",
          prompt: "Find the modulus and principal argument of the number and its conjugate.",
          questionMath: "z=1+\\sqrt{3}i",
          steps: [
            { text: "The original number has modulus 2 and argument $\\pi/3$.", math: "|z|=2,\\quad\\operatorname{Arg}(z)=\\frac{\\pi}{3}" },
            { text: "Conjugation keeps the real part and reverses the sign of the imaginary part.", math: "\\overline{z}=1-\\sqrt{3}i" },
            { text: "The modulus stays the same while the angle changes sign.", math: "|\\overline{z}|=2,\\quad\\operatorname{Arg}(\\overline{z})=-\\frac{\\pi}{3}" },
          ],
          answerMath: "|\\overline{z}|=|z|,\\quad\\arg(\\overline{z})\\equiv-\\arg(z)\\pmod{2\\pi}",
          conclusion: "On an Argand diagram, the conjugate point is the reflection across the real axis.",
        },
      ],
    },
  ],
};

const msMY: LessonCopy = {
  title: "Modulus dan Argumen: Jarak, Sudut dan Sifat-sifatnya",
  eyebrow: "NOMBOR KOMPLEKS · PENGKHUSUSAN MATEMATIK · BUKU ANIMASI SEKOLAH MENENGAH",
  intro:
    "Setiap nombor kompleks mempunyai dua petunjuk menarik: sejauh mana titiknya dari pusat dan ke arah mana ia menunjuk. Inilah modulus dan argumen. Jom ukur jarak, baca sudut dan terokai sifatnya!",
  back: "Kembali ke Nombor Kompleks",
  summaryTitle: "Inti Pati",
  summary:
    "Modulus ialah jarak titik kompleks dari asalan, manakala argumen ialah sudut arah vektor dari paksi nyata positif. Modulus tidak pernah negatif; argumen bagi nombor bukan sifar boleh berbeza sebanyak gandaan $2\\pi$.",
  modulusTitle: "Modulus sebagai Jarak",
  modulusText:
    "Jika $z=a+bi$, titiknya ialah $(a,b)$. Jarak dari asalan diperoleh dengan Teorem Pythagoras. Modulus bernilai sifar hanya bagi nombor kompleks sifar.",
  argumentTitle: "Argumen sebagai Arah",
  argumentText:
    "Argumen mengukur putaran dari paksi nyata positif ke vektor $z$. Argumen utama dipilih dalam $(-\\pi,\\pi]$; tambah atau tolak $2\\pi$ memberikan arah yang sama.",
  propertiesTitle: "Sifat Operasi yang Menarik",
  propertiesText:
    "Modulus hasil darab ialah hasil darab modulus. Argumen hasil darab dijumlahkan, manakala argumen hasil bahagi ditolak (dengan mengambil kira gandaan $2\\pi$). Konjugat mengekalkan modulus dan membalikkan sudut.",
  formulaLabel: "Rumus utama",
  examplesTitle: "Contoh dan Penyelesaian",
  questionLabel: "Soalan",
  solutionLabel: "Penyelesaian langkah demi langkah",
  answerLabel: "Jawapan",
  easyLabel: "Mudah",
  mediumLabel: "Sederhana",
  hardLabel: "Sukar",
  visualTitle: "Kompas Modulus dan Argumen",
  visualIntro:
    "Laraskan komponen nyata dan imajiner. Vektor akan bergerak: panjangnya menunjukkan modulus dan arahnya menunjukkan argumen. Pilih darjah atau radian untuk membaca sudut!",
  chartAria: "Rajah satah kompleks interaktif dengan vektor, panjang dan sudut argumennya.",
  realAxis: "Paksi nyata",
  imaginaryAxis: "Paksi imajiner",
  realComponent: "Komponen nyata",
  imaginaryComponent: "Pekali imajiner",
  degrees: "Darjah",
  radians: "Radian",
  modulusOutput: "Modulus",
  argumentOutput: "Argumen utama",
  originWarning: "Di asalan, modulusnya sifar dan argumennya tidak ditakrifkan.",
  reset: "Tetapkan semula",
  tipTitle: "Petua pantas",
  tip:
    "Jangan gunakan $\\arctan(b/a)$ sahaja untuk memilih sudut; semak kuadran juga. Fungsi $\\operatorname{atan2}(b,a)$ mengambil kira tanda kedua-dua komponen. Argumen bagi $z=0$ tidak ditakrifkan.",
  outroTitle: "Jarak dan arah sudah jelas!",
  outro:
    "Ubah komponen dalam kompas dan perhatikan perubahan panjang serta sudut. Apabila nombor kompleks didarab, modulus didarab dan argumen dijumlahkan—persediaan yang baik untuk bentuk kutub!",
  sections: [
    {
      title: "Modulus: Jarak dari Asalan",
      summary:
        "Nombor kompleks $z=a+bi$ diwakili titik $(a,b)$. Modulusnya ialah panjang vektor dari $(0,0)$ ke titik itu, dikira dengan Teorem Pythagoras.",
      examples: [
        {
          title: "Mengira modulus asas",
          prompt: "Cari jarak titik nombor kompleks ini dari asalan.",
          questionMath: "z=3+4i",
          steps: [
            { text: "Kenal pasti komponen nyata dan pekali imajinernya.", math: "a=3,\\quad b=4" },
            { text: "Gunakan rumus jarak pada satah.", math: "|z|=\\sqrt{a^2+b^2}" },
            { text: "Gantikan nilai dan hitung.", math: "|z|=\\sqrt{3^2+4^2}=\\sqrt{25}=5" },
          ],
          answerMath: "|3+4i|=5",
          conclusion: "Titik itu berjarak 5 unit dari asalan.",
        },
        {
          title: "Modulus dengan komponen negatif",
          prompt: "Cari modulus dan kuadran titik yang mewakili nombor ini.",
          questionMath: "z=-5-12i",
          steps: [
            { text: "Kedua-dua komponen negatif, maka titik berada di kuadran III.", math: "a=-5,\\quad b=-12" },
            { text: "Masukkan kedua-dua komponen ke dalam rumus modulus.", math: "|z|=\\sqrt{(-5)^2+(-12)^2}" },
            { text: "Kuasa duakan, jumlahkan dan ambil punca kuasa dua positif.", math: "|z|=\\sqrt{25+144}=13" },
          ],
          answerMath: "|-5-12i|=13",
          conclusion: "Jarak sentiasa tidak negatif walaupun kedua-dua koordinat negatif.",
        },
        {
          title: "Mencari komponen yang belum diketahui",
          prompt: "Komponen imajiner nombor ini positif. Cari nilai $b$ daripada maklumat modulus.",
          questionMath: "z=6+bi,\\quad |z|=10",
          steps: [
            { text: "Gunakan hubungan modulus dengan kedua-dua komponen.", math: "10^2=6^2+b^2" },
            { text: "Permudahkan persamaan.", math: "100=36+b^2\\quad\\Rightarrow\\quad b^2=64" },
            { text: "Ambil punca kuasa dua dan pilih tanda yang menjadikan $b$ positif.", math: "b=8" },
          ],
          answerMath: "b=8",
          conclusion: "Nombornya ialah $6+8i$; titiknya berada di kuadran I dan berjarak 10 unit dari asalan.",
        },
      ],
    },
    {
      title: "Argumen: Sudut yang Menunjukkan Arah",
      summary:
        "Argumen ialah sudut berarah dari paksi nyata positif ke vektor nombor kompleks. Kuadran menentukan tanda dan saiz sudut. Argumen bagi nombor bukan sifar berbeza sebanyak $2k\\pi$.",
      examples: [
        {
          title: "Sudut istimewa di kuadran I",
          prompt: "Cari modulus dan argumen utama dalam radian serta darjah.",
          questionMath: "z=1+\\sqrt{3}i",
          steps: [
            { text: "Titik $(1,\\sqrt{3})$ berada di kuadran I, jadi sudutnya positif.", math: "\\theta=\\arctan\\left(\\frac{\\sqrt{3}}{1}\\right)" },
            { text: "Kenali nisbah sudut istimewa.", math: "\\theta=\\frac{\\pi}{3}=60^\\circ" },
            { text: "Cari modulus untuk melengkapkan maklumat kutub.", math: "|z|=\\sqrt{1^2+(\\sqrt{3})^2}=2" },
          ],
          answerMath: "|z|=2,\\quad\\operatorname{Arg}(z)=\\frac{\\pi}{3}=60^\\circ",
          conclusion: "Vektor itu sepanjang 2 unit dan membentuk sudut $60^\\circ$ dari paksi nyata positif.",
        },
        {
          title: "Mencari sudut di kuadran II",
          prompt: "Cari argumen utama nombor kompleks ini.",
          questionMath: "z=-1+i",
          steps: [
            { text: "Titik $(-1,1)$ berada di kuadran II.", math: "a<0,\\quad b>0" },
            { text: "Sudut rujukannya mempunyai tangen bernilai mutlak 1.", math: "\\alpha=\\frac{\\pi}{4}" },
            { text: "Sudut kuadran II ialah $\\pi$ ditolak sudut rujukan.", math: "\\operatorname{Arg}(z)=\\pi-\\frac{\\pi}{4}=\\frac{3\\pi}{4}" },
          ],
          answerMath: "\\operatorname{Arg}(-1+i)=\\frac{3\\pi}{4}=135^\\circ",
          conclusion: "Semakan kuadran mengelakkan pilihan $-\\pi/4$ yang menunjukkan arah salah.",
        },
        {
          title: "Sudut utama negatif",
          prompt: "Cari modulus, argumen utama dan semua argumen nombor ini.",
          questionMath: "z=-\\sqrt{3}-i",
          steps: [
            { text: "Titik berada di kuadran III dengan sudut rujukan $\\pi/6$.", math: "\\alpha=\\arctan\\left(\\frac{1}{\\sqrt{3}}\\right)=\\frac{\\pi}{6}" },
            { text: "Dalam julat utama $(-\\pi,\\pi]$, arah kuadran III ditulis sebagai sudut negatif.", math: "\\operatorname{Arg}(z)=-\\pi+\\frac{\\pi}{6}=-\\frac{5\\pi}{6}" },
            { text: "Hitung modulus daripada kedua-dua koordinat.", math: "|z|=\\sqrt{3+1}=2" },
            { text: "Tambah gandaan $2\\pi$ untuk memperoleh argumen lain.", math: "\\arg(z)=-\\frac{5\\pi}{6}+2k\\pi,\\quad k\\in\\mathbb{Z}" },
          ],
          answerMath: "|z|=2,\\quad\\operatorname{Arg}(z)=-\\frac{5\\pi}{6}",
          conclusion: "Sudut utama negatif di kuadran III; arah yang sama juga boleh ditulis $7\\pi/6$.",
        },
      ],
    },
    {
      title: "Sifat Modulus dan Argumen dalam Operasi",
      summary:
        "Apabila nombor kompleks didarab, panjang didarab dan sudut dijumlahkan. Untuk bahagi, panjang dibahagi dan sudut ditolak. Konjugat memantulkan titik merentasi paksi nyata.",
      examples: [
        {
          title: "Modulus dan argumen hasil darab",
          prompt: "Cari hasil darab, modulus dan argumen utamanya.",
          questionMath: "z_1=1+i,\\quad z_2=\\sqrt{3}+i",
          steps: [
            { text: "Darabkan dalam bentuk piawai dan gunakan $i^2=-1$.", math: "z_1z_2=(1+i)(\\sqrt{3}+i)=(\\sqrt{3}-1)+(\\sqrt{3}+1)i" },
            { text: "Modulus hasil darab ialah hasil darab modulus.", math: "|z_1z_2|=|z_1||z_2|=\\sqrt{2}\\cdot2=2\\sqrt{2}" },
            { text: "Jumlahkan argumen kedua-dua faktor.", math: "\\arg(z_1z_2)=\\frac{\\pi}{4}+\\frac{\\pi}{6}=\\frac{5\\pi}{12}" },
          ],
          answerMath: "|z_1z_2|=2\\sqrt{2},\\quad\\operatorname{Arg}(z_1z_2)=\\frac{5\\pi}{12}",
          conclusion: "Hasil darab mempunyai hasil darab panjang dan jumlah arah kedua-dua faktor.",
        },
        {
          title: "Sudut hasil bahagi",
          prompt: "Cari hasil bahagi, modulus dan argumennya.",
          questionMath: "\\frac{1+i}{1-i}",
          steps: [
            { text: "Permudahkan dengan mendarab pengangka dan penyebut dengan konjugat penyebut.", math: "\\frac{1+i}{1-i}\\cdot\\frac{1+i}{1+i}=\\frac{(1+i)^2}{2}=i" },
            { text: "Modulus hasil bahagi ialah modulus pengangka dibahagi modulus penyebut.", math: "\\left|\\frac{1+i}{1-i}\\right|=\\frac{\\sqrt{2}}{\\sqrt{2}}=1" },
            { text: "Tolak argumen penyebut daripada argumen pengangka.", math: "\\arg\\left(\\frac{1+i}{1-i}\\right)=\\frac{\\pi}{4}-\\left(-\\frac{\\pi}{4}\\right)=\\frac{\\pi}{2}" },
          ],
          answerMath: "\\frac{1+i}{1-i}=i,\\quad |i|=1,\\quad\\operatorname{Arg}(i)=\\frac{\\pi}{2}",
          conclusion: "Hasil bahagi ialah satu unit pada paksi imajiner positif.",
        },
        {
          title: "Konjugat memantulkan arah",
          prompt: "Cari modulus dan argumen utama nombor ini serta konjugatnya.",
          questionMath: "z=1+\\sqrt{3}i",
          steps: [
            { text: "Nombor asal mempunyai modulus 2 dan argumen $\\pi/3$.", math: "|z|=2,\\quad\\operatorname{Arg}(z)=\\frac{\\pi}{3}" },
            { text: "Konjugat mengekalkan bahagian nyata dan membalikkan tanda bahagian imajiner.", math: "\\overline{z}=1-\\sqrt{3}i" },
            { text: "Modulus kekal sama, manakala sudutnya bertukar tanda.", math: "|\\overline{z}|=2,\\quad\\operatorname{Arg}(\\overline{z})=-\\frac{\\pi}{3}" },
          ],
          answerMath: "|\\overline{z}|=|z|,\\quad\\arg(\\overline{z})\\equiv-\\arg(z)\\pmod{2\\pi}",
          conclusion: "Pada rajah Argand, titik konjugat ialah pantulan merentasi paksi nyata.",
        },
      ],
    },
  ],
};

const ja: LessonCopy = {
  title: "複素数の絶対値と偏角：距離・角度・性質",
  eyebrow: "複素数 · 数学発展 · 高校アニメーション教材",
  intro:
    "複素数には、点が原点からどれだけ離れているか、どちらを向いているかという二つの手がかりがあります。それが絶対値と偏角です。距離と角度を測り、性質を探ってみましょう！",
  back: "複素数に戻る",
  summaryTitle: "要点まとめ",
  summary:
    "絶対値は複素数の点と原点との距離、偏角は正の実軸からベクトルへの向きです。絶対値は常に0以上で、0でない複素数の偏角は $2\\pi$ の整数倍だけ異なります。",
  modulusTitle: "距離としての絶対値",
  modulusText:
    "$z=a+bi$ に対応する点は $(a,b)$ です。原点からの距離は三平方の定理で求めます。絶対値が0になるのは複素数が0のときだけです。",
  argumentTitle: "向きを表す偏角",
  argumentText:
    "偏角は正の実軸からベクトル $z$ までの回転角です。主偏角は $(-\\pi,\\pi]$ から選びます。$2\\pi$ を足し引きしても向きは変わりません。",
  propertiesTitle: "演算で使える性質",
  propertiesText:
    "積の絶対値は絶対値の積です。積の偏角は足し、商の偏角は引きます（$2\\pi$ の整数倍に注意）。共役は絶対値を保ち、角度の符号を反転させます。",
  formulaLabel: "基本公式",
  examplesTitle: "例題と解説",
  questionLabel: "問題",
  solutionLabel: "手順を追った解説",
  answerLabel: "答え",
  easyLabel: "基本",
  mediumLabel: "標準",
  hardLabel: "発展",
  visualTitle: "絶対値と偏角のコンパス",
  visualIntro:
    "実部と虚部の係数を動かしてみましょう。ベクトルの長さが絶対値、向きが偏角を表します。度またはラジアンを選んで角度を読み取れます！",
  chartAria: "ベクトル、長さ、偏角を表示する操作可能な複素平面図。",
  realAxis: "実軸",
  imaginaryAxis: "虚軸",
  realComponent: "実部",
  imaginaryComponent: "虚部の係数",
  degrees: "度",
  radians: "ラジアン",
  modulusOutput: "絶対値",
  argumentOutput: "主偏角",
  originWarning: "原点では絶対値は0で、偏角は定義されません。",
  reset: "リセット",
  tipTitle: "計算のコツ",
  tip:
    "角度を決めるとき、$\\arctan(b/a)$ だけで判断せず、象限も確認しましょう。$\\operatorname{atan2}(b,a)$ は両成分の符号を考慮します。$z=0$ の偏角は定義されません。",
  outroTitle: "距離と向きが見えてきた！",
  outro:
    "コンパスの成分を変えて、長さと角度の変化を観察しましょう。複素数の積では絶対値を掛け、偏角を足します。次の極形式につながる考え方です！",
  sections: [
    {
      title: "絶対値：原点からの距離",
      summary:
        "複素数 $z=a+bi$ は点 $(a,b)$ に対応します。絶対値は $(0,0)$ からその点までのベクトルの長さで、三平方の定理から求められます。",
      examples: [
        {
          title: "基本的な絶対値を求める",
          prompt: "この複素数に対応する点と原点との距離を求めましょう。",
          questionMath: "z=3+4i",
          steps: [
            { text: "実部と虚部の係数を読み取ります。", math: "a=3,\\quad b=4" },
            { text: "平面上の距離の公式を使います。", math: "|z|=\\sqrt{a^2+b^2}" },
            { text: "値を代入して計算します。", math: "|z|=\\sqrt{3^2+4^2}=\\sqrt{25}=5" },
          ],
          answerMath: "|3+4i|=5",
          conclusion: "点は原点から5離れています。",
        },
        {
          title: "成分が負のときの絶対値",
          prompt: "この数に対応する点の絶対値と象限を求めましょう。",
          questionMath: "z=-5-12i",
          steps: [
            { text: "両方の成分が負なので、点は第III象限にあります。", math: "a=-5,\\quad b=-12" },
            { text: "二つの成分を絶対値の公式に代入します。", math: "|z|=\\sqrt{(-5)^2+(-12)^2}" },
            { text: "平方を計算して足し、正の平方根を取ります。", math: "|z|=\\sqrt{25+144}=13" },
          ],
          answerMath: "|-5-12i|=13",
          conclusion: "座標がどちらも負でも、距離は常に0以上です。",
        },
        {
          title: "未知の成分を求める",
          prompt: "この数の虚部の係数は正です。絶対値の条件から $b$ を求めましょう。",
          questionMath: "z=6+bi,\\quad |z|=10",
          steps: [
            { text: "絶対値と二つの成分の関係を使います。", math: "10^2=6^2+b^2" },
            { text: "方程式を整理します。", math: "100=36+b^2\\quad\\Rightarrow\\quad b^2=64" },
            { text: "平方根を取り、$b$ が正という条件で符号を選びます。", math: "b=8" },
          ],
          answerMath: "b=8",
          conclusion: "数は $6+8i$ で、第I象限にあり、原点から10離れています。",
        },
      ],
    },
    {
      title: "偏角：向きを表す角度",
      summary:
        "偏角は正の実軸から複素数のベクトルまでの有向角です。象限によって角度の符号と大きさが決まります。0でない数の偏角は $2k\\pi$ だけ異なります。",
      examples: [
        {
          title: "第I象限の特別な角",
          prompt: "絶対値と主偏角をラジアンおよび度で求めましょう。",
          questionMath: "z=1+\\sqrt{3}i",
          steps: [
            { text: "点 $(1,\\sqrt{3})$ は第I象限にあるので、角度は正です。", math: "\\theta=\\arctan\\left(\\frac{\\sqrt{3}}{1}\\right)" },
            { text: "特別な角の比を認識します。", math: "\\theta=\\frac{\\pi}{3}=60^\\circ" },
            { text: "極形式の情報をそろえるため、絶対値も求めます。", math: "|z|=\\sqrt{1^2+(\\sqrt{3})^2}=2" },
          ],
          answerMath: "|z|=2,\\quad\\operatorname{Arg}(z)=\\frac{\\pi}{3}=60^\\circ",
          conclusion: "ベクトルの長さは2で、正の実軸から$60^\\circ$の方向を向きます。",
        },
        {
          title: "第II象限の角度",
          prompt: "この複素数の主偏角を求めましょう。",
          questionMath: "z=-1+i",
          steps: [
            { text: "点 $(-1,1)$ は第II象限にあります。", math: "a<0,\\quad b>0" },
            { text: "基準角の正接の絶対値は1です。", math: "\\alpha=\\frac{\\pi}{4}" },
            { text: "第II象限の角度は $\\pi$ から基準角を引きます。", math: "\\operatorname{Arg}(z)=\\pi-\\frac{\\pi}{4}=\\frac{3\\pi}{4}" },
          ],
          answerMath: "\\operatorname{Arg}(-1+i)=\\frac{3\\pi}{4}=135^\\circ",
          conclusion: "象限を確認すれば、向きが逆になる $-\\pi/4$ を選ばずに済みます。",
        },
        {
          title: "負の主偏角",
          prompt: "この数の絶対値、主偏角、すべての偏角を求めましょう。",
          questionMath: "z=-\\sqrt{3}-i",
          steps: [
            { text: "点は第III象限にあり、基準角は $\\pi/6$ です。", math: "\\alpha=\\arctan\\left(\\frac{1}{\\sqrt{3}}\\right)=\\frac{\\pi}{6}" },
            { text: "主偏角の範囲 $(-\\pi,\\pi]$ では、第III象限の向きを負の角で表します。", math: "\\operatorname{Arg}(z)=-\\pi+\\frac{\\pi}{6}=-\\frac{5\\pi}{6}" },
            { text: "二つの座標から絶対値を求めます。", math: "|z|=\\sqrt{3+1}=2" },
            { text: "ほかの偏角は $2\\pi$ の整数倍を足して求めます。", math: "\\arg(z)=-\\frac{5\\pi}{6}+2k\\pi,\\quad k\\in\\mathbb{Z}" },
          ],
          answerMath: "|z|=2,\\quad\\operatorname{Arg}(z)=-\\frac{5\\pi}{6}",
          conclusion: "第III象限の主偏角は負の角です。同じ向きは $7\\pi/6$ とも表せます。",
        },
      ],
    },
    {
      title: "演算における絶対値と偏角の性質",
      summary:
        "複素数を掛けると長さは掛け合わされ、角度は足されます。割ると長さは割り算、角度は引き算になります。共役は実軸に関する反射です。",
      examples: [
        {
          title: "積の絶対値と偏角",
          prompt: "積と、その絶対値および主偏角を求めましょう。",
          questionMath: "z_1=1+i,\\quad z_2=\\sqrt{3}+i",
          steps: [
            { text: "代数形式で掛け、$i^2=-1$ を使います。", math: "z_1z_2=(1+i)(\\sqrt{3}+i)=(\\sqrt{3}-1)+(\\sqrt{3}+1)i" },
            { text: "積の絶対値は絶対値どうしの積です。", math: "|z_1z_2|=|z_1||z_2|=\\sqrt{2}\\cdot2=2\\sqrt{2}" },
            { text: "二つの因数の偏角を足します。", math: "\\arg(z_1z_2)=\\frac{\\pi}{4}+\\frac{\\pi}{6}=\\frac{5\\pi}{12}" },
          ],
          answerMath: "|z_1z_2|=2\\sqrt{2},\\quad\\operatorname{Arg}(z_1z_2)=\\frac{5\\pi}{12}",
          conclusion: "積の長さは長さの積、向きは二つの角度の和になります。",
        },
        {
          title: "商の角度",
          prompt: "商と、その絶対値および偏角を求めましょう。",
          questionMath: "\\frac{1+i}{1-i}",
          steps: [
            { text: "分母の共役を分子と分母に掛けて整理します。", math: "\\frac{1+i}{1-i}\\cdot\\frac{1+i}{1+i}=\\frac{(1+i)^2}{2}=i" },
            { text: "商の絶対値は分子の絶対値を分母の絶対値で割った値です。", math: "\\left|\\frac{1+i}{1-i}\\right|=\\frac{\\sqrt{2}}{\\sqrt{2}}=1" },
            { text: "分子の偏角から分母の偏角を引きます。", math: "\\arg\\left(\\frac{1+i}{1-i}\\right)=\\frac{\\pi}{4}-\\left(-\\frac{\\pi}{4}\\right)=\\frac{\\pi}{2}" },
          ],
          answerMath: "\\frac{1+i}{1-i}=i,\\quad |i|=1,\\quad\\operatorname{Arg}(i)=\\frac{\\pi}{2}",
          conclusion: "商は正の虚軸上にある、長さ1の点です。",
        },
        {
          title: "共役による向きの反射",
          prompt: "この数と共役の絶対値および主偏角を求めましょう。",
          questionMath: "z=1+\\sqrt{3}i",
          steps: [
            { text: "元の数の絶対値は2、偏角は $\\pi/3$ です。", math: "|z|=2,\\quad\\operatorname{Arg}(z)=\\frac{\\pi}{3}" },
            { text: "共役は実部を保ち、虚部の符号を反転します。", math: "\\overline{z}=1-\\sqrt{3}i" },
            { text: "絶対値はそのままで、角度の符号が変わります。", math: "|\\overline{z}|=2,\\quad\\operatorname{Arg}(\\overline{z})=-\\frac{\\pi}{3}" },
          ],
          answerMath: "|\\overline{z}|=|z|,\\quad\\arg(\\overline{z})\\equiv-\\arg(z)\\pmod{2\\pi}",
          conclusion: "アルガン図では共役の点は実軸に関して反射した位置です。",
        },
      ],
    },
  ],
};

const zhCN: LessonCopy = {
  title: "复数的模与辐角：距离、角度及其性质",
  eyebrow: "复数 · 数学拓展 · 高中动画教材",
  intro:
    "每个复数都有两条有趣的信息：它离原点有多远，以及它指向哪个方向。这就是复数的模与辐角。让我们一起测距离、读角度，探索它们的性质！",
  back: "返回复数专题",
  summaryTitle: "要点总结",
  summary:
    "模是复数对应点到原点的距离，辐角是从正实轴到向量方向的角。模不会小于零；非零复数的辐角可以相差 $2\\pi$ 的整数倍。",
  modulusTitle: "把模看作距离",
  modulusText:
    "若 $z=a+bi$，对应点为 $(a,b)$。根据勾股定理可以求出它到原点的距离。只有复数零的模才为零。",
  argumentTitle: "用辐角表示方向",
  argumentText:
    "辐角表示从正实轴转到向量 $z$ 的角度。主辐角取在 $(-\\pi,\\pi]$ 内；加上或减去 $2\\pi$，方向仍然相同。",
  propertiesTitle: "运算中的实用性质",
  propertiesText:
    "乘积的模等于各因数模的乘积。乘积的辐角相加，商的辐角相减（要留意 $2\\pi$ 的整数倍）。共轭保持模不变，并反转角度的符号。",
  formulaLabel: "核心公式",
  examplesTitle: "例题与解析",
  questionLabel: "题目",
  solutionLabel: "逐步解析",
  answerLabel: "答案",
  easyLabel: "简单",
  mediumLabel: "中等",
  hardLabel: "困难",
  visualTitle: "模与辐角指南针",
  visualIntro:
    "拖动实部和虚部系数，向量就会随之移动：长度表示模，方向表示辐角。还可以切换角度或弧度来读数！",
  chartAria: "显示向量、长度和辐角的交互式复平面图。",
  realAxis: "实轴",
  imaginaryAxis: "虚轴",
  realComponent: "实部",
  imaginaryComponent: "虚部系数",
  degrees: "角度",
  radians: "弧度",
  modulusOutput: "模",
  argumentOutput: "主辐角",
  originWarning: "在原点，模为零，辐角没有定义。",
  reset: "重置",
  tipTitle: "计算小窍门",
  tip:
    "不要只用 $\\arctan(b/a)$ 判断角度，还要检查象限。函数 $\\operatorname{atan2}(b,a)$ 会同时考虑两个分量的符号。$z=0$ 的辐角没有定义。",
  outroTitle: "距离和方向都看清啦！",
  outro:
    "调整指南针中的分量，观察长度和角度如何变化。复数相乘时模相乘、辐角相加——这是学习极形式的好基础！",
  sections: [
    {
      title: "模：到原点的距离",
      summary:
        "复数 $z=a+bi$ 对应点 $(a,b)$。它的模是从 $(0,0)$ 到该点的向量长度，可以用勾股定理求出。",
      examples: [
        {
          title: "计算基础的模",
          prompt: "求这个复数对应点到原点的距离。",
          questionMath: "z=3+4i",
          steps: [
            { text: "读出实部和虚部系数。", math: "a=3,\\quad b=4" },
            { text: "使用平面上的距离公式。", math: "|z|=\\sqrt{a^2+b^2}" },
            { text: "代入并计算。", math: "|z|=\\sqrt{3^2+4^2}=\\sqrt{25}=5" },
          ],
          answerMath: "|3+4i|=5",
          conclusion: "这个点距离原点5个单位。",
        },
        {
          title: "分量为负数时的模",
          prompt: "求这个数对应点的模和象限。",
          questionMath: "z=-5-12i",
          steps: [
            { text: "两个分量都为负，因此点位于第三象限。", math: "a=-5,\\quad b=-12" },
            { text: "把两个分量代入模的公式。", math: "|z|=\\sqrt{(-5)^2+(-12)^2}" },
            { text: "平方、相加，再取正平方根。", math: "|z|=\\sqrt{25+144}=13" },
          ],
          answerMath: "|-5-12i|=13",
          conclusion: "即使两个坐标都为负，距离仍然不会小于零。",
        },
        {
          title: "求未知分量",
          prompt: "这个数的虚部系数为正。根据模求出 $b$。",
          questionMath: "z=6+bi,\\quad |z|=10",
          steps: [
            { text: "使用模与两个分量之间的关系。", math: "10^2=6^2+b^2" },
            { text: "整理方程。", math: "100=36+b^2\\quad\\Rightarrow\\quad b^2=64" },
            { text: "开平方，并根据 $b$ 为正选择符号。", math: "b=8" },
          ],
          answerMath: "b=8",
          conclusion: "这个数是 $6+8i$；对应点在第一象限，距离原点10个单位。",
        },
      ],
    },
    {
      title: "辐角：表示方向的角",
      summary:
        "辐角是从正实轴转向复数向量的有向角。所在象限决定角的符号和大小。非零复数的辐角相差 $2k\\pi$。",
      examples: [
        {
          title: "第一象限的特殊角",
          prompt: "求模，并用弧度和角度表示主辐角。",
          questionMath: "z=1+\\sqrt{3}i",
          steps: [
            { text: "点 $(1,\\sqrt{3})$ 位于第一象限，因此角度为正。", math: "\\theta=\\arctan\\left(\\frac{\\sqrt{3}}{1}\\right)" },
            { text: "识别特殊角的比值。", math: "\\theta=\\frac{\\pi}{3}=60^\\circ" },
            { text: "求模，补全极坐标信息。", math: "|z|=\\sqrt{1^2+(\\sqrt{3})^2}=2" },
          ],
          answerMath: "|z|=2,\\quad\\operatorname{Arg}(z)=\\frac{\\pi}{3}=60^\\circ",
          conclusion: "向量长度为2，与正实轴的夹角为$60^\\circ$。",
        },
        {
          title: "求第二象限的角",
          prompt: "求这个复数的主辐角。",
          questionMath: "z=-1+i",
          steps: [
            { text: "点 $(-1,1)$ 位于第二象限。", math: "a<0,\\quad b>0" },
            { text: "它的参考角正切的绝对值为1。", math: "\\alpha=\\frac{\\pi}{4}" },
            { text: "第二象限的角等于 $\\pi$ 减去参考角。", math: "\\operatorname{Arg}(z)=\\pi-\\frac{\\pi}{4}=\\frac{3\\pi}{4}" },
          ],
          answerMath: "\\operatorname{Arg}(-1+i)=\\frac{3\\pi}{4}=135^\\circ",
          conclusion: "检查象限可以避免选到方向相反的 $-\\pi/4$。",
        },
        {
          title: "负的主辐角",
          prompt: "求这个数的模、主辐角和所有辐角。",
          questionMath: "z=-\\sqrt{3}-i",
          steps: [
            { text: "点位于第三象限，参考角为 $\\pi/6$。", math: "\\alpha=\\arctan\\left(\\frac{1}{\\sqrt{3}}\\right)=\\frac{\\pi}{6}" },
            { text: "在主辐角范围 $(-\\pi,\\pi]$ 中，第三象限的方向写成负角。", math: "\\operatorname{Arg}(z)=-\\pi+\\frac{\\pi}{6}=-\\frac{5\\pi}{6}" },
            { text: "根据两个坐标求模。", math: "|z|=\\sqrt{3+1}=2" },
            { text: "加上 $2\\pi$ 的整数倍得到其他辐角。", math: "\\arg(z)=-\\frac{5\\pi}{6}+2k\\pi,\\quad k\\in\\mathbb{Z}" },
          ],
          answerMath: "|z|=2,\\quad\\operatorname{Arg}(z)=-\\frac{5\\pi}{6}",
          conclusion: "第三象限的主辐角为负角；同一方向也可以写成 $7\\pi/6$。",
        },
      ],
    },
    {
      title: "运算中的模与辐角性质",
      summary:
        "复数相乘时，长度相乘、角度相加；相除时，长度相除、角度相减。共轭对应关于实轴的对称。",
      examples: [
        {
          title: "乘积的模与辐角",
          prompt: "求乘积、它的模和主辐角。",
          questionMath: "z_1=1+i,\\quad z_2=\\sqrt{3}+i",
          steps: [
            { text: "按代数形式相乘，并使用 $i^2=-1$。", math: "z_1z_2=(1+i)(\\sqrt{3}+i)=(\\sqrt{3}-1)+(\\sqrt{3}+1)i" },
            { text: "乘积的模等于各因数模的乘积。", math: "|z_1z_2|=|z_1||z_2|=\\sqrt{2}\\cdot2=2\\sqrt{2}" },
            { text: "把两个因数的辐角相加。", math: "\\arg(z_1z_2)=\\frac{\\pi}{4}+\\frac{\\pi}{6}=\\frac{5\\pi}{12}" },
          ],
          answerMath: "|z_1z_2|=2\\sqrt{2},\\quad\\operatorname{Arg}(z_1z_2)=\\frac{5\\pi}{12}",
          conclusion: "乘积的长度是两个长度的乘积，方向是两个角度之和。",
        },
        {
          title: "商的角度",
          prompt: "求商以及它的模和辐角。",
          questionMath: "\\frac{1+i}{1-i}",
          steps: [
            { text: "分子和分母同乘分母的共轭并化简。", math: "\\frac{1+i}{1-i}\\cdot\\frac{1+i}{1+i}=\\frac{(1+i)^2}{2}=i" },
            { text: "商的模等于分子模除以分母模。", math: "\\left|\\frac{1+i}{1-i}\\right|=\\frac{\\sqrt{2}}{\\sqrt{2}}=1" },
            { text: "用分子辐角减去分母辐角。", math: "\\arg\\left(\\frac{1+i}{1-i}\\right)=\\frac{\\pi}{4}-\\left(-\\frac{\\pi}{4}\\right)=\\frac{\\pi}{2}" },
          ],
          answerMath: "\\frac{1+i}{1-i}=i,\\quad |i|=1,\\quad\\operatorname{Arg}(i)=\\frac{\\pi}{2}",
          conclusion: "商对应正虚轴上距离原点1个单位的点。",
        },
        {
          title: "共轭会反转方向",
          prompt: "求这个数及其共轭的模和主辐角。",
          questionMath: "z=1+\\sqrt{3}i",
          steps: [
            { text: "原数的模为2，辐角为 $\\pi/3$。", math: "|z|=2,\\quad\\operatorname{Arg}(z)=\\frac{\\pi}{3}" },
            { text: "共轭保留实部，并改变虚部的符号。", math: "\\overline{z}=1-\\sqrt{3}i" },
            { text: "模不变，角度符号相反。", math: "|\\overline{z}|=2,\\quad\\operatorname{Arg}(\\overline{z})=-\\frac{\\pi}{3}" },
          ],
          answerMath: "|\\overline{z}|=|z|,\\quad\\arg(\\overline{z})\\equiv-\\arg(z)\\pmod{2\\pi}",
          conclusion: "在阿尔冈图上，共轭点是关于实轴的对称点。",
        },
      ],
    },
  ],
};

const ru: LessonCopy = {
  title: "Модуль и аргумент: расстояние, угол и их свойства",
  eyebrow: "КОМПЛЕКСНЫЕ ЧИСЛА · УГЛУБЛЁННАЯ МАТЕМАТИКА · АНИМИРОВАННЫЙ УЧЕБНИК",
  intro:
    "У каждого комплексного числа есть две полезные характеристики: как далеко его точка от начала координат и куда она направлена. Это модуль и аргумент. Давайте измерим расстояние, определим угол и изучим свойства!",
  back: "Назад к комплексным числам",
  summaryTitle: "Ключевые идеи",
  summary:
    "Модуль — это расстояние от точки комплексного числа до начала координат, а аргумент — угол направления от положительной действительной оси. Модуль неотрицателен; аргументы ненулевого числа могут отличаться на целое число $2\\pi$.",
  modulusTitle: "Модуль как расстояние",
  modulusText:
    "Числу $z=a+bi$ соответствует точка $(a,b)$. Расстояние от неё до начала координат находим по теореме Пифагора. Модуль равен нулю только у нулевого комплексного числа.",
  argumentTitle: "Аргумент как направление",
  argumentText:
    "Аргумент показывает поворот от положительной действительной оси к вектору $z$. Главный аргумент выбирается из $(-\\pi,\\pi]$; прибавление или вычитание $2\\pi$ сохраняет направление.",
  propertiesTitle: "Полезные свойства операций",
  propertiesText:
    "Модуль произведения равен произведению модулей. Аргументы при умножении складываются, а при делении вычитаются (с учётом целых кратных $2\\pi$). Сопряжение сохраняет модуль и меняет знак угла.",
  formulaLabel: "Основные формулы",
  examplesTitle: "Примеры с решениями",
  questionLabel: "Задача",
  solutionLabel: "Решение по шагам",
  answerLabel: "Ответ",
  easyLabel: "Лёгкий",
  mediumLabel: "Средний",
  hardLabel: "Сложный",
  visualTitle: "Компас модуля и аргумента",
  visualIntro:
    "Изменяйте действительную и мнимую компоненты. Вектор будет двигаться: его длина показывает модуль, а направление — аргумент. Выберите градусы или радианы, чтобы прочитать угол!",
  chartAria: "Интерактивная диаграмма комплексной плоскости с вектором, его длиной и аргументом.",
  realAxis: "Действительная ось",
  imaginaryAxis: "Мнимая ось",
  realComponent: "Действительная часть",
  imaginaryComponent: "Коэффициент мнимой части",
  degrees: "Градусы",
  radians: "Радианы",
  modulusOutput: "Модуль",
  argumentOutput: "Главный аргумент",
  originWarning: "В начале координат модуль равен нулю, а аргумент не определён.",
  reset: "Сбросить",
  tipTitle: "Полезный совет",
  tip:
    "Не выбирайте угол только по $\\arctan(b/a)$ — обязательно проверьте четверть. Функция $\\operatorname{atan2}(b,a)$ учитывает знаки обеих компонент. У числа $z=0$ аргумент не определён.",
  outroTitle: "Расстояние и направление теперь понятны!",
  outro:
    "Меняйте компоненты компаса и наблюдайте за длиной и углом. При умножении комплексных чисел модули перемножаются, а аргументы складываются — это подготовка к полярной форме!",
  sections: [
    {
      title: "Модуль: расстояние до начала координат",
      summary:
        "Комплексному числу $z=a+bi$ соответствует точка $(a,b)$. Модуль — длина вектора от $(0,0)$ до этой точки, которую можно найти по теореме Пифагора.",
      examples: [
        {
          title: "Нахождение простого модуля",
          prompt: "Найдите расстояние от начала координат до точки этого комплексного числа.",
          questionMath: "z=3+4i",
          steps: [
            { text: "Определите действительную часть и коэффициент мнимой части.", math: "a=3,\\quad b=4" },
            { text: "Используйте формулу расстояния на плоскости.", math: "|z|=\\sqrt{a^2+b^2}" },
            { text: "Подставьте значения и вычислите.", math: "|z|=\\sqrt{3^2+4^2}=\\sqrt{25}=5" },
          ],
          answerMath: "|3+4i|=5",
          conclusion: "Точка находится на расстоянии 5 единиц от начала координат.",
        },
        {
          title: "Модуль с отрицательными компонентами",
          prompt: "Найдите модуль и четверть точки, соответствующей этому числу.",
          questionMath: "z=-5-12i",
          steps: [
            { text: "Обе компоненты отрицательны, поэтому точка лежит в III четверти.", math: "a=-5,\\quad b=-12" },
            { text: "Подставьте компоненты в формулу модуля.", math: "|z|=\\sqrt{(-5)^2+(-12)^2}" },
            { text: "Возведите в квадрат, сложите и извлеките положительный корень.", math: "|z|=\\sqrt{25+144}=13" },
          ],
          answerMath: "|-5-12i|=13",
          conclusion: "Расстояние всегда неотрицательно, даже если обе координаты отрицательны.",
        },
        {
          title: "Нахождение неизвестной компоненты",
          prompt: "Коэффициент мнимой части этого числа положителен. Найдите $b$ по известному модулю.",
          questionMath: "z=6+bi,\\quad |z|=10",
          steps: [
            { text: "Используйте связь модуля с двумя компонентами.", math: "10^2=6^2+b^2" },
            { text: "Упростите уравнение.", math: "100=36+b^2\\quad\\Rightarrow\\quad b^2=64" },
            { text: "Извлеките корень и выберите знак с учётом $b>0$.", math: "b=8" },
          ],
          answerMath: "b=8",
          conclusion: "Число равно $6+8i$; его точка лежит в I четверти на расстоянии 10 единиц от начала координат.",
        },
      ],
    },
    {
      title: "Аргумент: угол, задающий направление",
      summary:
        "Аргумент — ориентированный угол от положительной действительной оси к вектору комплексного числа. Четверть определяет знак и величину угла. Аргументы ненулевого числа отличаются на $2k\\pi$.",
      examples: [
        {
          title: "Особый угол в I четверти",
          prompt: "Найдите модуль и главный аргумент в радианах и градусах.",
          questionMath: "z=1+\\sqrt{3}i",
          steps: [
            { text: "Точка $(1,\\sqrt{3})$ лежит в I четверти, поэтому угол положительный.", math: "\\theta=\\arctan\\left(\\frac{\\sqrt{3}}{1}\\right)" },
            { text: "Узнайте значение тангенса особого угла.", math: "\\theta=\\frac{\\pi}{3}=60^\\circ" },
            { text: "Найдите модуль, чтобы дополнить полярные характеристики.", math: "|z|=\\sqrt{1^2+(\\sqrt{3})^2}=2" },
          ],
          answerMath: "|z|=2,\\quad\\operatorname{Arg}(z)=\\frac{\\pi}{3}=60^\\circ",
          conclusion: "Длина вектора равна 2, а его направление образует угол $60^\\circ$ с положительной действительной осью.",
        },
        {
          title: "Угол во II четверти",
          prompt: "Найдите главный аргумент этого комплексного числа.",
          questionMath: "z=-1+i",
          steps: [
            { text: "Точка $(-1,1)$ лежит во II четверти.", math: "a<0,\\quad b>0" },
            { text: "Тангенс опорного угла по модулю равен 1.", math: "\\alpha=\\frac{\\pi}{4}" },
            { text: "Угол II четверти равен $\\pi$ минус опорный угол.", math: "\\operatorname{Arg}(z)=\\pi-\\frac{\\pi}{4}=\\frac{3\\pi}{4}" },
          ],
          answerMath: "\\operatorname{Arg}(-1+i)=\\frac{3\\pi}{4}=135^\\circ",
          conclusion: "Проверка четверти помогает не выбрать $-\\pi/4$, указывающий в другую сторону.",
        },
        {
          title: "Отрицательный главный аргумент",
          prompt: "Найдите модуль, главный аргумент и все аргументы этого числа.",
          questionMath: "z=-\\sqrt{3}-i",
          steps: [
            { text: "Точка лежит в III четверти, опорный угол равен $\\pi/6$.", math: "\\alpha=\\arctan\\left(\\frac{1}{\\sqrt{3}}\\right)=\\frac{\\pi}{6}" },
            { text: "В главном интервале $(-\\pi,\\pi]$ направление III четверти записывается отрицательным углом.", math: "\\operatorname{Arg}(z)=-\\pi+\\frac{\\pi}{6}=-\\frac{5\\pi}{6}" },
            { text: "Вычислите модуль по двум координатам.", math: "|z|=\\sqrt{3+1}=2" },
            { text: "Чтобы получить остальные аргументы, прибавьте целые кратные $2\\pi$.", math: "\\arg(z)=-\\frac{5\\pi}{6}+2k\\pi,\\quad k\\in\\mathbb{Z}" },
          ],
          answerMath: "|z|=2,\\quad\\operatorname{Arg}(z)=-\\frac{5\\pi}{6}",
          conclusion: "Главный аргумент в III четверти отрицателен; то же направление можно записать как $7\\pi/6$.",
        },
      ],
    },
    {
      title: "Свойства модуля и аргумента при операциях",
      summary:
        "При умножении комплексных чисел длины перемножаются, а углы складываются. При делении длины делятся, а углы вычитаются. Сопряжение отражает точку относительно действительной оси.",
      examples: [
        {
          title: "Модуль и аргумент произведения",
          prompt: "Найдите произведение, его модуль и главный аргумент.",
          questionMath: "z_1=1+i,\\quad z_2=\\sqrt{3}+i",
          steps: [
            { text: "Перемножьте числа в алгебраической форме, используя $i^2=-1$.", math: "z_1z_2=(1+i)(\\sqrt{3}+i)=(\\sqrt{3}-1)+(\\sqrt{3}+1)i" },
            { text: "Модуль произведения равен произведению модулей.", math: "|z_1z_2|=|z_1||z_2|=\\sqrt{2}\\cdot2=2\\sqrt{2}" },
            { text: "Сложите аргументы множителей.", math: "\\arg(z_1z_2)=\\frac{\\pi}{4}+\\frac{\\pi}{6}=\\frac{5\\pi}{12}" },
          ],
          answerMath: "|z_1z_2|=2\\sqrt{2},\\quad\\operatorname{Arg}(z_1z_2)=\\frac{5\\pi}{12}",
          conclusion: "Длина произведения равна произведению длин, а направление — сумме углов.",
        },
        {
          title: "Угол частного",
          prompt: "Найдите частное, его модуль и аргумент.",
          questionMath: "\\frac{1+i}{1-i}",
          steps: [
            { text: "Умножьте числитель и знаменатель на сопряжённое к знаменателю число.", math: "\\frac{1+i}{1-i}\\cdot\\frac{1+i}{1+i}=\\frac{(1+i)^2}{2}=i" },
            { text: "Модуль частного равен модулю числителя, делённому на модуль знаменателя.", math: "\\left|\\frac{1+i}{1-i}\\right|=\\frac{\\sqrt{2}}{\\sqrt{2}}=1" },
            { text: "Вычтите аргумент знаменателя из аргумента числителя.", math: "\\arg\\left(\\frac{1+i}{1-i}\\right)=\\frac{\\pi}{4}-\\left(-\\frac{\\pi}{4}\\right)=\\frac{\\pi}{2}" },
          ],
          answerMath: "\\frac{1+i}{1-i}=i,\\quad |i|=1,\\quad\\operatorname{Arg}(i)=\\frac{\\pi}{2}",
          conclusion: "Частное соответствует точке на положительной мнимой оси на расстоянии 1 от начала координат.",
        },
        {
          title: "Сопряжение отражает направление",
          prompt: "Найдите модуль и главный аргумент числа и его сопряжённого.",
          questionMath: "z=1+\\sqrt{3}i",
          steps: [
            { text: "Исходное число имеет модуль 2 и аргумент $\\pi/3$.", math: "|z|=2,\\quad\\operatorname{Arg}(z)=\\frac{\\pi}{3}" },
            { text: "Сопряжение сохраняет действительную часть и меняет знак мнимой.", math: "\\overline{z}=1-\\sqrt{3}i" },
            { text: "Модуль сохраняется, а знак угла меняется.", math: "|\\overline{z}|=2,\\quad\\operatorname{Arg}(\\overline{z})=-\\frac{\\pi}{3}" },
          ],
          answerMath: "|\\overline{z}|=|z|,\\quad\\arg(\\overline{z})\\equiv-\\arg(z)\\pmod{2\\pi}",
          conclusion: "На диаграмме Аргана сопряжённая точка является отражением относительно действительной оси.",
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

type ComplexPoint = { real: number; imaginary: number };
type AngleUnit = "degrees" | "radians";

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

const formatNumber = (value: number, language: Language) =>
  new Intl.NumberFormat(language, { maximumFractionDigits: 2 }).format(value);

const formulaNumber = (value: number, language: Language) => {
  const rounded = Number(value.toFixed(2));
  return localizeFormula(String(rounded), language);
};

const ArgandCompass = ({
  copy,
  language,
}: {
  copy: LessonCopy;
  language: Language;
}) => {
  const [point, setPoint] = useState<ComplexPoint>({ real: 3, imaginary: 4 });
  const [unit, setUnit] = useState<AngleUnit>("degrees");
  const modulus = Math.hypot(point.real, point.imaginary);
  const angle = modulus === 0 ? null : Math.atan2(point.imaginary, point.real);
  const extent = Math.max(5, Math.ceil(modulus));
  const scale = 128 / extent;
  const origin = { x: 180, y: 154 };
  const endpoint = {
    x: origin.x + point.real * scale,
    y: origin.y - point.imaginary * scale,
  };
  const arcRadius = 34;
  const arcEnd = angle === null
    ? origin
    : {
        x: origin.x + arcRadius * Math.cos(angle),
        y: origin.y - arcRadius * Math.sin(angle),
      };
  const arcPath = angle === null || Math.abs(angle) < 1e-6
    ? ""
    : `M ${origin.x + arcRadius} ${origin.y} A ${arcRadius} ${arcRadius} 0 ${Math.abs(angle) > Math.PI ? 1 : 0} ${angle < 0 ? 1 : 0} ${arcEnd.x} ${arcEnd.y}`;
  const angleValue = angle === null
    ? null
    : unit === "degrees"
      ? (angle * 180) / Math.PI
      : angle;
  const angleExpression = angleValue === null
    ? null
    : unit === "degrees"
      ? `\\operatorname{Arg}(z)=${formulaNumber(angleValue, language)}^\\circ`
      : `\\operatorname{Arg}(z)=${formulaNumber(angleValue, language)}\\,\\mathrm{rad}`;
  const ticks = Array.from({ length: extent * 2 + 1 }, (_, index) => index - extent);
  const updatePoint = (part: keyof ComplexPoint, value: number) =>
    setPoint((current) => ({ ...current, [part]: value }));

  return (
    <section className="overflow-hidden rounded-3xl border border-cyan-300/20 bg-gradient-to-br from-slate-900/95 via-indigo-950/80 to-slate-900/95 p-5 shadow-xl shadow-indigo-950/30 sm:p-6">
      <div className="mb-4 flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-cyan-200" aria-hidden="true" />
        <h2 className="font-display text-xl font-black text-white sm:text-2xl">{copy.visualTitle}</h2>
      </div>
      <p className="mb-5 text-sm leading-6 text-slate-300">{copy.visualIntro}</p>
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label={copy.argumentOutput}>
        {([
          { key: "degrees" as const, label: copy.degrees },
          { key: "radians" as const, label: copy.radians },
        ]).map(({ key, label }) => (
          <button
            key={key}
            type="button"
            onClick={() => setUnit(key)}
            aria-pressed={unit === key}
            className={`rounded-full border px-4 py-2 text-sm font-bold transition-colors ${
              unit === key
                ? "border-cyan-200 bg-cyan-300 text-slate-950"
                : "border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(250px,0.8fr)]">
        <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-2 sm:p-4">
          <svg
            viewBox="0 0 360 310"
            role="img"
            aria-label={copy.chartAria}
            className="h-auto w-full"
          >
            <defs>
              <marker id="modulus-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#22d3ee" />
              </marker>
              <radialGradient id="modulus-dot">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="100%" stopColor="#fb7185" />
              </radialGradient>
            </defs>
            <rect x="12" y="12" width="336" height="284" rx="18" fill="#0b1220" />
            {ticks.map((tick) => {
              const x = origin.x + tick * scale;
              const y = origin.y - tick * scale;
              return (
                <g key={tick}>
                  <line x1={x} y1="28" x2={x} y2="278" stroke="#334155" strokeWidth="1" />
                  <line x1="25" y1={y} x2="335" y2={y} stroke="#334155" strokeWidth="1" />
                  <text x={x} y={origin.y + 16} textAnchor="middle" fill="#94a3b8" fontSize="9">{tick}</text>
                  {tick !== 0 && <text x={origin.x - 8} y={y + 3} textAnchor="end" fill="#94a3b8" fontSize="9">{tick}</text>}
                </g>
              );
            })}
            <line x1="25" y1={origin.y} x2="335" y2={origin.y} stroke="#e2e8f0" strokeWidth="1.5" />
            <line x1={origin.x} y1="278" x2={origin.x} y2="28" stroke="#e2e8f0" strokeWidth="1.5" />
            <text x="329" y={origin.y - 9} textAnchor="end" fill="#e2e8f0" fontSize="10">{copy.realAxis}</text>
            <text x={origin.x + 8} y="25" fill="#e2e8f0" fontSize="10">{copy.imaginaryAxis}</text>
            {arcPath && <path d={arcPath} fill="none" stroke="#facc15" strokeWidth="3" strokeLinecap="round" />}
            <line
              x1={origin.x}
              y1={origin.y}
              x2={endpoint.x}
              y2={endpoint.y}
              stroke="#22d3ee"
              strokeWidth="4"
              markerEnd="url(#modulus-arrow)"
              style={{ transition: "x2 350ms ease, y2 350ms ease" }}
            />
            <circle cx={endpoint.x} cy={endpoint.y} r="9" fill="url(#modulus-dot)" stroke="#fff1f2" strokeWidth="2">
              <animate attributeName="r" values="7;10;7" dur="1.5s" repeatCount="indefinite" />
            </circle>
            {angle !== null && (
              <text
                x={origin.x + (angle < 0 ? -49 : 39)}
                y={origin.y - (angle < 0 ? -18 : 20)}
                fill="#fde68a"
                fontSize="14"
                fontWeight="700"
              >
                θ
              </text>
            )}
            <circle cx={origin.x} cy={origin.y} r="4" fill="#f8fafc" />
          </svg>
        </div>

        <div className="space-y-4">
          {([
            { key: "real" as const, label: copy.realComponent },
            { key: "imaginary" as const, label: copy.imaginaryComponent },
          ]).map(({ key, label }) => (
            <label key={key} className="block rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-slate-300">
              <span className="mb-2 flex justify-between gap-2">
                <span>{label}</span>
                <output className="font-bold text-white">{formatNumber(point[key], language)}</output>
              </span>
              <input
                type="range"
                min="-5"
                max="5"
                step="1"
                value={point[key]}
                onChange={(event) => updatePoint(key, Number(event.currentTarget.value))}
                aria-label={label}
                className="w-full accent-cyan-300"
              />
            </label>
          ))}
          <div className="rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-4">
            <p className="mb-2 text-xs font-black uppercase tracking-wider text-cyan-100">{copy.modulusOutput}</p>
            <BlockMath math={`|z|=${formulaNumber(modulus, language)}`} />
            <p className="mb-2 mt-4 text-xs font-black uppercase tracking-wider text-amber-100">{copy.argumentOutput}</p>
            {angleExpression
              ? <BlockMath math={angleExpression} />
              : <p className="text-sm leading-6 text-amber-50">{copy.originWarning}</p>}
          </div>
          <button
            type="button"
            onClick={() => {
              setPoint({ real: 3, imaginary: 4 });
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

const SmaKompleksModulusArgumenPage = () => {
  const { language } = useLanguage();
  const copy = pickLang(translations, language);
  const sectionFormulas = [
    "|z|=\\sqrt{a^2+b^2},\\quad |z|\\ge0",
    "\\operatorname{Arg}(z)=\\theta,\\quad\\arg(z)=\\theta+2k\\pi,\\quad k\\in\\mathbb{Z}",
    "|z_1z_2|=|z_1||z_2|,\\quad\\arg(z_1z_2)=\\arg(z_1)+\\arg(z_2)",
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
              { title: copy.modulusTitle, text: copy.modulusText, formula: "|z|=\\sqrt{a^2+b^2}" },
              { title: copy.argumentTitle, text: copy.argumentText, formula: "\\operatorname{Arg}(z)=\\theta,\\quad -\\pi<\\theta\\le\\pi" },
              { title: copy.propertiesTitle, text: copy.propertiesText, formula: "|z_1z_2|=|z_1||z_2|,\\quad\\arg(z_1z_2)=\\arg(z_1)+\\arg(z_2)" },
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

        <ArgandCompass copy={copy} language={language} />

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

export default SmaKompleksModulusArgumenPage;
