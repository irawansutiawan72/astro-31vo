import type { Language } from "@/contexts/LanguageContext";

export type Grade2NumbersLessonId =
  | "k2-read-write-100"
  | "k2-place-value-100"
  | "k2-compare-100"
  | "k2-order-patterns-100";

type Difficulty = "easy" | "medium" | "hard";
type VisualType = "number-name" | "place-value" | "compare" | "sequence" | "order";

type Example = {
  difficulty: Difficulty;
  title: string;
  question: string;
  explanation: string;
  answer: string;
  choices: string[];
  visualNumbers: number[];
  number: number;
  visualType: VisualType;
  writtenNumber?: string;
};

type Lesson = {
  title: string;
  subtitle: string;
  highlightTerm: string;
  summary: string;
  stepsTitle: string;
  steps: string[];
  quote: string;
  visualLabel: string;
  activityTitle: string;
  activityDescription: string;
  activityPrompt: string;
  examples: Example[];
};

type LessonSet = { lessons: Record<Grade2NumbersLessonId, Lesson> };

const id = {
  lessons: {
    "k2-read-write-100": {
      title: "Membaca dan Menulis Bilangan sampai 100",
      subtitle: "Baca nama bilangannya, lalu pasangkan dengan lambang yang tepat.",
      highlightTerm: "Lambang bilangan",
      summary: "menunjukkan banyaknya benda dengan angka. Bilangan dua angka dibaca dari puluhannya, lalu satuannya. Contohnya, $58$ dibaca lima puluh delapan. Bilangan $100$ dibaca seratus.",
      stepsTitle: "Trik membaca dan menulis",
      steps: [
        "Periksa angka puluhan di sebelah kiri.",
        "Baca puluhan sebagai kelompok sepuluh.",
        "Lanjutkan dengan nama satuan di sebelah kanan.",
        "Cocokkan nama bilangan dengan susunan angkanya.",
      ],
      quote: "Urutan angka penting: $36$ adalah tiga puluh enam, bukan enam puluh tiga.",
      visualLabel: "Kartu nama bilangan dipasangkan dengan angka",
      activityTitle: "Misi: Tukang Pos Angka",
      activityDescription: "Bantu Piko si robot mengantar setiap nama bilangan ke rumah angka yang cocok.",
      activityPrompt: "Pilih angka yang cocok dengan nama bilangan.",
      examples: [
        { difficulty: "easy", title: "Dua puluh empat", question: "Lambang bilangan untuk “dua puluh empat” adalah ....", explanation: "Dua puluh berarti $20$ dan empat berarti $4$. Jadi, $20+4=24$.", answer: "$24$", choices: ["$24$", "$42$", "$20$"], visualNumbers: [24], number: 24, visualType: "number-name", writtenNumber: "dua puluh empat" },
        { difficulty: "easy", title: "Empat puluh", question: "Bagaimana menulis “empat puluh” dengan angka?", explanation: "Empat puluh berarti $4$ puluhan dan tidak ada satuan. Lambangnya adalah $40$.", answer: "$40$", choices: ["$4$", "$40$", "$44$"], visualNumbers: [40], number: 40, visualType: "number-name", writtenNumber: "empat puluh" },
        { difficulty: "medium", title: "Lima puluh delapan", question: "Pilih lambang bilangan untuk “lima puluh delapan”.", explanation: "Lima puluh ditulis $50$, lalu tambahkan $8$ satuan. Maka $50+8=58$.", answer: "$58$", choices: ["$85$", "$50$", "$58$"], visualNumbers: [58], number: 58, visualType: "number-name", writtenNumber: "lima puluh delapan" },
        { difficulty: "medium", title: "Tujuh puluh tiga", question: "Nama bilangan $73$ adalah ....", explanation: "Angka $7$ pada puluhan berarti tujuh puluh, sedangkan angka $3$ berarti tiga satuan. Jadi, namanya tujuh puluh tiga.", answer: "tujuh puluh tiga", choices: ["tiga puluh tujuh", "tujuh puluh tiga", "tujuh puluh"], visualNumbers: [73], number: 73, visualType: "number-name", writtenNumber: "tujuh puluh tiga" },
        { difficulty: "hard", title: "Tiba di seratus", question: "Lambang bilangan untuk “seratus” adalah ....", explanation: "Seratus ditulis dengan angka $1$ diikuti dua angka nol, yaitu $100$.", answer: "$100$", choices: ["$10$", "$90$", "$100$"], visualNumbers: [100], number: 100, visualType: "number-name", writtenNumber: "seratus" },
      ],
    },
    "k2-place-value-100": {
      title: "Nilai Tempat Puluhan dan Satuan",
      subtitle: "Bongkar bilangan menjadi puluhan dan satuan seperti balok ajaib!",
      highlightTerm: "Nilai tempat",
      summary: "menjelaskan nilai sebuah angka berdasarkan posisinya. Pada $42$, angka $4$ bernilai $40$ karena berada di tempat puluhan, sedangkan angka $2$ bernilai $2$ karena berada di tempat satuan.",
      stepsTitle: "Cara membongkar bilangan",
      steps: [
        "Lihat angka yang berada di tempat puluhan.",
        "Kalikan angka puluhan dengan $10$.",
        "Baca angka di tempat satuan apa adanya.",
        "Jumlahkan keduanya untuk membentuk bilangan semula.",
      ],
      quote: "Angka yang sama bisa punya nilai berbeda. Pada $55$, angka $5$ pertama bernilai $50$, sedangkan angka kedua bernilai $5$.",
      visualLabel: "Batang puluhan dan keping satuan membentuk angka",
      activityTitle: "Permainan: Bangun Menara Angka",
      activityDescription: "Susun batang puluhan dan keping satuan untuk membantu Piko memperbaiki menaranya.",
      activityPrompt: "Hitung puluhan atau satuannya, lalu pilih jawaban.",
      examples: [
        { difficulty: "easy", title: "Uraikan 42", question: "Bentuk panjang dari $42$ adalah ....", explanation: "Ada $4$ puluhan, nilainya $4\\times10=40$. Ada $2$ satuan. Jadi, $42=40+2$.", answer: "$40+2=42$", choices: ["$40+2=42$", "$4+2=6$", "$40+20=60$"], visualNumbers: [42], number: 42, visualType: "place-value" },
        { difficulty: "easy", title: "Nilai angka 5", question: "Pada bilangan $58$, berapa nilai angka $5$?", explanation: "Angka $5$ berada di tempat puluhan. Nilainya adalah $5$ puluhan, yaitu $50$.", answer: "$50$", choices: ["$5$", "$50$", "$58$"], visualNumbers: [58], number: 58, visualType: "place-value" },
        { difficulty: "medium", title: "Bilangan tanpa satuan", question: "Bilangan $70$ terdiri dari berapa puluhan dan satuan?", explanation: "Angka puluhannya $7$ dan angka satuannya $0$. Jadi, $70=7$ puluhan $+0$ satuan.", answer: "$7$ puluhan dan $0$ satuan", choices: ["$7$ puluhan dan $0$ satuan", "$0$ puluhan dan $7$ satuan", "$70$ puluhan"], visualNumbers: [70], number: 70, visualType: "place-value" },
        { difficulty: "medium", title: "Nilai angka 4", question: "Dalam bilangan $94$, berapa nilai angka $4$?", explanation: "Angka $4$ terletak di tempat satuan, jadi nilainya tetap $4$ satuan.", answer: "$4$", choices: ["$4$", "$40$", "$94$"], visualNumbers: [94], number: 94, visualType: "place-value" },
        { difficulty: "hard", title: "Sepuluh puluhan", question: "Bilangan $100$ sama dengan berapa puluhan?", explanation: "Satu puluhan berisi $10$. Sepuluh kelompok puluhan berarti $10\\times10=100$.", answer: "$10$ puluhan", choices: ["$1$ puluhan", "$10$ puluhan", "$100$ puluhan"], visualNumbers: [100], number: 100, visualType: "place-value" },
      ],
    },
    "k2-compare-100": {
      title: "Membandingkan Bilangan sampai 100",
      subtitle: "Jadi detektif angka: periksa puluhan, lalu satuan!",
      highlightTerm: "Membandingkan bilangan",
      summary: "berarti mencari tahu bilangan mana yang lebih besar, lebih kecil, atau sama. Bandingkan puluhan terlebih dahulu. Jika puluhannya sama, barulah bandingkan satuannya. Tanda $>$ berarti lebih besar, $<$ berarti lebih kecil, dan $=$ berarti sama dengan.",
      stepsTitle: "Langkah membandingkan",
      steps: [
        "Perhatikan angka puluhan pada kedua bilangan.",
        "Puluhan yang lebih besar menunjukkan bilangan yang lebih besar.",
        "Jika puluhannya sama, bandingkan angka satuannya.",
        "Pilih tanda $<$, $>$, atau $=$ yang sesuai.",
      ],
      quote: "Mulai dari kiri! Puluhan biasanya langsung memberi petunjuk siapa pemenangnya.",
      visualLabel: "Dua angka berlomba di lintasan bilangan",
      activityTitle: "Permainan: Siapa Paling Besar?",
      activityDescription: "Bantu Piko memilih tanda yang tepat agar pelari angka sampai di garis finis.",
      activityPrompt: "Pilih tanda perbandingan yang benar.",
      examples: [
        { difficulty: "easy", title: "Bandingkan 37 dan 73", question: "Lengkapi: $37\\;\\square\\;73$.", explanation: "Puluhan pada $37$ adalah $3$, sedangkan pada $73$ adalah $7$. Karena $3<7$, maka $37<73$.", answer: "$<$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [37, 73], number: 73, visualType: "compare" },
        { difficulty: "easy", title: "Bandingkan 62 dan 26", question: "Tanda yang tepat untuk $62\\;\\square\\;26$ adalah ....", explanation: "$62$ memiliki $6$ puluhan dan $26$ memiliki $2$ puluhan. Karena $6>2$, maka $62>26$.", answer: "$>$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [62, 26], number: 62, visualType: "compare" },
        { difficulty: "medium", title: "Bilangan yang sama", question: "Lengkapi: $48\\;\\square\\;48$.", explanation: "Kedua bilangan sama-sama memiliki $4$ puluhan dan $8$ satuan, jadi gunakan tanda sama dengan.", answer: "$=$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [48, 48], number: 48, visualType: "compare" },
        { difficulty: "medium", title: "Puluhan sama", question: "Lengkapi: $59\\;\\square\\;56$.", explanation: "Puluhannya sama-sama $5$. Bandingkan satuannya: $9>6$, sehingga $59>56$.", answer: "$>$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [59, 56], number: 59, visualType: "compare" },
        { difficulty: "hard", title: "Dekat dengan seratus", question: "Lengkapi: $90\\;\\square\\;89$.", explanation: "$90$ memiliki $9$ puluhan, sedangkan $89$ memiliki $8$ puluhan. Jadi, $90$ lebih besar daripada $89$.", answer: "$>$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [90, 89], number: 90, visualType: "compare" },
      ],
    },
    "k2-order-patterns-100": {
      title: "Mengurutkan Bilangan dan Pola Bilangan",
      subtitle: "Ikuti jejaknya, temukan polanya, lalu susun angka dengan rapi!",
      highlightTerm: "Urutan dan pola bilangan",
      summary: "membantu kita melihat aturan pada kumpulan angka. Bilangan bisa disusun dari kecil ke besar atau sebaliknya. Dalam pola, cari perubahan yang berulang, misalnya bertambah $2$, $5$, atau $10$.",
      stepsTitle: "Cara menemukan urutan dan pola",
      steps: [
        "Periksa angka-angka yang sudah terlihat.",
        "Cari perubahan dari satu bilangan ke bilangan berikutnya.",
        "Gunakan aturan yang sama untuk melanjutkan pola.",
        "Untuk mengurutkan, bandingkan nilai bilangan satu per satu.",
      ],
      quote: "Pola $21, 23, 25, \\ldots$ bertambah $2$ setiap langkah.",
      visualLabel: "Kartu angka melompat mengikuti pola di garis bilangan",
      activityTitle: "Permainan: Kejar-Kejaran Pola",
      activityDescription: "Ikuti jejak bintang bersama Piko dan pilih angka atau urutan yang melengkapi lintasan.",
      activityPrompt: "Temukan angka atau urutan yang tepat.",
      examples: [
        { difficulty: "easy", title: "Melompat dua-dua", question: "Lengkapi pola: $21, 23, 25, \\square$.", explanation: "Setiap langkah bertambah $2$: $21, 23, 25$, lalu $25+2=27$.", answer: "$27$", choices: ["$26$", "$27$", "$28$"], visualNumbers: [21, 23, 25], number: 27, visualType: "sequence" },
        { difficulty: "easy", title: "Melompat lima-lima", question: "Angka berikutnya adalah ....: $40, 45, 50, \\square$.", explanation: "Selisih setiap angka adalah $5$. Jadi, $50+5=55$.", answer: "$55$", choices: ["$54$", "$55$", "$60$"], visualNumbers: [40, 45, 50], number: 55, visualType: "sequence" },
        { difficulty: "medium", title: "Puluhan bertambah", question: "Lengkapi pola: $9, 19, 29, \\square$.", explanation: "Pola bertambah $10$ setiap langkah. Sesudah $29$ adalah $29+10=39$.", answer: "$39$", choices: ["$30$", "$38$", "$39$"], visualNumbers: [9, 19, 29], number: 39, visualType: "sequence" },
        { difficulty: "medium", title: "Urutan dari kecil", question: "Susun $34, 43, 30$ dari yang terkecil.", explanation: "Bilangan $30$ paling kecil, lalu $34$, kemudian $43$. Jadi urutannya $30, 34, 43$.", answer: "$30, 34, 43$", choices: ["$30, 34, 43$", "$43, 34, 30$", "$34, 30, 43$"], visualNumbers: [34, 43, 30], number: 34, visualType: "order" },
        { difficulty: "hard", title: "Urutan dari besar", question: "Susun $72, 27, 70$ dari yang terbesar.", explanation: "$72$ dan $70$ memiliki puluhan $7$, sedangkan $27$ hanya memiliki $2$ puluhan. Di antara $72$ dan $70$, satuan $2$ lebih besar dari $0$. Urutannya $72, 70, 27$.", answer: "$72, 70, 27$", choices: ["$27, 70, 72$", "$72, 70, 27$", "$70, 72, 27$"], visualNumbers: [72, 27, 70], number: 72, visualType: "order" },
      ],
    },
  },
} satisfies LessonSet;

type Translation = typeof id;

const en: Translation = {
  lessons: {
    "k2-read-write-100": {
      title: "Reading and Writing Numbers to 100",
      subtitle: "Read the number name, then match it with the correct numeral.",
      highlightTerm: "Numeral",
      summary: "shows a quantity using digits. Read a two-digit number by saying the tens first, then the ones. For example, $58$ is fifty-eight. The number $100$ is one hundred.",
      stepsTitle: "A reading and writing trick",
      steps: ["Check the tens digit on the left.", "Say the tens as groups of ten.", "Add the ones digit on the right.", "Match the number name with its digits."],
      quote: "Digit order matters: $36$ is thirty-six, not sixty-three.",
      visualLabel: "Number-name cards matched with numerals",
      activityTitle: "Mission: Number Mail",
      activityDescription: "Help Piko the robot deliver each number name to the matching number house.",
      activityPrompt: "Choose the numeral that matches the number name.",
      examples: [
        { difficulty: "easy", title: "Twenty-four", question: "The numeral for “twenty-four” is ....", explanation: "Twenty means $20$ and four means $4$. So, $20+4=24$.", answer: "$24$", choices: ["$24$", "$42$", "$20$"], visualNumbers: [24], number: 24, visualType: "number-name", writtenNumber: "twenty-four" },
        { difficulty: "easy", title: "Forty", question: "How do you write “forty” using digits?", explanation: "Forty means $4$ tens and no ones. Its numeral is $40$.", answer: "$40$", choices: ["$4$", "$40$", "$44$"], visualNumbers: [40], number: 40, visualType: "number-name", writtenNumber: "forty" },
        { difficulty: "medium", title: "Fifty-eight", question: "Choose the numeral for “fifty-eight.”", explanation: "Fifty is written as $50$, then add $8$ ones. So, $50+8=58$.", answer: "$58$", choices: ["$85$", "$50$", "$58$"], visualNumbers: [58], number: 58, visualType: "number-name", writtenNumber: "fifty-eight" },
        { difficulty: "medium", title: "Seventy-three", question: "The number name for $73$ is ....", explanation: "The $7$ in the tens place means seventy, and $3$ means three ones. The name is seventy-three.", answer: "seventy-three", choices: ["thirty-seven", "seventy-three", "seventy"], visualNumbers: [73], number: 73, visualType: "number-name", writtenNumber: "seventy-three" },
        { difficulty: "hard", title: "Reaching one hundred", question: "The numeral for “one hundred” is ....", explanation: "One hundred is written with a $1$ followed by two zeroes: $100$.", answer: "$100$", choices: ["$10$", "$90$", "$100$"], visualNumbers: [100], number: 100, visualType: "number-name", writtenNumber: "one hundred" },
      ],
    },
    "k2-place-value-100": {
      title: "Place Value: Tens and Ones",
      subtitle: "Break a number into tens and ones like magic building blocks!",
      highlightTerm: "Place value",
      summary: "tells us how much a digit is worth based on its position. In $42$, the $4$ is worth $40$ because it is in the tens place, while the $2$ is worth $2$ in the ones place.",
      stepsTitle: "How to take a number apart",
      steps: ["Find the digit in the tens place.", "Multiply the tens digit by $10$.", "Read the ones digit as it is.", "Add both values to make the original number."],
      quote: "The same digit can have different values. In $55$, the first $5$ is worth $50$, while the second is worth $5$.",
      visualLabel: "Tens rods and ones counters build a number",
      activityTitle: "Game: Build a Number Tower",
      activityDescription: "Stack tens rods and ones counters to help Piko repair a wobbly tower.",
      activityPrompt: "Count the tens or ones, then choose the answer.",
      examples: [
        { difficulty: "easy", title: "Break apart 42", question: "The expanded form of $42$ is ....", explanation: "There are $4$ tens, worth $4\\times10=40$, and $2$ ones. So, $42=40+2$.", answer: "$40+2=42$", choices: ["$40+2=42$", "$4+2=6$", "$40+20=60$"], visualNumbers: [42], number: 42, visualType: "place-value" },
        { difficulty: "easy", title: "The value of 5", question: "In $58$, what is the value of the digit $5$?", explanation: "The $5$ is in the tens place. Its value is $5$ tens, or $50$.", answer: "$50$", choices: ["$5$", "$50$", "$58$"], visualNumbers: [58], number: 58, visualType: "place-value" },
        { difficulty: "medium", title: "A number with no ones", question: "How many tens and ones are in $70$?", explanation: "The tens digit is $7$ and the ones digit is $0$. So, $70=7$ tens $+0$ ones.", answer: "$7$ tens and $0$ ones", choices: ["$7$ tens and $0$ ones", "$0$ tens and $7$ ones", "$70$ tens"], visualNumbers: [70], number: 70, visualType: "place-value" },
        { difficulty: "medium", title: "The value of 4", question: "In $94$, what is the value of the digit $4$?", explanation: "The $4$ is in the ones place, so its value is $4$ ones.", answer: "$4$", choices: ["$4$", "$40$", "$94$"], visualNumbers: [94], number: 94, visualType: "place-value" },
        { difficulty: "hard", title: "Ten tens", question: "How many tens are equal to $100$?", explanation: "One ten contains $10$. Ten groups of ten make $10\\times10=100$.", answer: "$10$ tens", choices: ["$1$ ten", "$10$ tens", "$100$ tens"], visualNumbers: [100], number: 100, visualType: "place-value" },
      ],
    },
    "k2-compare-100": {
      title: "Comparing Numbers to 100",
      subtitle: "Be a number detective: check the tens, then the ones!",
      highlightTerm: "Comparing numbers",
      summary: "means finding which number is greater, smaller, or equal. Compare the tens first. If the tens are the same, compare the ones. The sign $>$ means greater than, $<$ means less than, and $=$ means equal to.",
      stepsTitle: "Steps for comparing",
      steps: ["Look at the tens digits in both numbers.", "The greater tens digit belongs to the greater number.", "If the tens match, compare the ones digits.", "Choose the correct sign: $<$, $>$, or $=$."],
      quote: "Start on the left! The tens often reveal the winner right away.",
      visualLabel: "Two numbers race on a number track",
      activityTitle: "Game: Who Is Greater?",
      activityDescription: "Help Piko choose the right sign so the number runners can reach the finish line.",
      activityPrompt: "Choose the correct comparison sign.",
      examples: [
        { difficulty: "easy", title: "Compare 37 and 73", question: "Complete: $37\\;\\square\\;73$.", explanation: "The tens digit in $37$ is $3$, while in $73$ it is $7$. Since $3<7$, $37<73$.", answer: "$<$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [37, 73], number: 73, visualType: "compare" },
        { difficulty: "easy", title: "Compare 62 and 26", question: "The correct sign for $62\\;\\square\\;26$ is ....", explanation: "$62$ has $6$ tens and $26$ has $2$ tens. Since $6>2$, $62>26$.", answer: "$>$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [62, 26], number: 62, visualType: "compare" },
        { difficulty: "medium", title: "The same number", question: "Complete: $48\\;\\square\\;48$.", explanation: "Both numbers have $4$ tens and $8$ ones, so use the equal sign.", answer: "$=$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [48, 48], number: 48, visualType: "compare" },
        { difficulty: "medium", title: "The tens match", question: "Complete: $59\\;\\square\\;56$.", explanation: "Both tens digits are $5$. Compare the ones: $9>6$, so $59>56$.", answer: "$>$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [59, 56], number: 59, visualType: "compare" },
        { difficulty: "hard", title: "Close to one hundred", question: "Complete: $90\\;\\square\\;89$.", explanation: "$90$ has $9$ tens, while $89$ has $8$ tens. So, $90$ is greater than $89$.", answer: "$>$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [90, 89], number: 90, visualType: "compare" },
      ],
    },
    "k2-order-patterns-100": {
      title: "Ordering Numbers and Number Patterns",
      subtitle: "Follow the trail, find the pattern, and put the numbers in order!",
      highlightTerm: "Number order and patterns",
      summary: "help us spot rules in a group of numbers. Numbers can be arranged from smallest to largest or the other way around. In a pattern, look for a repeated change, such as adding $2$, $5$, or $10$.",
      stepsTitle: "How to find an order or pattern",
      steps: ["Look at the numbers you can see.", "Find how much the numbers change each time.", "Use the same rule to continue the pattern.", "To order numbers, compare their values one by one."],
      quote: "The pattern $21, 23, 25, \\ldots$ increases by $2$ each step.",
      visualLabel: "Number cards hop along a number line following a pattern",
      activityTitle: "Game: Pattern Chase",
      activityDescription: "Follow the star trail with Piko and choose the number or order that completes it.",
      activityPrompt: "Find the correct number or order.",
      examples: [
        { difficulty: "easy", title: "Hops of two", question: "Complete the pattern: $21, 23, 25, \\square$.", explanation: "Add $2$ each time: $21, 23, 25$, then $25+2=27$.", answer: "$27$", choices: ["$26$", "$27$", "$28$"], visualNumbers: [21, 23, 25], number: 27, visualType: "sequence" },
        { difficulty: "easy", title: "Hops of five", question: "The next number is ....: $40, 45, 50, \\square$.", explanation: "The numbers increase by $5$. So, $50+5=55$.", answer: "$55$", choices: ["$54$", "$55$", "$60$"], visualNumbers: [40, 45, 50], number: 55, visualType: "sequence" },
        { difficulty: "medium", title: "Tens go up", question: "Complete the pattern: $9, 19, 29, \\square$.", explanation: "The pattern increases by $10$ each time. After $29$ comes $29+10=39$.", answer: "$39$", choices: ["$30$", "$38$", "$39$"], visualNumbers: [9, 19, 29], number: 39, visualType: "sequence" },
        { difficulty: "medium", title: "Smallest to largest", question: "Arrange $34, 43, 30$ from smallest to largest.", explanation: "$30$ is smallest, then $34$, then $43$. The order is $30, 34, 43$.", answer: "$30, 34, 43$", choices: ["$30, 34, 43$", "$43, 34, 30$", "$34, 30, 43$"], visualNumbers: [34, 43, 30], number: 34, visualType: "order" },
        { difficulty: "hard", title: "Largest to smallest", question: "Arrange $72, 27, 70$ from largest to smallest.", explanation: "$72$ and $70$ have $7$ tens, while $27$ has only $2$. Between $72$ and $70$, $2$ ones is greater than $0$. The order is $72, 70, 27$.", answer: "$72, 70, 27$", choices: ["$27, 70, 72$", "$72, 70, 27$", "$70, 72, 27$"], visualNumbers: [72, 27, 70], number: 72, visualType: "order" },
      ],
    },
  },
};

const msMY: Translation = {
  lessons: {
    "k2-read-write-100": {
      title: "Membaca dan Menulis Nombor hingga 100",
      subtitle: "Baca nama nombor, kemudian padankan dengan angka yang betul.",
      highlightTerm: "Angka",
      summary: "menunjukkan bilangan dengan menggunakan digit. Nombor dua digit dibaca dengan menyebut puluh dahulu, kemudian unit. Contohnya, $58$ disebut lima puluh lapan. Nombor $100$ disebut seratus.",
      stepsTitle: "Petua membaca dan menulis",
      steps: ["Periksa digit puluh di sebelah kiri.", "Sebut puluh sebagai kumpulan sepuluh.", "Sebut digit unit di sebelah kanan.", "Padankan nama nombor dengan susunan digitnya."],
      quote: "Susunan digit penting: $36$ ialah tiga puluh enam, bukannya enam puluh tiga.",
      visualLabel: "Kad nama nombor dipadankan dengan angka",
      activityTitle: "Misi: Pos Nombor",
      activityDescription: "Bantu Piko si robot menghantar setiap nama nombor ke rumah angka yang sepadan.",
      activityPrompt: "Pilih angka yang sepadan dengan nama nombor.",
      examples: [
        { difficulty: "easy", title: "Dua puluh empat", question: "Angka bagi “dua puluh empat” ialah ....", explanation: "Dua puluh bermaksud $20$ dan empat bermaksud $4$. Jadi, $20+4=24$.", answer: "$24$", choices: ["$24$", "$42$", "$20$"], visualNumbers: [24], number: 24, visualType: "number-name", writtenNumber: "dua puluh empat" },
        { difficulty: "easy", title: "Empat puluh", question: "Bagaimanakah menulis “empat puluh” dengan angka?", explanation: "Empat puluh bermaksud $4$ puluh dan tiada unit. Angkanya ialah $40$.", answer: "$40$", choices: ["$4$", "$40$", "$44$"], visualNumbers: [40], number: 40, visualType: "number-name", writtenNumber: "empat puluh" },
        { difficulty: "medium", title: "Lima puluh lapan", question: "Pilih angka bagi “lima puluh lapan”.", explanation: "Lima puluh ditulis sebagai $50$, kemudian tambah $8$ unit. Jadi, $50+8=58$.", answer: "$58$", choices: ["$85$", "$50$", "$58$"], visualNumbers: [58], number: 58, visualType: "number-name", writtenNumber: "lima puluh lapan" },
        { difficulty: "medium", title: "Tujuh puluh tiga", question: "Nama bagi nombor $73$ ialah ....", explanation: "Angka $7$ pada tempat puluh bermaksud tujuh puluh, manakala $3$ bermaksud tiga unit. Namanya tujuh puluh tiga.", answer: "tujuh puluh tiga", choices: ["tiga puluh tujuh", "tujuh puluh tiga", "tujuh puluh"], visualNumbers: [73], number: 73, visualType: "number-name", writtenNumber: "tujuh puluh tiga" },
        { difficulty: "hard", title: "Tiba di seratus", question: "Angka bagi “seratus” ialah ....", explanation: "Seratus ditulis dengan angka $1$ diikuti dua sifar: $100$.", answer: "$100$", choices: ["$10$", "$90$", "$100$"], visualNumbers: [100], number: 100, visualType: "number-name", writtenNumber: "seratus" },
      ],
    },
    "k2-place-value-100": {
      title: "Nilai Tempat Puluh dan Unit",
      subtitle: "Pisahkan nombor kepada puluh dan unit seperti blok ajaib!",
      highlightTerm: "Nilai tempat",
      summary: "menunjukkan nilai digit berdasarkan kedudukannya. Dalam $42$, angka $4$ bernilai $40$ kerana berada di tempat puluh, manakala angka $2$ bernilai $2$ di tempat unit.",
      stepsTitle: "Cara menguraikan nombor",
      steps: ["Lihat digit pada tempat puluh.", "Darabkan digit puluh dengan $10$.", "Baca digit unit seperti biasa.", "Jumlahkan kedua-dua nilai untuk membentuk nombor asal."],
      quote: "Digit yang sama boleh mempunyai nilai berbeza. Dalam $55$, angka $5$ pertama bernilai $50$, manakala angka kedua bernilai $5$.",
      visualLabel: "Batang puluh dan keping unit membentuk nombor",
      activityTitle: "Permainan: Bina Menara Nombor",
      activityDescription: "Susun batang puluh dan keping unit untuk membantu Piko membaiki menaranya.",
      activityPrompt: "Kira puluh atau unit, kemudian pilih jawapan.",
      examples: [
        { difficulty: "easy", title: "Uraikan 42", question: "Bentuk cerakin bagi $42$ ialah ....", explanation: "Ada $4$ puluh, nilainya $4\\times10=40$, dan $2$ unit. Jadi, $42=40+2$.", answer: "$40+2=42$", choices: ["$40+2=42$", "$4+2=6$", "$40+20=60$"], visualNumbers: [42], number: 42, visualType: "place-value" },
        { difficulty: "easy", title: "Nilai angka 5", question: "Dalam $58$, apakah nilai angka $5$?", explanation: "Angka $5$ berada pada tempat puluh. Nilainya ialah $5$ puluh, iaitu $50$.", answer: "$50$", choices: ["$5$", "$50$", "$58$"], visualNumbers: [58], number: 58, visualType: "place-value" },
        { difficulty: "medium", title: "Nombor tanpa unit", question: "Berapakah puluh dan unit dalam $70$?", explanation: "Digit puluh ialah $7$ dan digit unit ialah $0$. Jadi, $70=7$ puluh $+0$ unit.", answer: "$7$ puluh dan $0$ unit", choices: ["$7$ puluh dan $0$ unit", "$0$ puluh dan $7$ unit", "$70$ puluh"], visualNumbers: [70], number: 70, visualType: "place-value" },
        { difficulty: "medium", title: "Nilai angka 4", question: "Dalam $94$, apakah nilai angka $4$?", explanation: "Angka $4$ berada pada tempat unit, jadi nilainya ialah $4$ unit.", answer: "$4$", choices: ["$4$", "$40$", "$94$"], visualNumbers: [94], number: 94, visualType: "place-value" },
        { difficulty: "hard", title: "Sepuluh puluh", question: "Berapakah puluh yang bersamaan dengan $100$?", explanation: "Satu puluh mengandungi $10$. Sepuluh kumpulan puluh ialah $10\\times10=100$.", answer: "$10$ puluh", choices: ["$1$ puluh", "$10$ puluh", "$100$ puluh"], visualNumbers: [100], number: 100, visualType: "place-value" },
      ],
    },
    "k2-compare-100": {
      title: "Membandingkan Nombor hingga 100",
      subtitle: "Jadi detektif nombor: periksa puluh, kemudian unit!",
      highlightTerm: "Membandingkan nombor",
      summary: "bermaksud menentukan nombor yang lebih besar, lebih kecil atau sama. Bandingkan puluh dahulu. Jika puluh sama, bandingkan unit. Tanda $>$ bermaksud lebih besar, $<$ lebih kecil dan $=$ sama dengan.",
      stepsTitle: "Langkah membandingkan",
      steps: ["Perhatikan digit puluh bagi kedua-dua nombor.", "Puluh yang lebih besar menunjukkan nombor yang lebih besar.", "Jika puluh sama, bandingkan digit unit.", "Pilih tanda $<$, $>$ atau $=$ yang betul."],
      quote: "Mulakan dari kiri! Puluh biasanya terus menunjukkan pemenangnya.",
      visualLabel: "Dua nombor berlumba di landasan nombor",
      activityTitle: "Permainan: Siapa Paling Besar?",
      activityDescription: "Bantu Piko memilih tanda yang betul supaya pelari nombor sampai ke garisan penamat.",
      activityPrompt: "Pilih tanda perbandingan yang betul.",
      examples: [
        { difficulty: "easy", title: "Bandingkan 37 dan 73", question: "Lengkapkan: $37\\;\\square\\;73$.", explanation: "Digit puluh bagi $37$ ialah $3$, manakala bagi $73$ ialah $7$. Oleh sebab $3<7$, maka $37<73$.", answer: "$<$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [37, 73], number: 73, visualType: "compare" },
        { difficulty: "easy", title: "Bandingkan 62 dan 26", question: "Tanda yang betul bagi $62\\;\\square\\;26$ ialah ....", explanation: "$62$ mempunyai $6$ puluh dan $26$ mempunyai $2$ puluh. Oleh sebab $6>2$, maka $62>26$.", answer: "$>$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [62, 26], number: 62, visualType: "compare" },
        { difficulty: "medium", title: "Nombor yang sama", question: "Lengkapkan: $48\\;\\square\\;48$.", explanation: "Kedua-duanya mempunyai $4$ puluh dan $8$ unit, jadi gunakan tanda sama dengan.", answer: "$=$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [48, 48], number: 48, visualType: "compare" },
        { difficulty: "medium", title: "Puluh yang sama", question: "Lengkapkan: $59\\;\\square\\;56$.", explanation: "Kedua-dua digit puluh ialah $5$. Bandingkan unit: $9>6$, jadi $59>56$.", answer: "$>$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [59, 56], number: 59, visualType: "compare" },
        { difficulty: "hard", title: "Hampir seratus", question: "Lengkapkan: $90\\;\\square\\;89$.", explanation: "$90$ mempunyai $9$ puluh, manakala $89$ mempunyai $8$ puluh. Jadi, $90$ lebih besar daripada $89$.", answer: "$>$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [90, 89], number: 90, visualType: "compare" },
      ],
    },
    "k2-order-patterns-100": {
      title: "Menyusun Nombor dan Pola Nombor",
      subtitle: "Ikuti jejak, cari polanya, kemudian susun nombor dengan kemas!",
      highlightTerm: "Susunan dan pola nombor",
      summary: "membantu kita melihat aturan dalam kumpulan nombor. Nombor boleh disusun daripada kecil kepada besar atau sebaliknya. Dalam pola, cari perubahan berulang seperti tambah $2$, $5$ atau $10$.",
      stepsTitle: "Cara mencari susunan dan pola",
      steps: ["Perhatikan nombor yang kelihatan.", "Cari perubahan antara satu nombor dengan nombor seterusnya.", "Gunakan aturan yang sama untuk meneruskan pola.", "Untuk menyusun, bandingkan nilai nombor satu demi satu."],
      quote: "Pola $21, 23, 25, \\ldots$ bertambah $2$ pada setiap langkah.",
      visualLabel: "Kad nombor melompat mengikut pola pada garis nombor",
      activityTitle: "Permainan: Kejar Pola",
      activityDescription: "Ikuti jejak bintang bersama Piko dan pilih nombor atau susunan yang melengkapkannya.",
      activityPrompt: "Cari nombor atau susunan yang betul.",
      examples: [
        { difficulty: "easy", title: "Lompatan dua-dua", question: "Lengkapkan pola: $21, 23, 25, \\square$.", explanation: "Tambah $2$ setiap kali: $21, 23, 25$, kemudian $25+2=27$.", answer: "$27$", choices: ["$26$", "$27$", "$28$"], visualNumbers: [21, 23, 25], number: 27, visualType: "sequence" },
        { difficulty: "easy", title: "Lompatan lima-lima", question: "Nombor seterusnya ialah ....: $40, 45, 50, \\square$.", explanation: "Nombor bertambah $5$. Jadi, $50+5=55$.", answer: "$55$", choices: ["$54$", "$55$", "$60$"], visualNumbers: [40, 45, 50], number: 55, visualType: "sequence" },
        { difficulty: "medium", title: "Puluh bertambah", question: "Lengkapkan pola: $9, 19, 29, \\square$.", explanation: "Pola bertambah $10$ setiap kali. Selepas $29$ ialah $29+10=39$.", answer: "$39$", choices: ["$30$", "$38$", "$39$"], visualNumbers: [9, 19, 29], number: 39, visualType: "sequence" },
        { difficulty: "medium", title: "Kecil kepada besar", question: "Susun $34, 43, 30$ daripada yang terkecil.", explanation: "$30$ paling kecil, kemudian $34$, diikuti $43$. Susunannya ialah $30, 34, 43$.", answer: "$30, 34, 43$", choices: ["$30, 34, 43$", "$43, 34, 30$", "$34, 30, 43$"], visualNumbers: [34, 43, 30], number: 34, visualType: "order" },
        { difficulty: "hard", title: "Besar kepada kecil", question: "Susun $72, 27, 70$ daripada yang terbesar.", explanation: "$72$ dan $70$ mempunyai $7$ puluh, manakala $27$ hanya mempunyai $2$. Antara $72$ dan $70$, unit $2$ lebih besar daripada $0$. Susunannya $72, 70, 27$.", answer: "$72, 70, 27$", choices: ["$27, 70, 72$", "$72, 70, 27$", "$70, 72, 27$"], visualNumbers: [72, 27, 70], number: 72, visualType: "order" },
      ],
    },
  },
};

const ja: Translation = {
  lessons: {
    "k2-read-write-100": {
      title: "100までの数の読み方と書き方",
      subtitle: "数の名前を読んで、正しい数字と組み合わせよう。",
      highlightTerm: "数字",
      summary: "は、ものの数を数字で表したものです。二けたの数は、十のまとまりを先に読み、そのあと一の位を読みます。たとえば、$58$は五十八、$100$は百です。",
      stepsTitle: "読み書きのコツ",
      steps: ["左側の十の位を確認します。", "十のまとまりを読みます。", "右側の一の位を続けます。", "数の名前と数字の並びを確認します。"],
      quote: "数字の順番は大切です。$36$は三十六で、六十三ではありません。",
      visualLabel: "数の名前カードと数字を組み合わせる",
      activityTitle: "ミッション：数字のお届け",
      activityDescription: "ロボットのピコといっしょに、数の名前を正しい数字の家へ届けよう。",
      activityPrompt: "数の名前に合う数字を選びましょう。",
      examples: [
        { difficulty: "easy", title: "二十四", question: "「二十四」を数字で書くと .... です。", explanation: "二十は$20$、四は$4$です。だから、$20+4=24$です。", answer: "$24$", choices: ["$24$", "$42$", "$20$"], visualNumbers: [24], number: 24, visualType: "number-name", writtenNumber: "二十四" },
        { difficulty: "easy", title: "四十", question: "「四十」を数字で書くとどうなりますか。", explanation: "四十は十が$4$こで、一の位はありません。数字では$40$です。", answer: "$40$", choices: ["$4$", "$40$", "$44$"], visualNumbers: [40], number: 40, visualType: "number-name", writtenNumber: "四十" },
        { difficulty: "medium", title: "五十八", question: "「五十八」に合う数字を選びましょう。", explanation: "五十は$50$で、一を$8$こ足します。だから、$50+8=58$です。", answer: "$58$", choices: ["$85$", "$50$", "$58$"], visualNumbers: [58], number: 58, visualType: "number-name", writtenNumber: "五十八" },
        { difficulty: "medium", title: "七十三", question: "$73$の読み方は .... です。", explanation: "十の位の$7$は七十、一の位の$3$は三です。合わせて七十三です。", answer: "七十三", choices: ["三十七", "七十三", "七十"], visualNumbers: [73], number: 73, visualType: "number-name", writtenNumber: "七十三" },
        { difficulty: "hard", title: "百に到着", question: "「百」を表す数字は .... です。", explanation: "百は$1$のあとに$0$を二つ書いて、$100$と表します。", answer: "$100$", choices: ["$10$", "$90$", "$100$"], visualNumbers: [100], number: 100, visualType: "number-name", writtenNumber: "百" },
      ],
    },
    "k2-place-value-100": {
      title: "十の位と一の位",
      subtitle: "魔法のブロックのように、数を十と一に分けよう！",
      highlightTerm: "位取り",
      summary: "は、数字の位置によって決まる値です。$42$では、十の位の$4$は$40$を表し、一の位の$2$は$2$を表します。",
      stepsTitle: "数を分ける方法",
      steps: ["十の位の数字を見つけます。", "十の位の数字に$10$をかけます。", "一の位の数字を読みます。", "二つの値を足して、もとの数を作ります。"],
      quote: "同じ数字でも値は変わります。$55$では、前の$5$は$50$、後ろの$5$は$5$です。",
      visualLabel: "十の棒と一のコインで数を作る",
      activityTitle: "ゲーム：数字のタワーを作ろう",
      activityDescription: "ピコのタワーを直すために、十の棒と一のコインを積み上げよう。",
      activityPrompt: "十や一を数えて、答えを選びましょう。",
      examples: [
        { difficulty: "easy", title: "42を分ける", question: "$42$を分けて表すと .... です。", explanation: "十が$4$こで、$4\\times10=40$。一が$2$こです。だから、$42=40+2$です。", answer: "$40+2=42$", choices: ["$40+2=42$", "$4+2=6$", "$40+20=60$"], visualNumbers: [42], number: 42, visualType: "place-value" },
        { difficulty: "easy", title: "5の値", question: "$58$の$5$はいくつを表しますか。", explanation: "$5$は十の位にあります。十が$5$こなので、値は$50$です。", answer: "$50$", choices: ["$5$", "$50$", "$58$"], visualNumbers: [58], number: 58, visualType: "place-value" },
        { difficulty: "medium", title: "一の位が0", question: "$70$は十と一がそれぞれいくつですか。", explanation: "十の位は$7$、一の位は$0$です。つまり、十が$7$こ、一が$0$こです。", answer: "十が$7$こ、一が$0$こ", choices: ["十が$7$こ、一が$0$こ", "十が$0$こ、一が$7$こ", "十が$70$こ"], visualNumbers: [70], number: 70, visualType: "place-value" },
        { difficulty: "medium", title: "4の値", question: "$94$の$4$はいくつを表しますか。", explanation: "$4$は一の位にあるので、値は$4$です。", answer: "$4$", choices: ["$4$", "$40$", "$94$"], visualNumbers: [94], number: 94, visualType: "place-value" },
        { difficulty: "hard", title: "十が10こ", question: "$100$は十がいくつ分ですか。", explanation: "十が一つで$10$です。十が十こあると、$10\\times10=100$です。", answer: "十が$10$こ", choices: ["十が$1$こ", "十が$10$こ", "十が$100$こ"], visualNumbers: [100], number: 100, visualType: "place-value" },
      ],
    },
    "k2-compare-100": {
      title: "100までの数の大小",
      subtitle: "数字探偵になって、十の位から調べよう！",
      highlightTerm: "数の比較",
      summary: "では、どちらが大きいか、小さいか、同じかを調べます。まず十の位を比べます。同じなら一の位を比べます。$>$は大きい、$<$は小さい、$=$は等しいという意味です。",
      stepsTitle: "比べ方",
      steps: ["二つの数の十の位を見ます。", "十の位が大きい数のほうが大きいです。", "十の位が同じなら一の位を比べます。", "正しい記号$<$、$>$、$=$を選びます。"],
      quote: "左から見よう！十の位を見れば、すぐに勝者が分かることもあります。",
      visualLabel: "二つの数が数直線のコースで競走する",
      activityTitle: "ゲーム：どちらが大きい？",
      activityDescription: "ピコといっしょに正しい記号を選び、数字のランナーをゴールへ送ろう。",
      activityPrompt: "正しい比較の記号を選びましょう。",
      examples: [
        { difficulty: "easy", title: "37と73を比べる", question: "$37\\;\\square\\;73$を完成させましょう。", explanation: "$37$の十の位は$3$、$73$の十の位は$7$です。$3<7$なので、$37<73$です。", answer: "$<$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [37, 73], number: 73, visualType: "compare" },
        { difficulty: "easy", title: "62と26を比べる", question: "$62\\;\\square\\;26$に入る記号は .... です。", explanation: "$62$は十が$6$こ、$26$は十が$2$こです。$6>2$なので、$62>26$です。", answer: "$>$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [62, 26], number: 62, visualType: "compare" },
        { difficulty: "medium", title: "同じ数", question: "$48\\;\\square\\;48$を完成させましょう。", explanation: "どちらも十が$4$こ、一が$8$こです。同じなので、等号を使います。", answer: "$=$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [48, 48], number: 48, visualType: "compare" },
        { difficulty: "medium", title: "十の位が同じ", question: "$59\\;\\square\\;56$を完成させましょう。", explanation: "十の位はどちらも$5$です。一の位を比べると$9>6$なので、$59>56$です。", answer: "$>$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [59, 56], number: 59, visualType: "compare" },
        { difficulty: "hard", title: "百に近い数", question: "$90\\;\\square\\;89$を完成させましょう。", explanation: "$90$は十が$9$こ、$89$は十が$8$こです。だから、$90$のほうが大きいです。", answer: "$>$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [90, 89], number: 90, visualType: "compare" },
      ],
    },
    "k2-order-patterns-100": {
      title: "数を並べる・数の規則",
      subtitle: "道しるべをたどり、規則を見つけて、数を並べよう！",
      highlightTerm: "数の順序と規則",
      summary: "では、数の並び方の決まりを見つけます。小さい順や大きい順に並べたり、$2$、$5$、$10$ずつ増えるような規則を見つけたりします。",
      stepsTitle: "順序と規則の見つけ方",
      steps: ["見えている数をよく見ます。", "数が一つ進むごとの変化を探します。", "同じ決まりで次の数を考えます。", "並べるときは、数の大きさを一つずつ比べます。"],
      quote: "$21, 23, 25, \\ldots$の規則は、毎回$2$ずつ増えることです。",
      visualLabel: "数カードが数直線上で規則に合わせてジャンプする",
      activityTitle: "ゲーム：規則を追いかけよう",
      activityDescription: "ピコと星の道を進み、空欄に入る数や正しい順序を選ぼう。",
      activityPrompt: "正しい数または順序を見つけましょう。",
      examples: [
        { difficulty: "easy", title: "2ずつジャンプ", question: "$21, 23, 25, \\square$の続きを完成させましょう。", explanation: "毎回$2$を足します。$21, 23, 25$の次は、$25+2=27$です。", answer: "$27$", choices: ["$26$", "$27$", "$28$"], visualNumbers: [21, 23, 25], number: 27, visualType: "sequence" },
        { difficulty: "easy", title: "5ずつジャンプ", question: "$40, 45, 50, \\square$の次の数は .... です。", explanation: "数は毎回$5$ずつ増えます。だから、$50+5=55$です。", answer: "$55$", choices: ["$54$", "$55$", "$60$"], visualNumbers: [40, 45, 50], number: 55, visualType: "sequence" },
        { difficulty: "medium", title: "十ずつ増える", question: "$9, 19, 29, \\square$を完成させましょう。", explanation: "毎回$10$ずつ増えます。$29$の次は$29+10=39$です。", answer: "$39$", choices: ["$30$", "$38$", "$39$"], visualNumbers: [9, 19, 29], number: 39, visualType: "sequence" },
        { difficulty: "medium", title: "小さい順", question: "$34, 43, 30$を小さい順に並べましょう。", explanation: "一番小さいのは$30$、次は$34$、最後は$43$です。$30, 34, 43$となります。", answer: "$30, 34, 43$", choices: ["$30, 34, 43$", "$43, 34, 30$", "$34, 30, 43$"], visualNumbers: [34, 43, 30], number: 34, visualType: "order" },
        { difficulty: "hard", title: "大きい順", question: "$72, 27, 70$を大きい順に並べましょう。", explanation: "$72$と$70$は十が$7$こ、$27$は十が$2$こです。$72$と$70$では一の位の$2$が$0$より大きいので、$72, 70, 27$です。", answer: "$72, 70, 27$", choices: ["$27, 70, 72$", "$72, 70, 27$", "$70, 72, 27$"], visualNumbers: [72, 27, 70], number: 72, visualType: "order" },
      ],
    },
  },
};

const zhCN: Translation = {
  lessons: {
    "k2-read-write-100": {
      title: "读写100以内的数",
      subtitle: "先读出数名，再选出对应的数字。",
      highlightTerm: "数字",
      summary: "用数字表示物品的数量。读两位数时，先读十位，再读个位。例如，$58$读作五十八，$100$读作一百。",
      stepsTitle: "读数和写数的小技巧",
      steps: ["先看左边的十位数字。", "读出几个十。", "再读右边的个位数字。", "检查数名和数字排列是否对应。"],
      quote: "数字顺序很重要：$36$是三十六，不是六十三。",
      visualLabel: "数名卡片与数字配对",
      activityTitle: "任务：数字快递员",
      activityDescription: "帮助机器人皮可把每个数名送到对应的数字小屋。",
      activityPrompt: "选择与数名对应的数字。",
      examples: [
        { difficulty: "easy", title: "二十四", question: "“二十四”对应的数字是……", explanation: "二十是$20$，四是$4$。所以，$20+4=24$。", answer: "$24$", choices: ["$24$", "$42$", "$20$"], visualNumbers: [24], number: 24, visualType: "number-name", writtenNumber: "二十四" },
        { difficulty: "easy", title: "四十", question: "“四十”用数字怎么写？", explanation: "四十表示$4$个十，个位没有数。写作$40$。", answer: "$40$", choices: ["$4$", "$40$", "$44$"], visualNumbers: [40], number: 40, visualType: "number-name", writtenNumber: "四十" },
        { difficulty: "medium", title: "五十八", question: "选择“五十八”对应的数字。", explanation: "五十写作$50$，再加上$8$个一。因此，$50+8=58$。", answer: "$58$", choices: ["$85$", "$50$", "$58$"], visualNumbers: [58], number: 58, visualType: "number-name", writtenNumber: "五十八" },
        { difficulty: "medium", title: "七十三", question: "$73$读作……", explanation: "十位上的$7$表示七十，个位上的$3$表示三，合起来读作七十三。", answer: "七十三", choices: ["三十七", "七十三", "七十"], visualNumbers: [73], number: 73, visualType: "number-name", writtenNumber: "七十三" },
        { difficulty: "hard", title: "到达一百", question: "“一百”对应的数字是……", explanation: "一百写作$1$后面跟两个零，也就是$100$。", answer: "$100$", choices: ["$10$", "$90$", "$100$"], visualNumbers: [100], number: 100, visualType: "number-name", writtenNumber: "一百" },
      ],
    },
    "k2-place-value-100": {
      title: "十位和个位",
      subtitle: "像搭积木一样，把数字拆成十和一！",
      highlightTerm: "数位",
      summary: "表示数字所在位置的数值。在$42$中，十位上的$4$表示$40$，个位上的$2$表示$2$。",
      stepsTitle: "拆分数字的方法",
      steps: ["找出十位上的数字。", "用十位数字乘$10$。", "读出个位上的数字。", "把两个数值相加，组成原来的数。"],
      quote: "同一个数字在不同位置上，表示的数值也不同。在$55$中，前一个$5$表示$50$，后一个$5$表示$5$。",
      visualLabel: "用十位积木和个位圆片组成数字",
      activityTitle: "游戏：搭建数字塔",
      activityDescription: "摆好十位积木和个位圆片，帮皮可修好摇摇欲坠的数字塔。",
      activityPrompt: "数一数十位或个位，再选择答案。",
      examples: [
        { difficulty: "easy", title: "拆分42", question: "$42$的分解式是……", explanation: "$4$个十是$4\\times10=40$，还有$2$个一。所以，$42=40+2$。", answer: "$40+2=42$", choices: ["$40+2=42$", "$4+2=6$", "$40+20=60$"], visualNumbers: [42], number: 42, visualType: "place-value" },
        { difficulty: "easy", title: "数字5的数值", question: "$58$中数字$5$表示多少？", explanation: "$5$在十位上，表示$5$个十，也就是$50$。", answer: "$50$", choices: ["$5$", "$50$", "$58$"], visualNumbers: [58], number: 58, visualType: "place-value" },
        { difficulty: "medium", title: "个位是0", question: "$70$由几个十和几个一组成？", explanation: "十位是$7$，个位是$0$。所以，$70=7$个十$+0$个一。", answer: "$7$个十和$0$个一", choices: ["$7$个十和$0$个一", "$0$个十和$7$个一", "$70$个十"], visualNumbers: [70], number: 70, visualType: "place-value" },
        { difficulty: "medium", title: "数字4的数值", question: "$94$中数字$4$表示多少？", explanation: "$4$在个位上，所以它表示$4$个一。", answer: "$4$", choices: ["$4$", "$40$", "$94$"], visualNumbers: [94], number: 94, visualType: "place-value" },
        { difficulty: "hard", title: "十个十", question: "$100$等于几个十？", explanation: "一个十是$10$，十个十就是$10\\times10=100$。", answer: "$10$个十", choices: ["$1$个十", "$10$个十", "$100$个十"], visualNumbers: [100], number: 100, visualType: "place-value" },
      ],
    },
    "k2-compare-100": {
      title: "比较100以内的数",
      subtitle: "当数字小侦探：先比较十位，再比较个位！",
      highlightTerm: "比较数的大小",
      summary: "就是判断哪个数更大、更小或相等。先比较十位；如果十位相同，再比较个位。$>$表示大于，$<$表示小于，$=$表示等于。",
      stepsTitle: "比较数字的步骤",
      steps: ["观察两个数的十位。", "十位数字较大的数比较大。", "如果十位相同，就比较个位。", "选择正确的符号：$<$、$>$或$=$。"],
      quote: "从左边开始看！十位常常一下子就能告诉你谁更大。",
      visualLabel: "两个数字在数轴跑道上比赛",
      activityTitle: "游戏：谁最大？",
      activityDescription: "帮皮可选对符号，让数字选手顺利到达终点。",
      activityPrompt: "选择正确的比较符号。",
      examples: [
        { difficulty: "easy", title: "比较37和73", question: "填一填：$37\\;\\square\\;73$。", explanation: "$37$的十位是$3$，$73$的十位是$7$。因为$3<7$，所以$37<73$。", answer: "$<$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [37, 73], number: 73, visualType: "compare" },
        { difficulty: "easy", title: "比较62和26", question: "$62\\;\\square\\;26$应填入……", explanation: "$62$有$6$个十，$26$有$2$个十。因为$6>2$，所以$62>26$。", answer: "$>$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [62, 26], number: 62, visualType: "compare" },
        { difficulty: "medium", title: "相同的数", question: "填一填：$48\\;\\square\\;48$。", explanation: "两个数都有$4$个十和$8$个一，所以使用等号。", answer: "$=$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [48, 48], number: 48, visualType: "compare" },
        { difficulty: "medium", title: "十位相同", question: "填一填：$59\\;\\square\\;56$。", explanation: "十位都是$5$。比较个位：$9>6$，所以$59>56$。", answer: "$>$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [59, 56], number: 59, visualType: "compare" },
        { difficulty: "hard", title: "接近一百", question: "填一填：$90\\;\\square\\;89$。", explanation: "$90$有$9$个十，$89$有$8$个十。因此，$90$比$89$大。", answer: "$>$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [90, 89], number: 90, visualType: "compare" },
      ],
    },
    "k2-order-patterns-100": {
      title: "数的排序和规律",
      subtitle: "跟着数字脚印找规律，再把数字排整齐！",
      highlightTerm: "数的顺序和规律",
      summary: "帮助我们发现一组数字的规则。数字可以从小到大或从大到小排列。找规律时，观察数字是否每次增加$2$、$5$或$10$。",
      stepsTitle: "寻找顺序和规律的方法",
      steps: ["观察已经出现的数字。", "找出相邻数字之间的变化。", "按照相同的规则继续排列。", "排序时，逐个比较数字的大小。"],
      quote: "规律$21, 23, 25, \\ldots$是每次增加$2$。",
      visualLabel: "数字卡沿数轴按规律跳跃",
      activityTitle: "游戏：追踪数字规律",
      activityDescription: "和皮可沿着星星路线前进，选出合适的数字或顺序。",
      activityPrompt: "找出正确的数字或顺序。",
      examples: [
        { difficulty: "easy", title: "每次跳两个", question: "补全规律：$21, 23, 25, \\square$。", explanation: "每次加$2$：$21, 23, 25$，接着$25+2=27$。", answer: "$27$", choices: ["$26$", "$27$", "$28$"], visualNumbers: [21, 23, 25], number: 27, visualType: "sequence" },
        { difficulty: "easy", title: "每次跳五个", question: "$40, 45, 50, \\square$后面的数是……", explanation: "每次增加$5$，所以$50+5=55$。", answer: "$55$", choices: ["$54$", "$55$", "$60$"], visualNumbers: [40, 45, 50], number: 55, visualType: "sequence" },
        { difficulty: "medium", title: "十位递增", question: "补全规律：$9, 19, 29, \\square$。", explanation: "每次增加$10$。$29$后面是$29+10=39$。", answer: "$39$", choices: ["$30$", "$38$", "$39$"], visualNumbers: [9, 19, 29], number: 39, visualType: "sequence" },
        { difficulty: "medium", title: "从小到大", question: "把$34, 43, 30$从小到大排列。", explanation: "$30$最小，然后是$34$，最后是$43$。顺序为$30, 34, 43$。", answer: "$30, 34, 43$", choices: ["$30, 34, 43$", "$43, 34, 30$", "$34, 30, 43$"], visualNumbers: [34, 43, 30], number: 34, visualType: "order" },
        { difficulty: "hard", title: "从大到小", question: "把$72, 27, 70$从大到小排列。", explanation: "$72$和$70$都有$7$个十，$27$只有$2$个十。比较$72$和$70$的个位，$2>0$，所以顺序是$72, 70, 27$。", answer: "$72, 70, 27$", choices: ["$27, 70, 72$", "$72, 70, 27$", "$70, 72, 27$"], visualNumbers: [72, 27, 70], number: 72, visualType: "order" },
      ],
    },
  },
};

const ru: Translation = {
  lessons: {
    "k2-read-write-100": {
      title: "Чтение и запись чисел до 100",
      subtitle: "Прочитай название числа и найди подходящую запись цифрами.",
      highlightTerm: "Запись числа",
      summary: "показывает количество с помощью цифр. Двузначное число читают сначала по десяткам, затем по единицам. Например, $58$ — это пятьдесят восемь, а $100$ — сто.",
      stepsTitle: "Как читать и записывать числа",
      steps: ["Посмотри на цифру десятков слева.", "Назови количество десятков.", "Затем прочитай цифру единиц справа.", "Проверь, соответствует ли запись названию числа."],
      quote: "Порядок цифр важен: $36$ — это тридцать шесть, а не шестьдесят три.",
      visualLabel: "Карточки с названиями чисел и цифрами",
      activityTitle: "Миссия: числовая почта",
      activityDescription: "Помоги роботу Пико доставить каждое название числа в подходящий числовой домик.",
      activityPrompt: "Выбери запись, подходящую к названию числа.",
      examples: [
        { difficulty: "easy", title: "Двадцать четыре", question: "Число «двадцать четыре» записывается так: ....", explanation: "Двадцать — это $20$, а четыре — $4$. Значит, $20+4=24$.", answer: "$24$", choices: ["$24$", "$42$", "$20$"], visualNumbers: [24], number: 24, visualType: "number-name", writtenNumber: "двадцать четыре" },
        { difficulty: "easy", title: "Сорок", question: "Как записать число «сорок» цифрами?", explanation: "Сорок — это $4$ десятка и ни одной единицы. Записываем $40$.", answer: "$40$", choices: ["$4$", "$40$", "$44$"], visualNumbers: [40], number: 40, visualType: "number-name", writtenNumber: "сорок" },
        { difficulty: "medium", title: "Пятьдесят восемь", question: "Выбери запись числа «пятьдесят восемь».", explanation: "Пятьдесят записывается как $50$, затем добавляем $8$ единиц: $50+8=58$.", answer: "$58$", choices: ["$85$", "$50$", "$58$"], visualNumbers: [58], number: 58, visualType: "number-name", writtenNumber: "пятьдесят восемь" },
        { difficulty: "medium", title: "Семьдесят три", question: "Число $73$ читается как ....", explanation: "Цифра $7$ в разряде десятков означает семьдесят, а $3$ — три единицы. Получается семьдесят три.", answer: "семьдесят три", choices: ["тридцать семь", "семьдесят три", "семьдесят"], visualNumbers: [73], number: 73, visualType: "number-name", writtenNumber: "семьдесят три" },
        { difficulty: "hard", title: "Сто", question: "Число «сто» записывается так: ....", explanation: "После цифры $1$ записываем два нуля. Получаем $100$.", answer: "$100$", choices: ["$10$", "$90$", "$100$"], visualNumbers: [100], number: 100, visualType: "number-name", writtenNumber: "сто" },
      ],
    },
    "k2-place-value-100": {
      title: "Разряды десятков и единиц",
      subtitle: "Разложи число на десятки и единицы, как волшебные детали!",
      highlightTerm: "Разрядное значение",
      summary: "зависит от места цифры. В числе $42$ цифра $4$ стоит в разряде десятков и означает $40$, а цифра $2$ означает $2$ единицы.",
      stepsTitle: "Как разложить число",
      steps: ["Найди цифру в разряде десятков.", "Умножь её на $10$.", "Прочитай цифру единиц.", "Сложи значения, чтобы получить исходное число."],
      quote: "Одна и та же цифра может иметь разные значения. В числе $55$ первая $5$ означает $50$, а вторая — $5$.",
      visualLabel: "Палочки-десятки и фишки-единицы составляют число",
      activityTitle: "Игра: построим числовую башню",
      activityDescription: "Складывай палочки-десятки и фишки-единицы, чтобы помочь Пико починить башню.",
      activityPrompt: "Посчитай десятки или единицы и выбери ответ.",
      examples: [
        { difficulty: "easy", title: "Разложи 42", question: "Число $42$ в разложенном виде — это ....", explanation: "$4$ десятка равны $4\\times10=40$, ещё есть $2$ единицы. Значит, $42=40+2$.", answer: "$40+2=42$", choices: ["$40+2=42$", "$4+2=6$", "$40+20=60$"], visualNumbers: [42], number: 42, visualType: "place-value" },
        { difficulty: "easy", title: "Значение цифры 5", question: "Какое значение у цифры $5$ в числе $58$?", explanation: "$5$ стоит в разряде десятков. Это $5$ десятков, то есть $50$.", answer: "$50$", choices: ["$5$", "$50$", "$58$"], visualNumbers: [58], number: 58, visualType: "place-value" },
        { difficulty: "medium", title: "Без единиц", question: "Сколько десятков и единиц в числе $70$?", explanation: "В разряде десятков стоит $7$, а в разряде единиц — $0$. Значит, $70=7$ десятков и $0$ единиц.", answer: "$7$ десятков и $0$ единиц", choices: ["$7$ десятков и $0$ единиц", "$0$ десятков и $7$ единиц", "$70$ десятков"], visualNumbers: [70], number: 70, visualType: "place-value" },
        { difficulty: "medium", title: "Значение цифры 4", question: "Какое значение у цифры $4$ в числе $94$?", explanation: "$4$ стоит в разряде единиц, поэтому её значение — $4$.", answer: "$4$", choices: ["$4$", "$40$", "$94$"], visualNumbers: [94], number: 94, visualType: "place-value" },
        { difficulty: "hard", title: "Десять десятков", question: "Сколько десятков составляют число $100$?", explanation: "Один десяток — это $10$. Десять десятков: $10\\times10=100$.", answer: "$10$ десятков", choices: ["$1$ десяток", "$10$ десятков", "$100$ десятков"], visualNumbers: [100], number: 100, visualType: "place-value" },
      ],
    },
    "k2-compare-100": {
      title: "Сравнение чисел до 100",
      subtitle: "Стань числовым детективом: сравни десятки, затем единицы!",
      highlightTerm: "Сравнение чисел",
      summary: "помогает узнать, какое число больше, меньше или равно другому. Сначала сравни десятки. Если они одинаковые, сравни единицы. Знак $>$ означает «больше», $<$ — «меньше», а $=$ — «равно».",
      stepsTitle: "Как сравнивать числа",
      steps: ["Посмотри на цифры десятков.", "Число с большим количеством десятков больше.", "Если десятки одинаковые, сравни единицы.", "Выбери подходящий знак: $<$, $>$ или $=$."],
      quote: "Начинай слева! Десятки часто сразу подсказывают победителя.",
      visualLabel: "Два числа соревнуются на числовой дорожке",
      activityTitle: "Игра: какое число больше?",
      activityDescription: "Помоги Пико выбрать знак, чтобы бегуны-числа добрались до финиша.",
      activityPrompt: "Выбери правильный знак сравнения.",
      examples: [
        { difficulty: "easy", title: "Сравни 37 и 73", question: "Вставь знак: $37\\;\\square\\;73$.", explanation: "В числе $37$ — $3$ десятка, а в числе $73$ — $7$. Так как $3<7$, получаем $37<73$.", answer: "$<$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [37, 73], number: 73, visualType: "compare" },
        { difficulty: "easy", title: "Сравни 62 и 26", question: "Для $62\\;\\square\\;26$ подходит знак ....", explanation: "В $62$ — $6$ десятков, а в $26$ — $2$. Так как $6>2$, получаем $62>26$.", answer: "$>$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [62, 26], number: 62, visualType: "compare" },
        { difficulty: "medium", title: "Одинаковые числа", question: "Вставь знак: $48\\;\\square\\;48$.", explanation: "В обоих числах по $4$ десятка и $8$ единиц. Используем знак равенства.", answer: "$=$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [48, 48], number: 48, visualType: "compare" },
        { difficulty: "medium", title: "Десятки совпадают", question: "Вставь знак: $59\\;\\square\\;56$.", explanation: "В обоих числах по $5$ десятков. Сравним единицы: $9>6$, значит, $59>56$.", answer: "$>$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [59, 56], number: 59, visualType: "compare" },
        { difficulty: "hard", title: "Рядом со ста", question: "Вставь знак: $90\\;\\square\\;89$.", explanation: "В $90$ — $9$ десятков, а в $89$ — $8$. Поэтому $90$ больше $89$.", answer: "$>$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [90, 89], number: 90, visualType: "compare" },
      ],
    },
    "k2-order-patterns-100": {
      title: "Порядок чисел и числовые закономерности",
      subtitle: "Иди по следам, найди закономерность и расставь числа!",
      highlightTerm: "Порядок и закономерность",
      summary: "помогают увидеть правило в ряду чисел. Числа можно расположить от меньшего к большему или наоборот. В закономерности ищи повторяющееся изменение, например прибавление $2$, $5$ или $10$.",
      stepsTitle: "Как находить порядок и закономерность",
      steps: ["Посмотри на уже показанные числа.", "Найди, как меняется число на каждом шаге.", "Продолжи ряд по тому же правилу.", "При упорядочивании сравнивай числа по очереди."],
      quote: "В ряду $21, 23, 25, \\ldots$ каждый раз прибавляют $2$.",
      visualLabel: "Карточки прыгают по числовой прямой по правилу",
      activityTitle: "Игра: погоня за закономерностью",
      activityDescription: "Следуй за звёздочками вместе с Пико и выбери число или верный порядок.",
      activityPrompt: "Найди правильное число или порядок.",
      examples: [
        { difficulty: "easy", title: "Шагаем по два", question: "Продолжи ряд: $21, 23, 25, \\square$.", explanation: "Каждый раз прибавляем $2$: после $21, 23, 25$ идёт $25+2=27$.", answer: "$27$", choices: ["$26$", "$27$", "$28$"], visualNumbers: [21, 23, 25], number: 27, visualType: "sequence" },
        { difficulty: "easy", title: "Шагаем по пять", question: "Следующее число в ряду $40, 45, 50, \\square$ — ....", explanation: "Каждый раз число увеличивается на $5$. Значит, $50+5=55$.", answer: "$55$", choices: ["$54$", "$55$", "$60$"], visualNumbers: [40, 45, 50], number: 55, visualType: "sequence" },
        { difficulty: "medium", title: "Десятки растут", question: "Продолжи ряд: $9, 19, 29, \\square$.", explanation: "Каждый раз прибавляется $10$. После $29$ будет $29+10=39$.", answer: "$39$", choices: ["$30$", "$38$", "$39$"], visualNumbers: [9, 19, 29], number: 39, visualType: "sequence" },
        { difficulty: "medium", title: "От меньшего к большему", question: "Расположи $34, 43, 30$ от меньшего к большему.", explanation: "Сначала $30$, затем $34$, потом $43$. Получаем $30, 34, 43$.", answer: "$30, 34, 43$", choices: ["$30, 34, 43$", "$43, 34, 30$", "$34, 30, 43$"], visualNumbers: [34, 43, 30], number: 34, visualType: "order" },
        { difficulty: "hard", title: "От большего к меньшему", question: "Расположи $72, 27, 70$ от большего к меньшему.", explanation: "В $72$ и $70$ по $7$ десятков, а в $27$ — $2$. У $72$ единиц больше, чем у $70$, поэтому порядок: $72, 70, 27$.", answer: "$72, 70, 27$", choices: ["$27, 70, 72$", "$72, 70, 27$", "$70, 72, 27$"], visualNumbers: [72, 27, 70], number: 72, visualType: "order" },
      ],
    },
  },
};

export const SD_GRADE_2_NUMBERS_TRANSLATIONS = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, Translation>;
