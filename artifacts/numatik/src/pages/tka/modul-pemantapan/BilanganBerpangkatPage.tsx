import TKAPemantapanLayout from "@/components/tka/TKAPemantapanLayout";
import type { MateriSection, LatihanSoal } from "@/components/tka/TKAPemantapanLayout";

const materiSections: MateriSection[] = [
  { heading: "A. Bilangan Berpangkat Bulat Positif", content: `$a^n = a \\times a \\times ... \\times a$ (n faktor), $a \\neq 0$, $n$ bilangan bulat positif.\n\nSifat-sifat:\n1. $a^m \\times a^n = a^{m+n}$\n2. $a^m \\div a^n = a^{m-n}$\n3. $(a^m)^n = a^{mn}$\n4. $(ab)^n = a^n b^n$\n5. $\\left(\\dfrac{a}{b}\\right)^n = \\dfrac{a^n}{b^n}$` },
  { heading: "B. Pangkat Nol dan Negatif", content: `$a^0 = 1$ (untuk $a \\neq 0$)\n$a^{-n} = \\dfrac{1}{a^n}$ (untuk $a \\neq 0$)\n\nContoh:\n$5^0 = 1$\n$3^{-2} = \\dfrac{1}{9}$\n$2^{-3} = \\dfrac{1}{8}$` },
  { heading: "C. Pangkat Pecahan dan Akar", content: `$a^{\\frac{1}{n}} = \\sqrt[n]{a}$\n$a^{\\frac{m}{n}} = \\sqrt[n]{a^m} = (\\sqrt[n]{a})^m$\n\nAkar kuadrat:\n$\\sqrt{ab} = \\sqrt{a} \\cdot \\sqrt{b}$\n$\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}$\n$\\sqrt{a^2} = |a|$\n\nMerasionalkan penyebut dengan perkalian sekawan:\nJika penyebutnya satu akar, kalikan pembilang dan penyebut dengan akar tersebut:\n$\\frac{c}{\\sqrt{a}} \\times \\frac{\\sqrt{a}}{\\sqrt{a}} = \\frac{c\\sqrt{a}}{a}$\nJika penyebutnya terdiri dari dua suku akar, kalikan dengan bentuk sekawan (tanda di tengah dibalik):\nSekawan dari $\\sqrt{a}+\\sqrt{b}$ adalah $\\sqrt{a}-\\sqrt{b}$, dan sebaliknya.\n$\\frac{c}{\\sqrt{a}+\\sqrt{b}} \\times \\frac{\\sqrt{a}-\\sqrt{b}}{\\sqrt{a}-\\sqrt{b}} = \\frac{c(\\sqrt{a}-\\sqrt{b})}{(\\sqrt{a}+\\sqrt{b})(\\sqrt{a}-\\sqrt{b})}$\nGunakan selisih kuadrat $(x+y)(x-y)=x^2-y^2$ untuk menghilangkan akar di penyebut:\n$\\frac{c(\\sqrt{a}-\\sqrt{b})}{a-b}$\n\nContoh langkah demi langkah:\nRasionalkan $\\frac{3}{\\sqrt{7}+\\sqrt{2}}$.\n1. Bentuk sekawan penyebutnya adalah $\\sqrt{7}-\\sqrt{2}$.\n2. Kalikan pembilang dan penyebut dengan bentuk sekawan tersebut:\n$\\frac{3}{\\sqrt{7}+\\sqrt{2}} \\times \\frac{\\sqrt{7}-\\sqrt{2}}{\\sqrt{7}-\\sqrt{2}} = \\frac{3(\\sqrt{7}-\\sqrt{2})}{(\\sqrt{7}+\\sqrt{2})(\\sqrt{7}-\\sqrt{2})}$\n3. Gunakan selisih kuadrat pada penyebut, lalu sederhanakan:\n$\\frac{3(\\sqrt{7}-\\sqrt{2})}{7-2} = \\frac{3(\\sqrt{7}-\\sqrt{2})}{5}$` },
  { heading: "D. Notasi Ilmiah", content: `Notasi ilmiah (baku): $a \\times 10^n$ dengan $1 \\leq a < 10$ dan $n$ bilangan bulat.\n\nContoh:\n$12.500.000 = 1,25 \\times 10^7$\n$0,000035 = 3,5 \\times 10^{-5}$` },
];

const latihanDasar: LatihanSoal[] = [
  {
    no: 1,
    soal: "Nilai dari $(-4)^3 + (-4)^2 + (-4)^1 + (-4)^0$ adalah ...",
    options: ["A. 75", "B. 66", "C. -51", "D. -52"],
    jawaban: "C",
    pembahasan: "Hitung pangkat dari bilangan negatif secara bergantian tanda.\n1. $(-4)^3 = -64$\n2. $(-4)^2 = +16$\n3. $(-4)^1 = -4$\n4. $(-4)^0 = 1$\n5. Jumlahkan: $-64 + 16 + (-4) + 1 = -64 + 16 - 4 + 1 = -51$\nRumus: $(-a)^n = a^n$ jika $n$ genap; $(-a)^n = -a^n$ jika $n$ ganjil"
  },
  {
    no: 2,
    soal: "Hasil dari $(-1)^1 + (-1)^2 + (-1)^3 + ... + (-1)^{100}$ adalah...",
    options: ["A. 0", "B. -100", "C. 100", "D. 1"],
    jawaban: "A",
    pembahasan: "Deret bilangan berpangkat dengan basis -1: berpasangan saling menghapus.\n1. $(-1)^1 = -1$, $(-1)^2 = +1$ → pasangan: $-1 + 1 = 0$\n2. $(-1)^3 = -1$, $(-1)^4 = +1$ → pasangan: $-1 + 1 = 0$\n3. Pola ini berlanjut: setiap dua suku berpasangan menghasilkan 0\n4. Ada 100 suku = 50 pasangan, setiap pasangan = 0\n5. Total = $50 \\times 0 = 0$\nRumus: $(-1)^{2k-1} + (-1)^{2k} = -1 + 1 = 0$"
  },
  {
    no: 3,
    soal: "Hasil dari $3^{-3} + 2^{-2}$ adalah......",
    options: ["A. 31", "B. $\\frac{23}{108}$", "C. $-\\frac{31}{108}$", "D. $\\frac{31}{108}$"],
    jawaban: "D",
    pembahasan: "Pangkat negatif berarti kebalikan (resiprokal) dari pangkat positif.\n1. $3^{-3} = \\frac{1}{3^3} = \\frac{1}{27}$\n2. $2^{-2} = \\frac{1}{2^2} = \\frac{1}{4}$\n3. Samakan penyebut: KPK dari 27 dan 4 adalah 108\n4. $\\frac{1}{27} + \\frac{1}{4} = \\frac{4}{108} + \\frac{27}{108} = \\frac{31}{108}$\nRumus: $a^{-n} = \\frac{1}{a^n}$"
  },
  {
    no: 4,
    soal: "TKA Matematika 2026 — Hasil dari operasi bilangan berpangkat berikut adalah ... $\\dfrac{7^3\\times7^{-4}}{7^2}$",
    options: ["A. $7^{-9}$", "B. $7^{-6}$", "C. $7^{-3}$", "D. $7$"],
    jawaban: "C",
    pembahasan: "Gunakan sifat pangkat dengan basis sama. $7^3\\times7^{-4}=7^{3+(-4)}=7^{-1}$. Kemudian $7^{-1}\\div7^2=7^{-1-2}=7^{-3}$. Jadi jawaban C.\n\nTips: saat mengalikan pangkat dengan basis sama, jumlahkan eksponen; saat membagi, kurangkan eksponen."
  },
  {
    no: 5,
    soal: "Hasil dari ekspresi $\\frac{5^2 - (-3)}{(-2)^4}$ adalah ...",
    options: ["A. 45", "B. 43", "C. $\\frac{43}{4}$", "D. $\\frac{7}{4}$"],
    jawaban: "D",
    pembahasan: "Hitung pembilang dan penyebut secara terpisah: $5^2-(-3)=28$ dan $(-2)^4=16$. Jadi nilainya $\\frac{28}{16}=\\frac{7}{4}$, yaitu D."
  },
  {
    no: 6,
    soal: "$(x^3 \\cdot x^5)^4 \\cdot x^{-3} = ...$",
    options: ["A. $x^{10}$", "B. $x^{11}$", "C. $x^{15}$", "D. $x^{29}$"],
    jawaban: "D",
    pembahasan: "Gabungkan pangkat dengan basis sama: $(x^3\\cdot x^5)^4\\cdot x^{-3}=(x^8)^4\\cdot x^{-3}=x^{32-3}=x^{29}$. Jadi jawaban D."
  },
  {
    no: 7,
    soal: "$\\frac{\\left(\\frac{1}{2}\\right)^{-1} \\cdot \\left(\\frac{1}{3}\\right)^{-1} - (0,6)^0}{\\left(\\frac{3}{2}\\right)^{-1} \\cdot (0,1)^{-1}} = ...$",
    options: ["A. $-\\frac{3}{2}$", "B. $\\frac{3}{4}$", "C. $\\frac{2}{3}$", "D. $\\frac{3}{2}$"],
    jawaban: "B",
    pembahasan: "Pembilang bernilai $2\\cdot3-1=5$, sedangkan penyebut bernilai $\\frac{2}{3}\\cdot10=\\frac{20}{3}$. Maka hasilnya $5\\div\\frac{20}{3}=\\frac{3}{4}$, yaitu B."
  },
  {
    no: 8,
    soal: "Hasil dari $81^{\\frac{3}{4}}$ adalah ...",
    options: ["A. 16", "B. 8", "C. 27", "D. 81"],
    jawaban: "C",
    pembahasan: "Pangkat pecahan: $a^{\\frac{m}{n}} = \\left(\\sqrt[n]{a}\\right)^m$.\n1. Tulis ulang: $81^{\\frac{3}{4}} = \\left(81^{\\frac{1}{4}}\\right)^3$\nRumus: $a^{\\frac{m}{n}} = \\left(\\sqrt[n]{a}\\right)^m = \\sqrt[n]{a^m}$"
  },
  {
    no: 9,
    soal: "Hasil dari $243^{\\frac{3}{5}} : 3^{-1}$ adalah ...",
    options: ["A. 81", "B. 3", "C. 2", "D. 1"],
    jawaban: "A",
    pembahasan: "Karena $243=3^5$, maka $243^{3/5}=3^3=27$. Selain itu, $3^{-1}=\\frac{1}{3}$. Jadi $27\\div\\frac{1}{3}=81$, yaitu A."
  },
  {
    no: 10,
    soal: "Hasil dari $(64^{\\frac{1}{3}})^{-\\frac{3}{2}}$ adalah ...",
    options: ["A. 8", "B. $\\frac{1}{8}$", "C. $-\\frac{1}{8}$", "D. -8"],
    jawaban: "B",
    pembahasan: "Kalikan eksponen bertingkat, lalu sederhanakan.\n1. $(64^{\\frac{1}{3}})^{-\\frac{3}{2}} = 64^{\\frac{1}{3} \\times (-\\frac{3}{2})} = 64^{-\\frac{1}{2}}$\n2. $64^{-\\frac{1}{2}} = \\frac{1}{64^{\\frac{1}{2}}} = \\frac{1}{\\sqrt{64}} = \\frac{1}{8}$\nRumus: $(a^m)^n = a^{mn}$; $a^{-n} = \\frac{1}{a^n}$"
  },
  {
    no: 11,
    soal: "Nilai dari $\\left(\\frac{1}{32}\\right)^{-\\frac{3}{5}} \\times 9^{-\\frac{1}{2}} \\times \\left(\\frac{1}{3}\\right)^{-3}$ adalah ...",
    options: ["A. 72", "B. 3", "C. 2", "D. 1"],
    jawaban: "A",
    pembahasan: "Sederhanakan setiap faktor: $\\left(\\frac{1}{32}\\right)^{-3/5}=8$, $9^{-1/2}=\\frac{1}{3}$, dan $\\left(\\frac{1}{3}\\right)^{-3}=27$. Hasil kalinya $8\\cdot\\frac{1}{3}\\cdot27=72$, yaitu A."
  },
  {
    no: 12,
    gambar: DiagramSoal12,
    soal: "Bentuk sederhana dari $\\frac{27a^{-2}b^3}{3^{-2}a^2b^{-3}}$ adalah ...",
    options: ["A. $\\frac{9}{a^2b}$", "B. $\\frac{81}{a^2b^2}$", "C. $\\frac{243b^6}{a^4}$", "D. $\\frac{1}{81a^2b^{10}}$"],
    jawaban: "C",
    pembahasan: "Koefisiennya $\\frac{27}{3^{-2}}=243$, sedangkan variabelnya menjadi $a^{-4}b^6$. Jadi hasilnya $\\frac{243b^6}{a^4}$, yaitu C."
  },
  {
    no: 13,
    soal: "Bentuk sederhana dari $\\left(\\frac{24^{\\frac{5}{6}} a^{\\frac{7}{3}} b^{-5} c^{-\\frac{7}{6}}}{54^{\\frac{5}{6}} a^{\\frac{1}{3}} b^{-7} c^{\\frac{1}{6}}}\\right)^6$ adalah ....",
    options: ["A. $\\frac{9a^{6}b^{2}}{25c}$", "B. $\\frac{9a^{12}b^{4}}{25c^2}$", "C. $\\frac{9a^{12}c^{2}}{25b^4}$", "D. $\\frac{1024a^{12}b^{12}}{59049c^8}$"],
    jawaban: "D",
    pembahasan: "Sederhanakan isi pecahan lalu pangkatkan dengan 6:\n$\\frac{24^{5/6}}{54^{5/6}}=\\left(\\frac{4}{9}\\right)^{5/6}$, $a^{7/3-1/3}=a^2$, $b^{-5-(-7)}=b^2$, dan $c^{-7/6-1/6}=c^{-4/3}$.\nSetelah dipangkatkan 6, diperoleh $\\left(\\frac{4}{9}\\right)^5a^{12}b^{12}c^{-8}=\\frac{1024a^{12}b^{12}}{59049c^8}$, yaitu D."
  },
  {
    no: 14,
    soal: "$\\frac{36(x^2 \\cdot 2y)^2 \\cdot 12x^2 \\cdot (3y)^2}{3x^2 \\cdot 9xy \\cdot x^2y} = ...$",
    options: ["A. $2^8 \\cdot 3 \\cdot \\frac{x^5}{y^2}$", "B. $2^6 \\cdot 3^2 \\cdot xy^2$", "C. $2^8 \\cdot 3^3 \\cdot \\frac{y^5}{x^2}$", "D. $2^3 \\cdot 3^8 \\cdot \\frac{y^5}{x^2}$"],
    jawaban: "B",
    pembahasan: "Ekspansikan setiap faktor lalu sederhanakan koefisien dan variabel.\n1. $(x^2 \\cdot 2y)^2 = 4x^4y^2$ dan $(3y)^2 = 9y^2$.\n2. Koefisien pembilang: $36 \\cdot 4 \\cdot 12 \\cdot 9 = 15.552$. Penyebutnya $3x^2 \\cdot 9xy \\cdot x^2y = 27x^5y^2$.\n3. Hasil: $\\frac{15.552x^6y^4}{27x^5y^2} = 576xy^2 = 2^6 \\cdot 3^2 \\cdot xy^2$.\nJadi jawaban yang benar adalah B.\nRumus: $(ab)^n = a^n b^n$; $\\frac{a^m}{a^n} = a^{m-n}$"
  },
  {
    no: 15,
    soal: "Manakah bilangan berpangkat berikut yang paling besar?",
    options: ["A. $2^{5555}$", "B. $3^{4444}$", "C. $4^{3333}$", "D. $5^{2222}$"],
    jawaban: "B",
    pembahasan: "Ubah semua bilangan ke eksponen yang sama dengan mengambil pangkat ke-1111.\n1. Samakan pangkat ke $\\frac{1}{1111}$:\n2. $2^{5555} = (2^5)^{1111} = 32^{1111}$\n3. $3^{4444} = (3^4)^{1111} = 81^{1111}$\n4. $4^{3333} = (4^3)^{1111} = 64^{1111}$\n5. $5^{2222} = (5^2)^{1111} = 25^{1111}$\n6. Bandingkan basis: $81 > 64 > 32 > 25$\n7. Jadi $3^{4444}$ adalah yang terbesar\nRumus: Untuk membandingkan, ubah ke pangkat yang sama"
  },
  {
    no: 16,
    soal: "$\\frac{5^{4022} - 5^{4018}}{5^{4020} - 5^{4016}} = ...$",
    options: ["A. 3", "B. $\\frac{25}{4}$", "C. $\\frac{25}{2}$", "D. 25"],
    jawaban: "D",
    pembahasan: "Faktorkan pangkat terkecil dari pembilang dan penyebut.\n1. Faktorkan pembilang: $5^{4022} - 5^{4018} = 5^{4018}(5^4 - 1) = 5^{4018}(625 - 1) = 5^{4018} \\cdot 624$\n2. Faktorkan penyebut: $5^{4020} - 5^{4016} = 5^{4016}(5^4 - 1) = 5^{4016} \\cdot 624$\n3. Bagi: $\\frac{5^{4018} \\cdot 624}{5^{4016} \\cdot 624} = 5^{4018-4016} = 5^2 = 25$\nRumus: $a^m - a^n = a^n(a^{m-n} - 1)$ jika $m > n$"
  },
  {
    no: 17,
    soal: "Hasil dari $\\frac{3^{50} + 3^{48}}{3^{49} + 3^{47}}$ adalah ...",
    options: ["A. 3", "B. 9", "C. 27", "D. 81"],
    jawaban: "A",
    pembahasan: "Faktorkan pangkat terkecil dari pembilang dan penyebut.\n$3^{50}+3^{48}=3^{48}(3^2+1)$ dan $3^{49}+3^{47}=3^{47}(3^2+1)$.\nMaka perbandingannya adalah $\\frac{3^{48}(3^2+1)}{3^{47}(3^2+1)}=3$. Jadi jawaban yang benar adalah A."
  },
  {
    no: 18,
    soal: "Jika a dan b adalah bilangan bulat positif yang memenuhi $a^{2019} = 2 - b$, maka nilai $a + b$ adalah ...",
    options: ["A. 2", "B. 7", "C. 19", "D. 21"],
    jawaban: "A",
    pembahasan: "Karena $b$ bilangan bulat positif, $2-b\\leq 1$. Karena $a$ bilangan bulat positif, $a^{2019}\\geq1$. Agar $a^{2019}=2-b$, kedua ruas harus sama dengan 1, sehingga $a=1$ dan $b=1$. Jadi $a+b=2$, yaitu A."
  },
  {
    no: 19,
    soal: "Diketahui $3 + 3^2 + 3^3 + ... + 3^n = 120$. Nilai $3n$ yang memenuhi adalah ...",
    options: ["A. 3", "B. 6", "C. 12", "D. 15"],
    jawaban: "C",
    pembahasan: "Gunakan rumus deret geometri untuk mencari nilai $n$.\n1. Deret geometri: $3 + 3^2 + 3^3 + ... + 3^n = \\frac{3(3^n - 1)}{3 - 1} = \\frac{3(3^n-1)}{2} = 120$\n2. $3(3^n - 1) = 240$\n3. $3^n - 1 = 80$\n4. $3^n = 81 = 3^4$\n5. $n = 4$\n6. Nilai $3n = 3 \\times 4 = 12$\nRumus: Deret geometri: $S_n = \\frac{a(r^n - 1)}{r - 1}$ dengan $a = 3$, $r = 3$"
  },
  {
    no: 20,
    soal: "Jika nilai $(x+y)^2 = 324$ dan $(x-y)^2 = 16$, maka nilai dari $xy$ adalah ...",
    options: ["A. 33", "B. 55", "C. 77", "D. 99"],
    jawaban: "C",
    pembahasan: "Gunakan identitas aljabar: $(x+y)^2 - (x-y)^2 = 4xy$.\n1. $(x+y)^2 - (x-y)^2 = 4xy$\n2. $324 - 16 = 4xy$\n3. $308 = 4xy$\n4. $xy = \\frac{308}{4} = 77$\nRumus: $(x+y)^2 - (x-y)^2 = 4xy$"
  },
  {
    no: 21,
    soal: "Jika $n + \\frac{1}{n} = 3$ maka nilai $n^2 + \\frac{1}{n^2}$ adalah ...",
    options: ["A. 11", "B. 9", "C. 7", "D. 5"],
    jawaban: "C",
    pembahasan: "Kuadratkan persamaan yang diketahui untuk mendapatkan ekspresi yang dicari.\n1. Kuadratkan: $\\left(n + \\frac{1}{n}\\right)^2 = 3^2 = 9$\n2. $n^2 + 2 \\cdot n \\cdot \\frac{1}{n} + \\frac{1}{n^2} = 9$\n3. $n^2 + 2 + \\frac{1}{n^2} = 9$\n4. $n^2 + \\frac{1}{n^2} = 9 - 2 = 7$\nRumus: $\\left(a + \\frac{1}{a}\\right)^2 = a^2 + 2 + \\frac{1}{a^2}$"
  },
  {
    no: 22,
    soal: "Jika $3^{\\frac{x^2+1}{2}}=3^5$, maka nilai $x^2$ adalah ...",
    options: ["A. 4", "B. 5", "C. 6", "D. 9"],
    jawaban: "D",
    pembahasan: "Karena basis kedua ruas sama dan lebih besar dari 1, eksponennya sama: $\\frac{x^2+1}{2}=5$. Maka $x^2+1=10$, sehingga $x^2=9$. Jawaban D."
  },
  {
    no: 23,
    soal: "Jika $\\frac{9^5 \\cdot 3^3 \\cdot 27^4}{3 \\cdot 81^n} = 27$, maka nilai $n = ...$",
    options: ["A. 0", "B. 2", "C. 3", "D. $\\frac{21}{4}$"],
    jawaban: "D",
    pembahasan: "Ubah semua basis menjadi 3: $9^5=3^{10}$, $27^4=3^{12}$, $81^n=3^{4n}$, dan $27=3^3$.\nMaka $\\frac{3^{10}\\cdot3^3\\cdot3^{12}}{3\\cdot3^{4n}}=3^3$, sehingga $3^{24-4n}=3^3$. Jadi $24-4n=3$ dan $n=\\frac{21}{4}$.\nRumus: $a^m \\cdot a^n = a^{m+n}$; $\\frac{a^m}{a^n} = a^{m-n}$"
  },
  {
    no: 24,
    soal: "Nilai $x$ yang memenuhi persamaan $3^{x^2+3} \\cdot 5^{x^2+3} = 27$ adalah ...",
    options: ["A. -2", "B. 0", "C. 1", "D. Tidak ada solusi real"],
    jawaban: "D",
    pembahasan: "Gabungkan faktor dengan pangkat sama: $3^{x^2+3} \\cdot 5^{x^2+3}=15^{x^2+3}$. Karena $x^2\\geq0$, maka $x^2+3\\geq3$ dan $15^{x^2+3}\\geq15^3=3.375$. Nilai ini selalu lebih besar daripada 27, sehingga persamaan tidak memiliki solusi real."
  },
  {
    no: 25,
    soal: "Nilai $x$ negatif yang memenuhi $16 \\cdot 4^x \\cdot 2^{x^2} = 4^{x+x^2}$ adalah ...",
    options: ["A. $-\\frac{8}{3}$", "B. -2", "C. $-\\frac{4}{3}$", "D. $-\\frac{2}{3}$"],
    jawaban: "B",
    pembahasan: "Ubah semua ke basis 2, lalu samakan eksponen.\n1. $16 = 2^4$, $4^x = 2^{2x}$, $4^{x+x^2} = 2^{2(x+x^2)} = 2^{2x+2x^2}$\n2. Kiri: $2^4 \\cdot 2^{2x} \\cdot 2^{x^2} = 2^{4+2x+x^2}$\n3. Samakan: $4 + 2x + x^2 = 2x + 2x^2$\n4. $4 + x^2 = 2x^2$... tunggu: $4 = x^2$, $x = \\pm 2$\n5. Dari pilihan: B ($x = -2$) ✓\nRumus: $a^m = a^n \\Rightarrow m = n$; ubah semua ke basis yang sama"
  },
  {
    no: 26,
    soal: "If $x^{\\frac{1}{3}} + x^{-\\frac{1}{3}} = 90$ then $x + \\frac{1}{x} = ...$",
    options: ["A. $\\frac{4}{3}$", "B. $\\frac{10}{3}$", "C. $\\frac{28}{3}$", "D. 728.730"],
    jawaban: "D",
    pembahasan: "Misalkan $t=x^{1/3}+x^{-1/3}=90$. Dengan identitas $(u+v)^3=u^3+v^3+3uv(u+v)$ dan $uv=1$, diperoleh $t^3=x+\\frac{1}{x}+3t$.\nJadi $x+\\frac{1}{x}=t^3-3t=90^3-3(90)=729.000-270=728.730$, yaitu D."
  },
  {
    no: 27,
    soal: "Jika $2^{2^{x-1}}=16$, maka nilai $x$ adalah ...",
    options: ["A. 2", "B. 3", "C. 4", "D. 5"],
    jawaban: "B",
    pembahasan: "Tuliskan $16=2^4$. Maka $2^{2^{x-1}}=2^4$, sehingga $2^{x-1}=4=2^2$. Jadi $x-1=2$ dan $x=3$. Jawaban B."
  },
  {
    no: 28,
    soal: "Jika $5^{4^n}=625$, maka nilai $(n-3)(n+2)$ adalah ...",
    options: ["A. $-6$", "B. $-5$", "C. 6", "D. 32"],
    jawaban: "A",
    pembahasan: "Karena $625=5^4$, persamaan $5^{4^n}=625$ memberikan $4^n=4$, sehingga $n=1$. Maka $(n-3)(n+2)=(1-3)(1+2)=(-2)(3)=-6$. Jawaban A."
  },
  {
    no: 29,
    soal: "Jika $9^{4x} : 3^{2x} = 2.187$, maka nilai dari $x$ adalah ...",
    options: ["A. $\\frac{6}{7}$", "B. $\\frac{7}{6}$", "C. $-\\frac{6}{7}$", "D. $-\\frac{7}{6}$"],
    jawaban: "B",
    pembahasan: "Ubah semua ke basis 3, lalu samakan eksponen.\n1. $9^{4x} = (3^2)^{4x} = 3^{8x}$\n2. $3^{2x}$ tetap\n3. $2187 = 3^7$ (karena $3^7 = 2187$)\n4. $3^{8x} : 3^{2x} = 3^7$\n5. $3^{8x - 2x} = 3^7$\n6. $6x = 7$\n7. $x = \\frac{7}{6}$\nRumus: $a^m : a^n = a^{m-n}$; $3^7 = 2187$"
  },
  {
    no: 30,
    soal: "Nilai dari $\\frac{2018^2 - 2017^2}{2018+2017}$ adalah ...",
    options: ["A. 1", "B. 2", "C. 4", "D. 6"],
    jawaban: "A",
    pembahasan: "Gunakan selisih kuadrat: $2018^2-2017^2=(2018-2017)(2018+2017)$. Setelah dibagi $2018+2017$, tersisa $2018-2017=1$. Jawaban A."
  },
  {
    no: 31,
    soal: "Jika $n^2 + \\frac{1}{n^2} = 11$, maka nilai $\\left|n - \\frac{1}{n}\\right|$ adalah ...",
    options: ["A. 3", "B. $\\sqrt{11}$", "C. $\\sqrt{15}$", "D. 4"],
    jawaban: "A",
    pembahasan: "Gunakan identitas: $\\left(n - \\frac{1}{n}\\right)^2 = n^2 - 2 + \\frac{1}{n^2}$.\n1. $\\left(n - \\frac{1}{n}\\right)^2 = n^2 - 2 + \\frac{1}{n^2}$\n2. Substitusi: $= 11 - 2 = 9$\n3. Maka $\\left|n - \\frac{1}{n}\\right| = \\sqrt{9} = 3$.\nRumus: $\\left(a - \\frac{1}{a}\\right)^2 = a^2 - 2 + \\frac{1}{a^2}$"
  },
  {
    no: 32,
    soal: "Jika $x^4 + x^{-4} = 7$, maka nilai $x^8 + x^{-8} = ...$",
    options: ["A. 18", "B. 27", "C. 47", "D. 81"],
    jawaban: "C",
    pembahasan: "Kuadratkan ekspresi yang diketahui:\n$(x^4+x^{-4})^2=x^8+2+x^{-8}=7^2=49$.\nMaka $x^8+x^{-8}=49-2=47$, yaitu C."
  },
  {
    no: 33,
    soal: "Jika $\\frac{2^{\\frac{1}{2}}+2^{-\\frac{1}{2}}}{2^{\\frac{1}{2}}-2^{-\\frac{1}{2}}}=3^x$, maka nilai $x$ adalah ...",
    options: ["A. $\\frac{1}{3}$", "B. $\\frac{5}{12}$", "C. $\\frac{1}{2}$", "D. 1"],
    jawaban: "D",
    pembahasan: "Kalikan pembilang dan penyebut dengan $\\sqrt{2}$. Pembilang menjadi $2+1=3$, sedangkan penyebut menjadi $2-1=1$. Jadi ruas kiri bernilai 3, sehingga $3^x=3$ dan $x=1$. Jawaban D."
  },
];

function DiagramSoal12() {
  return (
  <svg viewBox="0 0 640 250" className="my-3 w-full rounded-xl border border-border bg-background p-3" role="img" aria-label="Diagram bentuk aljabar berpangkat untuk soal nomor 12">
    <rect x="18" y="20" width="604" height="210" rx="18" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeOpacity="0.18" />
    <text x="320" y="55" textAnchor="middle" fontSize="18" fontWeight="700" fill="currentColor">Sederhanakan bentuk berpangkat</text>
    <text x="320" y="130" textAnchor="middle" fontSize="27" fontWeight="700" fill="currentColor">27a⁻²b³ ÷ 3⁻²a²b⁻³</text>
    <path d="M180 165 C250 205 390 205 460 165" fill="none" stroke="#38bdf8" strokeWidth="3" strokeDasharray="8 7" />
    <text x="320" y="210" textAnchor="middle" fontSize="16" fill="#38bdf8">koefisien dan pangkat disederhanakan</text>
  </svg>
);
}

const BilanganBerpangkatPage = () => (
  <TKAPemantapanLayout
    title="BILANGAN BERPANGKAT DAN BENTUK AKAR"
    materiSections={materiSections}
    latihanDasar={latihanDasar.filter((soal) => !new Set([22, 25, 26]).has(soal.no))}
  />
);

export default BilanganBerpangkatPage;
