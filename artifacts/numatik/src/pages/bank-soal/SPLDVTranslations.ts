import type { Language } from "@/contexts/LanguageContext";

const id = {
  title: "SISTEM PERSAMAAN LINEAR DUA VARIABEL",
  topicLabel: "Sistem Persamaan Linear Dua Variabel",
  questionLabel: "Bank Soal Olimpiade SPLDV",
  ui: {
    questionNumber: (number: number) => `Soal ${number}`,
    imageAlt: (number: number) => `Gambar soal ${number}`,
    correct: "Benar",
    incorrect: "Salah",
    checkAnswers: "Periksa Jawaban",
    allCorrect: "Semua jawaban benar!",
    needsCorrection: "Masih ada jawaban yang perlu diperbaiki.",
    statement: "Pernyataan",
    trueLabel: "Benar",
    falseLabel: "Salah",
  },
  questions: [
    {
      soal: "OSN Matematika 2005 Tingkat Kota\nTiga ekor ayam (besar, sedang, dan kecil) ditimbang. Jika ayam besar dan kecil ditimbang, beratnya 2,6 kg. Jika ayam besar dan sedang ditimbang, beratnya 3 kg. Jika ayam sedang dan kecil ditimbang, beratnya 2 kg. Berat ketiga ayam seluruhnya adalah",
      options: ["A. 4 kg", "B. 4,2 kg", "C. 3,8 kg", "D. 4,6 kg"],
    },
    {
      soal: "OSN Matematika 2006 Tingkat Kota\nSeorang ayah berumur 39 tahun mempunyai dua anak bernama Budi dan Wati. Tahun depan, selisih umur ayah dan Budi dibanding selisih umur ayah dan Wati adalah 14:19. Jika umur ayah sekarang tiga kali umur Budi ditambah enam kali umur Wati, jumlah umur Budi dan Wati tiga tahun yang akan datang adalah",
      options: ["A. 17", "B. 18", "C. 19", "D. 20", "E. 21"],
    },
    {
      soal: "OSN Matematika 2006 Tingkat Kota\nAli, Ani, dan Budi pergi ke toko yang sama untuk membeli pensil dan buku. Ali membeli dua buku dan dua pensil, Ani membeli empat buku dan tiga pensil, sedangkan Budi membeli dua buku dan satu pensil. Jika Ali dan Ani berturut-turut membayar Rp2.500,00 dan Rp4.500,00, berapa yang harus dibayar Budi?",
      options: [
        "A. Rp1.000,00",
        "B. Rp1.500,00",
        "C. Rp2.000,00",
        "D. Rp2.500,00",
        "E. Rp3.000,00",
      ],
    },
    {
      soal: "OSN Matematika 2010 Tingkat Kota\nDiberikan dua bilangan bulat berbeda yang berjumlah 37. Jika bilangan yang lebih besar dibagi bilangan yang lebih kecil, hasilnya 3 dengan sisa 5. Selisih kedua bilangan tersebut adalah",
      options: ["A. 21", "B. 22", "C. 23", "D. 24", "E. 25"],
    },
    {
      soal: "OSN Matematika 2013 Tingkat Kota\nAni mempunyai Rp16.500,00. Uang itu akan dihabiskan untuk membeli 6 alat tulis. Ia membeli beberapa pensil seharga Rp2.000,00 per pensil, beberapa buku seharga Rp2.500,00 per buku, dan beberapa kotak pensil seharga Rp4.000,00 per kotak. Banyak buku yang dibeli Ani adalah",
      options: [],
    },
    {
      soal: "OSN Matematika 2015 Tingkat Kota\nAnton dan kakaknya berulang tahun pada tanggal 1 Januari. Pada tahun 2015, umur Anton dan kakaknya sama dengan jumlah angka-angka tahun kelahiran masing-masing. Jika orang tua mereka menikah 25 tahun sebelumnya, jumlah umur Anton dan kakaknya pada tahun 2015 yang mungkin adalah",
      options: ["A. 22", "B. 24", "C. 26", "D. 30"],
    },
    {
      soal: "OSN Matematika 2016 Tingkat Kota\nJika sistem persamaan\n$mx + 3y = 21$\n$4x - 3y = 0$\nmempunyai penyelesaian bulat untuk $x$ dan $y$, nilai $m + x + y$ yang mungkin adalah",
      options: ["A. 9", "B. 10", "C. 11", "D. 12"],
    },
    {
      soal: "OSN Matematika 2016 Tingkat Kota\nMisalkan $x$ dan $y$ merupakan bilangan asli berbeda yang memenuhi $4x + 7y = 2016$. Banyak pasangan $(x,y)$ yang mungkin adalah",
      options: [],
    },
    {
      soal: "OSN Matematika 2017 Tingkat Kota\nJika bilangan bulat positif $x$ dan $y$ merupakan solusi sistem persamaan\n$x + 2y = p + 6$\n$2x - y = 25 - 2p$\nmaka banyak nilai $p$ yang mungkin adalah",
      options: ["A. 2", "B. 3", "C. 4", "D. 5"],
    },
    {
      soal: "OSN Matematika 2018 Tingkat Kota\nSalah satu contoh situasi untuk sistem persamaan $2x + y = 10000$ dan $x + 3y = 20000$ adalah",
      options: [
        "A. Dua orang siswa membeli pulpen dan buku tulis seharga Rp10.000,00. Salah satu siswa juga membeli pensil dan tiga buku tulis seharga Rp20.000,00.",
        "B. Dua orang siswa membeli dua pulpen dan tiga buku tulis seharga Rp10.000,00, serta dua pulpen dan satu buku seharga Rp20.000,00.",
        "C. Seorang siswa membeli dua pulpen dan tiga buku tulis dengan uang Rp30.000,00.",
        "D. Seorang siswa membeli satu pulpen dan satu buku seharga Rp20.000,00, serta dua pulpen dan satu buku seharga Rp10.000,00.",
      ],
    },
    {
      soal: "OSN Matematika 2024 Tingkat Kota\nTiga bersaudara Ana, Bona, dan Cinta memperoleh uang saku bulanan dalam pecahan Rp5.000, Rp10.000, dan Rp20.000 sebagai berikut:\n- Ana mendapat $x$ lembar Rp5.000, $y$ lembar Rp10.000, dan $z$ lembar Rp20.000.\n- Bona mendapat $y$ lembar Rp5.000, $z$ lembar Rp10.000, dan $x$ lembar Rp20.000.\n- Cinta mendapat $z$ lembar Rp5.000, $x$ lembar Rp10.000, dan $y$ lembar Rp20.000.\nTotal uang saku ketiganya Rp700.000. Pernyataan yang dapat disimpulkan adalah",
      options: [
        "A. Ana mendapatkan tepat 20 lembar uang",
        "B. Bona mendapatkan uang saku terbesar",
        "C. Cinta mendapatkan uang saku terkecil",
        "D. Ana, Bona, dan Cinta masing-masing mendapatkan jumlah lembar Rp10.000 yang sama",
      ],
    },
    {
      soal: "OSN Matematika 2026 Tingkat Kota\nBanyak pasangan bilangan real $(a,b)$ yang membuat himpunan penyelesaian sistem persamaan\n            $x+y=\\sqrt{2xy+4x+4y-4}$\n$ax+by=1$\ntidak kosong dan semua $(x,y)$ merupakan pasangan bilangan bulat adalah",
      options: ["A. 4", "B. 6", "C. 8", "D. 10"],
    },
  ],
};

type T = typeof id;

const en: T = {
  title: "SYSTEMS OF LINEAR EQUATIONS IN TWO VARIABLES",
  topicLabel: "Systems of Linear Equations in Two Variables",
  questionLabel: "SPLDV Olympiad Question Bank",
  ui: {
    questionNumber: (number: number) => `Question ${number}`,
    imageAlt: (number: number) => `Question ${number} image`,
    correct: "Correct",
    incorrect: "Incorrect",
    checkAnswers: "Check Answers",
    allCorrect: "All answers are correct!",
    needsCorrection: "Some answers still need correction.",
    statement: "Statement",
    trueLabel: "True",
    falseLabel: "False",
  },
  questions: [
    {
      soal: "2005 National Math Olympiad, City Level\nThree chickens (large, medium, and small) are weighed. The large and small ones weigh 2.6 kg, the large and medium ones weigh 3 kg, and the medium and small ones weigh 2 kg. The total weight of all three is",
      options: ["A. 4 kg", "B. 4.2 kg", "C. 3.8 kg", "D. 4.6 kg"],
    },
    {
      soal: "2006 National Math Olympiad, City Level\nA father is 39 years old and has two children, Budi and Wati. Next year, the difference between the father's age and Budi's age compared with the difference between the father's age and Wati's age is 14:19. If the father's present age is three times Budi's age plus six times Wati's age, the sum of Budi's and Wati's ages three years from now is",
      options: ["A. 17", "B. 18", "C. 19", "D. 20", "E. 21"],
    },
    {
      soal: "2006 National Math Olympiad, City Level\nAli, Ani, and Budi go to the same store to buy pencils and books. Ali buys two books and two pencils, Ani buys four books and three pencils, and Budi buys two books and one pencil. If Ali and Ani pay $2.50 and $4.50 respectively, how much does Budi pay?",
      options: ["A. $1.00", "B. $1.50", "C. $2.00", "D. $2.50", "E. $3.00"],
    },
    {
      soal: "2010 National Math Olympiad, City Level\nTwo different integers sum to 37. If the larger integer is divided by the smaller one, the quotient is 3 and the remainder is 5. The difference between the integers is",
      options: ["A. 21", "B. 22", "C. 23", "D. 24", "E. 25"],
    },
    {
      soal: "2013 National Math Olympiad, City Level\nAni has $16.50. She spends all of it on 6 school supplies: some pencils costing $2.00 each, some notebooks costing $2.50 each, and some pencil boxes costing $4.00 each. The number of notebooks she buys is",
      options: [],
    },
    {
      soal: "2015 National Math Olympiad, City Level\nAnton and his sibling share a January 1 birthday. In 2015, each person's age equals the sum of the digits of their birth year. If their parents married 25 years earlier, the possible sum of their ages in 2015 is",
      options: ["A. 22", "B. 24", "C. 26", "D. 30"],
    },
    {
      soal: "2016 National Math Olympiad, City Level\nIf the system\n$mx + 3y = 21$\n$4x - 3y = 0$\nhas integer solutions $x$ and $y$, a possible value of $m+x+y$ is",
      options: ["A. 9", "B. 10", "C. 11", "D. 12"],
    },
    {
      soal: "2016 National Math Olympiad, City Level\nSuppose distinct natural numbers $x$ and $y$ satisfy $4x+7y=2016$. The number of possible pairs $(x,y)$ is",
      options: [],
    },
    {
      soal: "2017 National Math Olympiad, City Level\nIf positive integers $x$ and $y$ solve\n$x+2y=p+6$\n$2x-y=25-2p$\nthen the number of possible values of $p$ is",
      options: ["A. 2", "B. 3", "C. 4", "D. 5"],
    },
    {
      soal: "2018 National Math Olympiad, City Level\nOne situation represented by $2x+y=10000$ and $x+3y=20000$ is",
      options: [
        "A. Two students buy pens and notebooks for $10,000; one also buys pencils and three notebooks for $20,000.",
        "B. A student buys two pens and three notebooks for $10,000 and two pens with one notebook for $20,000.",
        "C. A student buys two pens and three notebooks with $30,000.",
        "D. A student buys one pen and one notebook for $20,000 and two pens with one notebook for $10,000.",
      ],
    },
    {
      soal: "2024 National Math Olympiad, City Level\nThree siblings, Ana, Bona, and Cinta, receive monthly allowances in $5, $10, and $20 bills as follows:\n- Ana gets $x$ five-dollar bills, $y$ ten-dollar bills, and $z$ twenty-dollar bills.\n- Bona gets $y$ five-dollar bills, $z$ ten-dollar bills, and $x$ twenty-dollar bills.\n- Cinta gets $z$ five-dollar bills, $x$ ten-dollar bills, and $y$ twenty-dollar bills.\nTheir combined allowance is $700. A conclusion that can be drawn is",
      options: [
        "A. Ana receives exactly 20 bills",
        "B. Bona receives the largest allowance",
        "C. Cinta receives the smallest allowance",
        "D. Ana, Bona, and Cinta receive the same number of ten-dollar bills",
      ],
    },
    {
      soal: "2026 National Math Olympiad, City Level\nHow many pairs of real numbers $(a,b)$ make the solution set of\n        $x+y=\\sqrt{2xy+4x+4y-4}$\n$ax+by=1$\nnonempty and ensure every $(x,y)$ is an integer pair?",
      options: ["A. 4", "B. 6", "C. 8", "D. 10"],
    },
  ],
};

const ja: T = {
  title: "二元一次連立方程式",
  topicLabel: "二元一次連立方程式",
  questionLabel: "二元一次連立方程式の問題バンク",
  ui: {
    questionNumber: (number: number) => `問題${number}`,
    imageAlt: (number: number) => `問題${number}の図`,
    correct: "正解",
    incorrect: "不正解",
    checkAnswers: "答えを確認",
    allCorrect: "すべて正解です！",
    needsCorrection: "修正が必要な答えがあります。",
    statement: "記述",
    trueLabel: "正しい",
    falseLabel: "誤り",
  },
  questions: [
    {
      soal: "2005年数学オリンピック・都市大会\n大・中・小の3羽の鶏をはかりました。大と小を合わせると2.6kg、大と中は3kg、中と小は2kgです。3羽の合計は",
      options: ["A. 4kg", "B. 4.2kg", "C. 3.8kg", "D. 4.6kg"],
    },
    {
      soal: "2006年数学オリンピック・都市大会\n父は39歳で、ブディとワティという2人の子どもがいます。来年の父とブディの年齢差と、父とワティの年齢差の比は14:19です。現在の父の年齢がブディの年齢の3倍とワティの年齢の6倍の和なら、3年後の2人の年齢の和は",
      options: ["A. 17", "B. 18", "C. 19", "D. 20", "E. 21"],
    },
    {
      soal: "2006年数学オリンピック・都市大会\nアリ、アニ、ブディは同じ店で鉛筆とノートを買います。アリはノート2冊と鉛筆2本、アニはノート4冊と鉛筆3本、ブディはノート2冊と鉛筆1本買います。アリとアニがそれぞれ2500円、4500円払ったとき、ブディの支払額は",
      options: [
        "A. 1000円",
        "B. 1500円",
        "C. 2000円",
        "D. 2500円",
        "E. 3000円",
      ],
    },
    {
      soal: "2010年数学オリンピック・都市大会\n和が37になる異なる2つの整数があります。大きい方を小さい方で割ると商は3、余りは5です。2つの整数の差は",
      options: ["A. 21", "B. 22", "C. 23", "D. 24", "E. 25"],
    },
    {
      soal: "2013年数学オリンピック・都市大会\nアニは165ドルあります。これを使って6つの学用品を買います。鉛筆を1本2ドル、ノートを1冊2.5ドル、筆箱を1個4ドルで買うとき、ノートの冊数は",
      options: [],
    },
    {
      soal: "2015年数学オリンピック・都市大会\nアントンと兄弟は1月1日が誕生日です。2015年に、2人の年齢はそれぞれの誕生年の各桁の和に等しいです。両親が25年前に結婚したとき、2015年の2人の年齢の和としてあり得るのは",
      options: ["A. 22", "B. 24", "C. 26", "D. 30"],
    },
    {
      soal: "2016年数学オリンピック・都市大会\n連立方程式\n$mx+3y=21$\n$4x-3y=0$\nが整数解を持つとき、$m+x+y$としてあり得る値は",
      options: ["A. 9", "B. 10", "C. 11", "D. 12"],
    },
    {
      soal: "2016年数学オリンピック・都市大会\n異なる自然数$x,y$が$4x+7y=2016$を満たすとき、$(x,y)$の組の個数は",
      options: [],
    },
    {
      soal: "2017年数学オリンピック・都市大会\n正の整数$x,y$が次の連立方程式を満たすとき\n$x+2y=p+6$\n$2x-y=25-2p$\n$p$の値はいくつありますか",
      options: ["A. 2", "B. 3", "C. 4", "D. 5"],
    },
    {
      soal: "2018年数学オリンピック・都市大会\n連立方程式$2x+y=10000$と$x+3y=20000$を表す状況の一例は",
      options: [
        "A. 2人の生徒がペンとノートを10000円で買い、一方がペンとノート3冊を20000円で買う。",
        "B. ペン2本とノート3冊を10000円、ペン2本とノート1冊を20000円で買う。",
        "C. ペン2本とノート3冊を30000円で買う。",
        "D. ペン1本とノート1冊を20000円、ペン2本とノート1冊を10000円で買う。",
      ],
    },
    {
      soal: "2024年数学オリンピック・都市大会\nアナ、ボナ、チンタの3姉妹は、月のお小遣いを5000円札、10000円札、20000円札で次のように受け取ります。\n- アナは5000円札$x$枚、10000円札$y$枚、20000円札$z$枚。\n- ボナは5000円札$y$枚、10000円札$z$枚、20000円札$x$枚。\n- チンタは5000円札$z$枚、10000円札$x$枚、20000円札$y$枚。\n合計は700ドルです。結論として正しいものは",
      options: [
        "A. アナはちょうど20枚受け取る",
        "B. ボナが最も多く受け取る",
        "C. チンタが最も少なく受け取る",
        "D. 3人が受け取る10000円札の枚数は同じ",
      ],
    },
    {
      soal: "2026年数学オリンピック・都市大会\n連立方程式\n        $x+y=\\sqrt{2xy+4x+4y-4}$\n$ax+by=1$\nの解集合が空でなく、すべての$(x,y)$が整数の組となる実数$(a,b)$の組はいくつありますか",
      options: ["A. 4", "B. 6", "C. 8", "D. 10"],
    },
  ],
};

const msMY: T = {
  title: "SISTEM PERSAMAAN LINEAR DUA PEMBOLEH UBAH",
  topicLabel: "Sistem Persamaan Linear Dua Pemboleh Ubah",
  questionLabel: "Bank Soalan Olimpiad SPLDV",
  ui: {
    questionNumber: (number: number) => `Soalan ${number}`,
    imageAlt: (number: number) => `Imej soalan ${number}`,
    correct: "Betul",
    incorrect: "Salah",
    checkAnswers: "Semak Jawapan",
    allCorrect: "Semua jawapan betul!",
    needsCorrection: "Masih ada jawapan yang perlu diperbetulkan.",
    statement: "Pernyataan",
    trueLabel: "Benar",
    falseLabel: "Salah",
  },
  questions: en.questions,
};

const zhCN: T = {
  title: "二元一次方程组",
  topicLabel: "二元一次方程组",
  questionLabel: "二元一次方程组奥数题库",
  ui: {
    questionNumber: (number: number) => `第${number}题`,
    imageAlt: (number: number) => `第${number}题的图片`,
    correct: "正确",
    incorrect: "错误",
    checkAnswers: "检查答案",
    allCorrect: "所有答案都正确！",
    needsCorrection: "仍有答案需要修改。",
    statement: "陈述",
    trueLabel: "正确",
    falseLabel: "错误",
  },
  questions: en.questions,
};

const ru: T = {
  title: "СИСТЕМЫ ЛИНЕЙНЫХ УРАВНЕНИЙ С ДВУМЯ ПЕРЕМЕННЫМИ",
  topicLabel: "Системы линейных уравнений с двумя переменными",
  questionLabel: "Банк олимпиадных задач по системам линейных уравнений",
  ui: {
    questionNumber: (number: number) => `Задача ${number}`,
    imageAlt: (number: number) => `Изображение задачи ${number}`,
    correct: "Верно",
    incorrect: "Неверно",
    checkAnswers: "Проверить ответы",
    allCorrect: "Все ответы верны!",
    needsCorrection: "Есть ответы, которые нужно исправить.",
    statement: "Утверждение",
    trueLabel: "Верно",
    falseLabel: "Неверно",
  },
  questions: en.questions,
};

export const SPLDV_TRANSLATIONS = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, T>;
