import type { Language } from "@/contexts/LanguageContext";

export type Grade2NumbersTo1000LessonId =
  | "k2-read-write-1000"
  | "k2-place-value-1000"
  | "k2-compare-order-1000"
  | "k2-add-subtract-1000";

type Difficulty = "easy" | "medium" | "hard";
type VisualType = "number-name" | "place-value" | "compare" | "operation";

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
  operation?: "add" | "subtract";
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

type LessonSet = { lessons: Record<Grade2NumbersTo1000LessonId, Lesson> };

const id = {
  lessons: {
    "k2-read-write-1000": {
      title: "Membilang, Membaca, dan Menulis Bilangan sampai 1.000",
      subtitle: "Kenali ratusan, puluhan, dan satuan untuk membaca bilangan dengan mantap.",
      highlightTerm: "Bilangan cacah",
      summary: "adalah bilangan yang dimulai dari $0$ dan bertambah satu demi satu. Untuk membaca bilangan tiga angka, sebut ratusan, puluhan, lalu satuannya. Contohnya, $245$ dibaca dua ratus empat puluh lima.",
      stepsTitle: "Cara membaca dan menulis bilangan",
      steps: [
        "Periksa angka ratusan yang paling kiri.",
        "Lanjutkan dengan angka puluhan.",
        "Sebutkan angka satuan di bagian akhir.",
        "Tulis lambang bilangan dengan urutan ratusan, puluhan, satuan.",
      ],
      quote: "Jangan lupakan angka nol di tengah. Bilangan $308$ dibaca tiga ratus delapan.",
      visualLabel: "Kartu nama bilangan dan angka sampai seribu",
      activityTitle: "Misi: Kurir Angka 1.000",
      activityDescription: "Bantu Piko mengantar nama bilangan ke rumah angka yang cocok. Perhatikan tiap tempat nilainya!",
      activityPrompt: "Pilih lambang bilangan atau nama bilangan yang tepat.",
      examples: [
        { difficulty: "easy", title: "Seratus satu", question: "Lambang bilangan untuk “seratus satu” adalah ....", explanation: "Satu ratus ditulis $100$, lalu tambahkan $1$ satuan. Jadi, lambangnya $101$.", answer: "$101$", choices: ["$101$", "$110$", "$100$"], visualNumbers: [101], number: 101, visualType: "number-name", writtenNumber: "seratus satu" },
        { difficulty: "easy", title: "Dua ratus empat puluh lima", question: "Bagaimana membaca bilangan $245$?", explanation: "Angka $2$ menunjukkan dua ratus, $4$ menunjukkan empat puluh, dan $5$ menunjukkan lima. Bilangan itu dibaca dua ratus empat puluh lima.", answer: "dua ratus empat puluh lima", choices: ["dua ratus lima puluh empat", "dua ratus empat puluh lima", "empat ratus dua puluh lima"], visualNumbers: [245], number: 245, visualType: "number-name", writtenNumber: "dua ratus empat puluh lima" },
        { difficulty: "medium", title: "Ratusan dengan nol di tengah", question: "Lambang bilangan untuk “tiga ratus delapan” adalah ....", explanation: "Tiga ratus berarti $300$. Tidak ada puluhan, jadi tempat puluhan ditulis $0$. Tambahkan $8$ satuan: $300+0+8=308$.", answer: "$308$", choices: ["$380$", "$308$", "$38$"], visualNumbers: [308], number: 308, visualType: "number-name", writtenNumber: "tiga ratus delapan" },
        { difficulty: "medium", title: "Enam ratus tujuh puluh", question: "Nama bilangan $670$ adalah ....", explanation: "Angka $6$ pada ratusan dibaca enam ratus, angka $7$ pada puluhan dibaca tujuh puluh, dan satuannya $0$. Jadi, namanya enam ratus tujuh puluh.", answer: "enam ratus tujuh puluh", choices: ["enam ratus tujuh", "enam ratus tujuh puluh", "tujuh ratus enam puluh"], visualNumbers: [670], number: 670, visualType: "number-name", writtenNumber: "enam ratus tujuh puluh" },
        { difficulty: "hard", title: "Bilangan seribu", question: "Lambang bilangan untuk “seribu” adalah ....", explanation: "Seribu adalah sepuluh kelompok seratus. Lambang bilangannya ditulis $1.000$.", answer: "$1.000$", choices: ["$100$", "$1.000$", "$10.000$"], visualNumbers: [1000], number: 1000, visualType: "number-name", writtenNumber: "seribu" },
      ],
    },
    "k2-place-value-1000": {
      title: "Nilai Tempat Ratusan, Puluhan, dan Satuan",
      subtitle: "Bongkar bilangan menjadi tiga kelompok nilai tempat.",
      highlightTerm: "Nilai tempat",
      summary: "menunjukkan nilai angka berdasarkan posisinya. Pada $352$, angka $3$ bernilai $300$, angka $5$ bernilai $50$, dan angka $2$ bernilai $2$. Jadi, $352=300+50+2$.",
      stepsTitle: "Langkah mengurai bilangan",
      steps: [
        "Lihat angka pada tempat ratusan.",
        "Tentukan nilai angka puluhan.",
        "Periksa angka satuan.",
        "Jumlahkan nilai tempat untuk membentuk bilangan semula.",
      ],
      quote: "Angka $0$ tetap punya tugas: pada $407$, angka nol menandakan tidak ada puluhan.",
      visualLabel: "Balok ratusan, batang puluhan, dan keping satuan",
      activityTitle: "Permainan: Menara Nilai Tempat",
      activityDescription: "Bantu Piko menyusun balok ratusan, batang puluhan, dan keping satuan menjadi angka yang diminta!",
      activityPrompt: "Hitung nilai tempat atau pilih bentuk uraian yang benar.",
      examples: [
        { difficulty: "easy", title: "Ratusan pada 352", question: "Ada berapa ratusan pada bilangan $352$?", explanation: "Angka pada tempat ratusan adalah $3$. Artinya ada $3$ ratusan, yang nilainya $300$.", answer: "$3$ ratusan", choices: ["$3$ ratusan", "$5$ ratusan", "$2$ ratusan"], visualNumbers: [352], number: 352, visualType: "place-value" },
        { difficulty: "easy", title: "Puluhan pada 407", question: "Berapa angka puluhan pada bilangan $407$?", explanation: "Tempat puluhan berada di tengah. Pada $407$, angka di tempat itu adalah $0$.", answer: "$0$", choices: ["$0$", "$4$", "$7$"], visualNumbers: [407], number: 407, visualType: "place-value" },
        { difficulty: "medium", title: "Bentuk uraian 580", question: "Bentuk uraian yang benar untuk $580$ adalah ....", explanation: "$580$ terdiri dari $5$ ratusan, $8$ puluhan, dan $0$ satuan. Jadi, $580=500+80+0$.", answer: "$500+80+0=580$", choices: ["$500+80+0=580$", "$50+8=58$", "$500+8=508$"], visualNumbers: [580], number: 580, visualType: "place-value" },
        { difficulty: "medium", title: "Nilai angka 3 pada 936", question: "Berapa nilai angka $3$ pada bilangan $936$?", explanation: "Angka $3$ berada di tempat puluhan. Nilainya adalah $3$ puluhan, yaitu $30$.", answer: "$30$", choices: ["$3$", "$30$", "$300$"], visualNumbers: [936], number: 936, visualType: "place-value" },
        { difficulty: "hard", title: "Sepuluh ratusan", question: "Bilangan $1.000$ sama dengan berapa ratusan?", explanation: "Satu ratusan bernilai $100$. Sepuluh ratusan adalah $10\\times100=1.000$.", answer: "$10$ ratusan", choices: ["$1$ ratusan", "$10$ ratusan", "$100$ ratusan"], visualNumbers: [1000], number: 1000, visualType: "place-value" },
      ],
    },
    "k2-compare-order-1000": {
      title: "Membandingkan dan Mengurutkan Bilangan sampai 1.000",
      subtitle: "Bandingkan ratusan dulu, lalu puluhan, kemudian satuan.",
      highlightTerm: "Membandingkan dan mengurutkan",
      summary: "bilangan membantu kita menentukan mana yang lebih besar atau kecil. Bandingkan angka ratusan terlebih dahulu. Jika sama, periksa puluhan, lalu satuannya. Setelah itu, susun bilangan dari kecil ke besar atau sebaliknya.",
      stepsTitle: "Strategi membandingkan dan mengurutkan",
      steps: [
        "Bandingkan angka ratusan pada setiap bilangan.",
        "Jika ratusannya sama, bandingkan puluhan.",
        "Jika puluhan juga sama, periksa satuan.",
        "Susun bilangan sesuai urutan yang diminta.",
      ],
      quote: "Lihat dari kiri ke kanan. Nilai tempat terbesar memberi petunjuk pertama.",
      visualLabel: "Kartu angka berlomba di garis bilangan sampai seribu",
      activityTitle: "Permainan: Balapan Angka Besar",
      activityDescription: "Pilih angka yang tepat dan bantu Piko mengurutkan para pelari sampai garis finis!",
      activityPrompt: "Pilih perbandingan atau urutan bilangan yang benar.",
      examples: [
        { difficulty: "easy", title: "Bandingkan 389 dan 398", question: "Lengkapi: $389\\;\\square\\;398$.", explanation: "Ratusannya sama-sama $3$. Puluhan pada $389$ adalah $8$, sedangkan pada $398$ adalah $9$. Karena $8<9$, maka $389<398$.", answer: "$<$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [389, 398], number: 398, visualType: "compare" },
        { difficulty: "easy", title: "Bandingkan 560 dan 506", question: "Tanda yang tepat untuk $560\\;\\square\\;506$ adalah ....", explanation: "Ratusannya sama-sama $5$. Bandingkan puluhan: $6>0$, jadi $560>506$.", answer: "$>$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [560, 506], number: 560, visualType: "compare" },
        { difficulty: "medium", title: "Bilangan yang sama", question: "Lengkapi: $707\\;\\square\\;707$.", explanation: "Kedua bilangan memiliki ratusan, puluhan, dan satuan yang sama. Jadi gunakan tanda sama dengan.", answer: "$=$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [707, 707], number: 707, visualType: "compare" },
        { difficulty: "medium", title: "Urut dari yang terkecil", question: "Urutkan $128, 821, 218$ dari yang terkecil.", explanation: "$128$ dan $218$ memiliki ratusan lebih kecil daripada $821$. Di antara keduanya, $128<218$. Urutannya $128, 218, 821$.", answer: "$128, 218, 821$", choices: ["$128, 218, 821$", "$821, 218, 128$", "$128, 821, 218$"], visualNumbers: [128, 821, 218], number: 218, visualType: "compare" },
        { difficulty: "hard", title: "Urut dari yang terbesar", question: "Urutkan $950, 905, 590$ dari yang terbesar.", explanation: "$950$ dan $905$ lebih besar daripada $590$ karena memiliki $9$ ratusan. Bandingkan puluhan pada $950$ dan $905$: $5>0$. Jadi urutannya $950, 905, 590$.", answer: "$950, 905, 590$", choices: ["$950, 905, 590$", "$590, 905, 950$", "$905, 950, 590$"], visualNumbers: [950, 905, 590], number: 950, visualType: "compare" },
      ],
    },
    "k2-add-subtract-1000": {
      title: "Penjumlahan dan Pengurangan Sederhana sampai 1.000",
      subtitle: "Gabungkan atau ambil ratusan, puluhan, dan satuan dengan teliti.",
      highlightTerm: "Operasi hitung",
      summary: "penjumlahan menggabungkan dua bilangan, sedangkan pengurangan mencari selisih atau sisa. Perhatikan nilai tempat agar ratusan, puluhan, dan satuan tetap sejajar.",
      stepsTitle: "Cara menghitung dengan nilai tempat",
      steps: [
        "Tentukan apakah soal meminta menjumlahkan atau mengurangkan.",
        "Sejajarkan ratusan, puluhan, dan satuan.",
        "Hitung sesuai operasi yang dipilih.",
        "Periksa apakah hasilnya masuk akal.",
      ],
      quote: "Periksa kembali dengan operasi kebalikan: penjumlahan dapat dicek menggunakan pengurangan.",
      visualLabel: "Ratusan, puluhan, dan satuan bergerak mengikuti operasi",
      activityTitle: "Permainan: Misi Hitung Piko",
      activityDescription: "Bantu Piko menambah atau mengambil balok. Pilih hasil yang tepat untuk menyelesaikan misinya!",
      activityPrompt: "Pilih hasil penjumlahan atau pengurangan yang benar.",
      examples: [
        { difficulty: "easy", title: "Gabungkan dua bilangan", question: "Hitung $234+125$.", explanation: "Jumlahkan setiap nilai tempat: ratusan $200+100=300$, puluhan $30+20=50$, satuan $4+5=9$. Jadi, $300+50+9=359$.", answer: "$359$", choices: ["$359$", "$369$", "$349$"], visualNumbers: [234, 125], number: 359, visualType: "operation", operation: "add" },
        { difficulty: "easy", title: "Kurangi ratusan dan puluhan", question: "Hitung $421-120$.", explanation: "Kurangi sesuai nilai tempat: ratusan $400-100=300$, puluhan $20-20=0$, satuan $1-0=1$. Hasilnya $301$.", answer: "$301$", choices: ["$301$", "$311$", "$201$"], visualNumbers: [421, 120], number: 301, visualType: "operation", operation: "subtract" },
        { difficulty: "medium", title: "Penjumlahan dengan satuan", question: "Berapakah hasil $328+47$?", explanation: "Uraikan $47$ menjadi $40+7$. Hitung $328+40=368$, lalu $368+7=375$.", answer: "$375$", choices: ["$375$", "$365$", "$385$"], visualNumbers: [328, 47], number: 375, visualType: "operation", operation: "add" },
        { difficulty: "medium", title: "Pengurangan bertahap", question: "Selesaikan $640-215$.", explanation: "Kurangi $200$ dahulu: $640-200=440$. Lalu kurangi $15$: $440-10=430$ dan $430-5=425$.", answer: "$425$", choices: ["$425$", "$435$", "$415$"], visualNumbers: [640, 215], number: 425, visualType: "operation", operation: "subtract" },
        { difficulty: "hard", title: "Menuju delapan ratus", question: "Hitung $475+325$.", explanation: "Jumlahkan ratusan $400+300=700$, puluhan $70+20=90$, dan satuan $5+5=10$. Jadi $700+90+10=800$.", answer: "$800$", choices: ["$800$", "$790$", "$810$"], visualNumbers: [475, 325], number: 800, visualType: "operation", operation: "add" },
      ],
    },
  },
} satisfies LessonSet;

type Translation = typeof id;

const en: Translation = {
  lessons: {
    "k2-read-write-1000": {
      title: "Counting, Reading, and Writing Numbers to 1,000",
      subtitle: "Use hundreds, tens, and ones to read numbers with confidence.",
      highlightTerm: "Whole numbers",
      summary: "start at $0$ and increase one at a time. To read a three-digit number, say the hundreds, then tens, then ones. For example, $245$ is read as two hundred forty-five.",
      stepsTitle: "How to read and write numbers",
      steps: ["Check the hundreds digit on the left.", "Continue with the tens digit.", "Say the ones digit last.", "Write the numeral in hundreds, tens, and ones order."],
      quote: "Do not skip a zero in the middle. $308$ is read as three hundred eight.",
      visualLabel: "Number-name and numeral cards up to one thousand",
      activityTitle: "Mission: Number Courier 1,000",
      activityDescription: "Help Piko deliver each number name to the matching number house. Check every place value!",
      activityPrompt: "Choose the correct numeral or number name.",
      examples: [
        { difficulty: "easy", title: "One hundred one", question: "The numeral for “one hundred one” is ....", explanation: "One hundred is $100$, then add $1$ one. The numeral is $101$.", answer: "$101$", choices: ["$101$", "$110$", "$100$"], visualNumbers: [101], number: 101, visualType: "number-name", writtenNumber: "one hundred one" },
        { difficulty: "easy", title: "Two hundred forty-five", question: "How do you read $245$?", explanation: "The $2$ means two hundred, the $4$ means forty, and the $5$ means five. Read it as two hundred forty-five.", answer: "two hundred forty-five", choices: ["two hundred fifty-four", "two hundred forty-five", "four hundred twenty-five"], visualNumbers: [245], number: 245, visualType: "number-name", writtenNumber: "two hundred forty-five" },
        { difficulty: "medium", title: "A zero in the middle", question: "The numeral for “three hundred eight” is ....", explanation: "Three hundred is $300$. There are no tens, so the tens place is $0$. Add $8$ ones: $300+0+8=308$.", answer: "$308$", choices: ["$380$", "$308$", "$38$"], visualNumbers: [308], number: 308, visualType: "number-name", writtenNumber: "three hundred eight" },
        { difficulty: "medium", title: "Six hundred seventy", question: "The number name for $670$ is ....", explanation: "The $6$ means six hundred, the $7$ means seventy, and there are $0$ ones. The name is six hundred seventy.", answer: "six hundred seventy", choices: ["six hundred seven", "six hundred seventy", "seven hundred sixty"], visualNumbers: [670], number: 670, visualType: "number-name", writtenNumber: "six hundred seventy" },
        { difficulty: "hard", title: "One thousand", question: "The numeral for “one thousand” is ....", explanation: "One thousand is ten groups of one hundred. It is written as $1,000$.", answer: "$1,000$", choices: ["$100$", "$1,000$", "$10,000$"], visualNumbers: [1000], number: 1000, visualType: "number-name", writtenNumber: "one thousand" },
      ],
    },
    "k2-place-value-1000": {
      title: "Place Value: Hundreds, Tens, and Ones",
      subtitle: "Take a number apart into three place-value groups.",
      highlightTerm: "Place value",
      summary: "shows the value of a digit based on its position. In $352$, the $3$ is worth $300$, the $5$ is worth $50$, and the $2$ is worth $2$. So, $352=300+50+2$.",
      stepsTitle: "How to break apart a number",
      steps: ["Look at the hundreds digit.", "Find the value of the tens digit.", "Check the ones digit.", "Add the place values to make the original number."],
      quote: "Zero has a job too: in $407$, it shows that there are no tens.",
      visualLabel: "Hundreds blocks, tens rods, and ones counters",
      activityTitle: "Game: Place-Value Tower",
      activityDescription: "Help Piko stack hundreds blocks, tens rods, and ones counters to build the number!",
      activityPrompt: "Count a place value or choose the correct expanded form.",
      examples: [
        { difficulty: "easy", title: "Hundreds in 352", question: "How many hundreds are in $352$?", explanation: "The hundreds digit is $3$. That means there are $3$ hundreds, worth $300$.", answer: "$3$ hundreds", choices: ["$3$ hundreds", "$5$ hundreds", "$2$ hundreds"], visualNumbers: [352], number: 352, visualType: "place-value" },
        { difficulty: "easy", title: "Tens in 407", question: "What is the tens digit in $407$?", explanation: "The tens place is in the middle. The digit there in $407$ is $0$.", answer: "$0$", choices: ["$0$", "$4$", "$7$"], visualNumbers: [407], number: 407, visualType: "place-value" },
        { difficulty: "medium", title: "Expanded form of 580", question: "The expanded form of $580$ is ....", explanation: "$580$ has $5$ hundreds, $8$ tens, and $0$ ones. So, $580=500+80+0$.", answer: "$500+80+0=580$", choices: ["$500+80+0=580$", "$50+8=58$", "$500+8=508$"], visualNumbers: [580], number: 580, visualType: "place-value" },
        { difficulty: "medium", title: "The value of 3 in 936", question: "What is the value of the digit $3$ in $936$?", explanation: "The $3$ is in the tens place. Its value is $3$ tens, or $30$.", answer: "$30$", choices: ["$3$", "$30$", "$300$"], visualNumbers: [936], number: 936, visualType: "place-value" },
        { difficulty: "hard", title: "Ten hundreds", question: "How many hundreds are equal to $1,000$?", explanation: "One hundred is worth $100$. Ten hundreds are $10\\times100=1,000$.", answer: "$10$ hundreds", choices: ["$1$ hundred", "$10$ hundreds", "$100$ hundreds"], visualNumbers: [1000], number: 1000, visualType: "place-value" },
      ],
    },
    "k2-compare-order-1000": {
      title: "Comparing and Ordering Numbers to 1,000",
      subtitle: "Compare hundreds first, then tens, and finally ones.",
      highlightTerm: "Comparing and ordering",
      summary: "numbers helps us decide which is greater or smaller. Compare the hundreds first. If they match, check the tens, then the ones. After that, arrange the numbers from smallest to largest or the other way around.",
      stepsTitle: "A strategy for comparing and ordering",
      steps: ["Compare the hundreds digits.", "If they match, compare the tens.", "If the tens also match, check the ones.", "Arrange the numbers in the requested order."],
      quote: "Look from left to right. The largest place value gives the first clue.",
      visualLabel: "Number cards race on a number line to one thousand",
      activityTitle: "Game: Big Number Race",
      activityDescription: "Choose the right numbers and help Piko line up the runners at the finish!",
      activityPrompt: "Choose the correct comparison or number order.",
      examples: [
        { difficulty: "easy", title: "Compare 389 and 398", question: "Complete: $389\\;\\square\\;398$.", explanation: "Both have $3$ hundreds. The tens are $8$ in $389$ and $9$ in $398$. Since $8<9$, $389<398$.", answer: "$<$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [389, 398], number: 398, visualType: "compare" },
        { difficulty: "easy", title: "Compare 560 and 506", question: "The correct sign for $560\\;\\square\\;506$ is ....", explanation: "Both have $5$ hundreds. Compare the tens: $6>0$, so $560>506$.", answer: "$>$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [560, 506], number: 560, visualType: "compare" },
        { difficulty: "medium", title: "The same number", question: "Complete: $707\\;\\square\\;707$.", explanation: "Both numbers have the same hundreds, tens, and ones. Use the equal sign.", answer: "$=$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [707, 707], number: 707, visualType: "compare" },
        { difficulty: "medium", title: "Smallest to largest", question: "Order $128, 821, 218$ from smallest to largest.", explanation: "$128$ and $218$ have fewer hundreds than $821$. Between them, $128<218$. The order is $128, 218, 821$.", answer: "$128, 218, 821$", choices: ["$128, 218, 821$", "$821, 218, 128$", "$128, 821, 218$"], visualNumbers: [128, 821, 218], number: 218, visualType: "compare" },
        { difficulty: "hard", title: "Largest to smallest", question: "Order $950, 905, 590$ from largest to smallest.", explanation: "$950$ and $905$ are greater than $590$ because they have $9$ hundreds. Compare $950$ and $905$: $5>0$ tens. The order is $950, 905, 590$.", answer: "$950, 905, 590$", choices: ["$950, 905, 590$", "$590, 905, 950$", "$905, 950, 590$"], visualNumbers: [950, 905, 590], number: 950, visualType: "compare" },
      ],
    },
    "k2-add-subtract-1000": {
      title: "Simple Addition and Subtraction to 1,000",
      subtitle: "Join or take away hundreds, tens, and ones with care.",
      highlightTerm: "Operations",
      summary: "addition combines two numbers, while subtraction finds a difference or what is left. Line up hundreds, tens, and ones so each place value stays in its own column.",
      stepsTitle: "How to calculate by place value",
      steps: ["Decide whether the problem asks you to add or subtract.", "Line up hundreds, tens, and ones.", "Calculate using the chosen operation.", "Check that the result makes sense."],
      quote: "Check with the inverse operation: subtraction can help verify an addition.",
      visualLabel: "Hundreds, tens, and ones move with the operation",
      activityTitle: "Game: Piko's Number Mission",
      activityDescription: "Help Piko add or take away blocks. Choose the correct answer to finish the mission!",
      activityPrompt: "Choose the correct addition or subtraction result.",
      examples: [
        { difficulty: "easy", title: "Join two numbers", question: "Calculate $234+125$.", explanation: "Add each place value: hundreds $200+100=300$, tens $30+20=50$, ones $4+5=9$. So, $300+50+9=359$.", answer: "$359$", choices: ["$359$", "$369$", "$349$"], visualNumbers: [234, 125], number: 359, visualType: "operation", operation: "add" },
        { difficulty: "easy", title: "Subtract hundreds and tens", question: "Calculate $421-120$.", explanation: "Subtract by place value: hundreds $400-100=300$, tens $20-20=0$, ones $1-0=1$. The result is $301$.", answer: "$301$", choices: ["$301$", "$311$", "$201$"], visualNumbers: [421, 120], number: 301, visualType: "operation", operation: "subtract" },
        { difficulty: "medium", title: "Addition with ones", question: "What is $328+47$?", explanation: "Break $47$ into $40+7$. Calculate $328+40=368$, then $368+7=375$.", answer: "$375$", choices: ["$375$", "$365$", "$385$"], visualNumbers: [328, 47], number: 375, visualType: "operation", operation: "add" },
        { difficulty: "medium", title: "Subtract in steps", question: "Solve $640-215$.", explanation: "Subtract $200$ first: $640-200=440$. Then subtract $15$: $440-10=430$, and $430-5=425$.", answer: "$425$", choices: ["$425$", "$435$", "$415$"], visualNumbers: [640, 215], number: 425, visualType: "operation", operation: "subtract" },
        { difficulty: "hard", title: "On the way to eight hundred", question: "Calculate $475+325$.", explanation: "Add hundreds $400+300=700$, tens $70+20=90$, and ones $5+5=10$. So, $700+90+10=800$.", answer: "$800$", choices: ["$800$", "$790$", "$810$"], visualNumbers: [475, 325], number: 800, visualType: "operation", operation: "add" },
      ],
    },
  },
};

const msMY: Translation = {
  lessons: {
    "k2-read-write-1000": {
      title: "Membilang, Membaca dan Menulis Nombor hingga 1,000",
      subtitle: "Kenali ratus, puluh dan sa untuk membaca nombor dengan yakin.",
      highlightTerm: "Nombor bulat",
      summary: "bermula daripada $0$ dan bertambah satu demi satu. Untuk membaca nombor tiga digit, sebut ratus, kemudian puluh, diikuti sa. Contohnya, $245$ disebut dua ratus empat puluh lima.",
      stepsTitle: "Cara membaca dan menulis nombor",
      steps: ["Periksa digit ratus di sebelah kiri.", "Teruskan dengan digit puluh.", "Sebut digit sa pada akhir.", "Tulis angka mengikut susunan ratus, puluh dan sa."],
      quote: "Jangan abaikan sifar di tengah. $308$ disebut tiga ratus lapan.",
      visualLabel: "Kad nama nombor dan angka hingga seribu",
      activityTitle: "Misi: Penghantar Nombor 1,000",
      activityDescription: "Bantu Piko menghantar nama nombor ke rumah angka yang sepadan. Perhatikan setiap nilai tempat!",
      activityPrompt: "Pilih angka atau nama nombor yang betul.",
      examples: [
        { difficulty: "easy", title: "Seratus satu", question: "Angka bagi “seratus satu” ialah ....", explanation: "Seratus ditulis $100$, kemudian tambah $1$ sa. Jadi, angkanya $101$.", answer: "$101$", choices: ["$101$", "$110$", "$100$"], visualNumbers: [101], number: 101, visualType: "number-name", writtenNumber: "seratus satu" },
        { difficulty: "easy", title: "Dua ratus empat puluh lima", question: "Bagaimanakah membaca $245$?", explanation: "Angka $2$ bermaksud dua ratus, $4$ bermaksud empat puluh dan $5$ bermaksud lima. Namanya dua ratus empat puluh lima.", answer: "dua ratus empat puluh lima", choices: ["dua ratus lima puluh empat", "dua ratus empat puluh lima", "empat ratus dua puluh lima"], visualNumbers: [245], number: 245, visualType: "number-name", writtenNumber: "dua ratus empat puluh lima" },
        { difficulty: "medium", title: "Sifar di tengah", question: "Angka bagi “tiga ratus lapan” ialah ....", explanation: "Tiga ratus ialah $300$. Tiada puluh, jadi tempat puluh ialah $0$. Tambah $8$ sa: $300+0+8=308$.", answer: "$308$", choices: ["$380$", "$308$", "$38$"], visualNumbers: [308], number: 308, visualType: "number-name", writtenNumber: "tiga ratus lapan" },
        { difficulty: "medium", title: "Enam ratus tujuh puluh", question: "Nama bagi nombor $670$ ialah ....", explanation: "Angka $6$ bermaksud enam ratus, $7$ bermaksud tujuh puluh dan ada $0$ sa. Namanya enam ratus tujuh puluh.", answer: "enam ratus tujuh puluh", choices: ["enam ratus tujuh", "enam ratus tujuh puluh", "tujuh ratus enam puluh"], visualNumbers: [670], number: 670, visualType: "number-name", writtenNumber: "enam ratus tujuh puluh" },
        { difficulty: "hard", title: "Seribu", question: "Angka bagi “seribu” ialah ....", explanation: "Seribu ialah sepuluh kumpulan seratus. Angkanya ditulis $1,000$.", answer: "$1,000$", choices: ["$100$", "$1,000$", "$10,000$"], visualNumbers: [1000], number: 1000, visualType: "number-name", writtenNumber: "seribu" },
      ],
    },
    "k2-place-value-1000": {
      title: "Nilai Tempat Ratus, Puluh dan Sa",
      subtitle: "Pisahkan nombor kepada tiga kumpulan nilai tempat.",
      highlightTerm: "Nilai tempat",
      summary: "menunjukkan nilai digit berdasarkan kedudukannya. Dalam $352$, angka $3$ bernilai $300$, angka $5$ bernilai $50$ dan angka $2$ bernilai $2$. Jadi, $352=300+50+2$.",
      stepsTitle: "Langkah menguraikan nombor",
      steps: ["Lihat angka pada tempat ratus.", "Tentukan nilai angka puluh.", "Periksa angka sa.", "Jumlahkan nilai tempat untuk membentuk nombor asal."],
      quote: "Sifar juga penting: dalam $407$, sifar menunjukkan tiada puluh.",
      visualLabel: "Blok ratus, batang puluh dan keping sa",
      activityTitle: "Permainan: Menara Nilai Tempat",
      activityDescription: "Bantu Piko menyusun blok ratus, batang puluh dan keping sa untuk membina nombor!",
      activityPrompt: "Kira nilai tempat atau pilih bentuk cerakin yang betul.",
      examples: [
        { difficulty: "easy", title: "Ratus dalam 352", question: "Berapakah ratus dalam nombor $352$?", explanation: "Angka pada tempat ratus ialah $3$. Maksudnya ada $3$ ratus, yang bernilai $300$.", answer: "$3$ ratus", choices: ["$3$ ratus", "$5$ ratus", "$2$ ratus"], visualNumbers: [352], number: 352, visualType: "place-value" },
        { difficulty: "easy", title: "Puluh dalam 407", question: "Apakah digit puluh bagi $407$?", explanation: "Tempat puluh berada di tengah. Digit di situ bagi $407$ ialah $0$.", answer: "$0$", choices: ["$0$", "$4$", "$7$"], visualNumbers: [407], number: 407, visualType: "place-value" },
        { difficulty: "medium", title: "Bentuk cerakin 580", question: "Bentuk cerakin yang betul bagi $580$ ialah ....", explanation: "$580$ mempunyai $5$ ratus, $8$ puluh dan $0$ sa. Jadi, $580=500+80+0$.", answer: "$500+80+0=580$", choices: ["$500+80+0=580$", "$50+8=58$", "$500+8=508$"], visualNumbers: [580], number: 580, visualType: "place-value" },
        { difficulty: "medium", title: "Nilai angka 3 dalam 936", question: "Berapakah nilai angka $3$ dalam $936$?", explanation: "Angka $3$ berada pada tempat puluh. Nilainya ialah $3$ puluh, iaitu $30$.", answer: "$30$", choices: ["$3$", "$30$", "$300$"], visualNumbers: [936], number: 936, visualType: "place-value" },
        { difficulty: "hard", title: "Sepuluh ratus", question: "$1,000$ bersamaan dengan berapa ratus?", explanation: "Satu ratus bernilai $100$. Sepuluh ratus ialah $10\\times100=1,000$.", answer: "$10$ ratus", choices: ["$1$ ratus", "$10$ ratus", "$100$ ratus"], visualNumbers: [1000], number: 1000, visualType: "place-value" },
      ],
    },
    "k2-compare-order-1000": {
      title: "Membandingkan dan Menyusun Nombor hingga 1,000",
      subtitle: "Bandingkan ratus dahulu, kemudian puluh dan sa.",
      highlightTerm: "Membandingkan dan menyusun",
      summary: "nombor membantu kita menentukan nombor yang lebih besar atau kecil. Bandingkan ratus dahulu. Jika sama, periksa puluh, kemudian sa. Selepas itu, susun nombor dari kecil ke besar atau sebaliknya.",
      stepsTitle: "Strategi membandingkan dan menyusun",
      steps: ["Bandingkan digit ratus setiap nombor.", "Jika sama, bandingkan digit puluh.", "Jika puluh juga sama, periksa sa.", "Susun nombor mengikut arahan."],
      quote: "Lihat dari kiri ke kanan. Nilai tempat terbesar memberi petunjuk pertama.",
      visualLabel: "Kad nombor berlumba pada garis nombor hingga seribu",
      activityTitle: "Permainan: Perlumbaan Nombor Besar",
      activityDescription: "Pilih nombor yang betul dan bantu Piko menyusun pelari hingga ke garisan penamat!",
      activityPrompt: "Pilih perbandingan atau susunan nombor yang betul.",
      examples: [
        { difficulty: "easy", title: "Bandingkan 389 dan 398", question: "Lengkapkan: $389\\;\\square\\;398$.", explanation: "Kedua-duanya mempunyai $3$ ratus. Puluh bagi $389$ ialah $8$, manakala $398$ ialah $9$. Oleh sebab $8<9$, maka $389<398$.", answer: "$<$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [389, 398], number: 398, visualType: "compare" },
        { difficulty: "easy", title: "Bandingkan 560 dan 506", question: "Tanda yang betul bagi $560\\;\\square\\;506$ ialah ....", explanation: "Kedua-duanya mempunyai $5$ ratus. Bandingkan puluh: $6>0$, jadi $560>506$.", answer: "$>$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [560, 506], number: 560, visualType: "compare" },
        { difficulty: "medium", title: "Nombor yang sama", question: "Lengkapkan: $707\\;\\square\\;707$.", explanation: "Kedua-dua nombor mempunyai ratus, puluh dan sa yang sama. Gunakan tanda sama dengan.", answer: "$=$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [707, 707], number: 707, visualType: "compare" },
        { difficulty: "medium", title: "Kecil kepada besar", question: "Susun $128, 821, 218$ daripada yang terkecil.", explanation: "$128$ dan $218$ mempunyai ratus yang lebih kecil daripada $821$. Antara kedua-duanya, $128<218$. Susunannya ialah $128, 218, 821$.", answer: "$128, 218, 821$", choices: ["$128, 218, 821$", "$821, 218, 128$", "$128, 821, 218$"], visualNumbers: [128, 821, 218], number: 218, visualType: "compare" },
        { difficulty: "hard", title: "Besar kepada kecil", question: "Susun $950, 905, 590$ daripada yang terbesar.", explanation: "$950$ dan $905$ lebih besar daripada $590$ kerana mempunyai $9$ ratus. Bandingkan puluh bagi $950$ dan $905$: $5>0$. Susunannya $950, 905, 590$.", answer: "$950, 905, 590$", choices: ["$950, 905, 590$", "$590, 905, 950$", "$905, 950, 590$"], visualNumbers: [950, 905, 590], number: 950, visualType: "compare" },
      ],
    },
    "k2-add-subtract-1000": {
      title: "Penambahan dan Penolakan Mudah hingga 1,000",
      subtitle: "Gabungkan atau ambil ratus, puluh dan sa dengan teliti.",
      highlightTerm: "Operasi hitung",
      summary: "penambahan menggabungkan dua nombor, manakala penolakan mencari beza atau baki. Susun ratus, puluh dan sa supaya setiap nilai tempat berada pada lajur yang betul.",
      stepsTitle: "Cara mengira mengikut nilai tempat",
      steps: ["Tentukan sama ada soalan meminta tambah atau tolak.", "Susun ratus, puluh dan sa sejajar.", "Kira menggunakan operasi yang betul.", "Semak sama ada jawapannya munasabah."],
      quote: "Semak dengan operasi songsang: penolakan boleh digunakan untuk memeriksa penambahan.",
      visualLabel: "Ratus, puluh dan sa bergerak mengikut operasi",
      activityTitle: "Permainan: Misi Nombor Piko",
      activityDescription: "Bantu Piko menambah atau mengambil blok. Pilih hasil yang betul untuk menyelesaikan misinya!",
      activityPrompt: "Pilih hasil penambahan atau penolakan yang betul.",
      examples: [
        { difficulty: "easy", title: "Gabungkan dua nombor", question: "Hitung $234+125$.", explanation: "Tambah setiap nilai tempat: ratus $200+100=300$, puluh $30+20=50$, sa $4+5=9$. Jadi, $300+50+9=359$.", answer: "$359$", choices: ["$359$", "$369$", "$349$"], visualNumbers: [234, 125], number: 359, visualType: "operation", operation: "add" },
        { difficulty: "easy", title: "Tolak ratus dan puluh", question: "Hitung $421-120$.", explanation: "Tolak mengikut nilai tempat: ratus $400-100=300$, puluh $20-20=0$, sa $1-0=1$. Hasilnya $301$.", answer: "$301$", choices: ["$301$", "$311$", "$201$"], visualNumbers: [421, 120], number: 301, visualType: "operation", operation: "subtract" },
        { difficulty: "medium", title: "Penambahan dengan sa", question: "Berapakah hasil $328+47$?", explanation: "Pecahkan $47$ kepada $40+7$. Kira $328+40=368$, kemudian $368+7=375$.", answer: "$375$", choices: ["$375$", "$365$", "$385$"], visualNumbers: [328, 47], number: 375, visualType: "operation", operation: "add" },
        { difficulty: "medium", title: "Penolakan berperingkat", question: "Selesaikan $640-215$.", explanation: "Tolak $200$ dahulu: $640-200=440$. Kemudian tolak $15$: $440-10=430$ dan $430-5=425$.", answer: "$425$", choices: ["$425$", "$435$", "$415$"], visualNumbers: [640, 215], number: 425, visualType: "operation", operation: "subtract" },
        { difficulty: "hard", title: "Menuju lapan ratus", question: "Hitung $475+325$.", explanation: "Tambah ratus $400+300=700$, puluh $70+20=90$, dan sa $5+5=10$. Jadi, $700+90+10=800$.", answer: "$800$", choices: ["$800$", "$790$", "$810$"], visualNumbers: [475, 325], number: 800, visualType: "operation", operation: "add" },
      ],
    },
  },
};

const ja: Translation = {
  lessons: {
    "k2-read-write-1000": {
      title: "1,000までの数を数える・読む・書く",
      subtitle: "百、十、一の位を使って、自信をもって数を読もう。",
      highlightTerm: "整数",
      summary: "は$0$から始まり、一つずつ大きくなります。三けたの数は、百の位、十の位、一の位の順に読みます。たとえば、$245$は二百四十五です。",
      stepsTitle: "数の読み方と書き方",
      steps: ["左端の百の位を確認します。", "次に十の位を読みます。", "最後に一の位を読みます。", "百、十、一の順で数字を書きます。"],
      quote: "真ん中の$0$を忘れないで。$308$は三百八です。",
      visualLabel: "千までの数字カードと数の名前カード",
      activityTitle: "ミッション：数字のお届け1,000",
      activityDescription: "ピコといっしょに、数の名前をぴったりの数字の家へ届けよう。位にも注目！",
      activityPrompt: "正しい数字または数の名前を選びましょう。",
      examples: [
        { difficulty: "easy", title: "百一", question: "「百一」を数字で書くと .... です。", explanation: "百は$100$で、一を$1$こ足します。数字では$101$です。", answer: "$101$", choices: ["$101$", "$110$", "$100$"], visualNumbers: [101], number: 101, visualType: "number-name", writtenNumber: "百一" },
        { difficulty: "easy", title: "二百四十五", question: "$245$の読み方はどれですか。", explanation: "$2$は二百、$4$は四十、$5$は五です。合わせて二百四十五です。", answer: "二百四十五", choices: ["二百五十四", "二百四十五", "四百二十五"], visualNumbers: [245], number: 245, visualType: "number-name", writtenNumber: "二百四十五" },
        { difficulty: "medium", title: "真ん中に0がある数", question: "「三百八」を数字で書くと .... です。", explanation: "三百は$300$です。十の位は$0$で、一が$8$こあります。$300+0+8=308$です。", answer: "$308$", choices: ["$380$", "$308$", "$38$"], visualNumbers: [308], number: 308, visualType: "number-name", writtenNumber: "三百八" },
        { difficulty: "medium", title: "六百七十", question: "$670$の読み方は .... です。", explanation: "$6$は六百、$7$は七十、一の位は$0$です。六百七十と読みます。", answer: "六百七十", choices: ["六百七", "六百七十", "七百六十"], visualNumbers: [670], number: 670, visualType: "number-name", writtenNumber: "六百七十" },
        { difficulty: "hard", title: "千", question: "「千」を表す数字は .... です。", explanation: "百が十こ集まると千です。数字では$1,000$と書きます。", answer: "$1,000$", choices: ["$100$", "$1,000$", "$10,000$"], visualNumbers: [1000], number: 1000, visualType: "number-name", writtenNumber: "千" },
      ],
    },
    "k2-place-value-1000": {
      title: "百の位・十の位・一の位",
      subtitle: "数を三つの位のまとまりに分けてみよう。",
      highlightTerm: "位取り",
      summary: "は、数字の位置で決まる値です。$352$では、$3$は$300$、$5$は$50$、$2$は$2$を表します。つまり、$352=300+50+2$です。",
      stepsTitle: "数を分ける方法",
      steps: ["百の位の数字を見つけます。", "十の位の値を確かめます。", "一の位の数字を見ます。", "それぞれの値を足して、もとの数を作ります。"],
      quote: "$0$にも役割があります。$407$の$0$は、十の位に数がないことを示します。",
      visualLabel: "百のブロック、十の棒、一のコイン",
      activityTitle: "ゲーム：位取りタワー",
      activityDescription: "百のブロック、十の棒、一のコインを積み上げて数を作るピコを手伝おう！",
      activityPrompt: "位の数を数えるか、正しい分解を選びましょう。",
      examples: [
        { difficulty: "easy", title: "352の百の位", question: "$352$は百がいくつありますか。", explanation: "百の位は$3$です。百が$3$こあり、その値は$300$です。", answer: "百が$3$こ", choices: ["百が$3$こ", "百が$5$こ", "百が$2$こ"], visualNumbers: [352], number: 352, visualType: "place-value" },
        { difficulty: "easy", title: "407の十の位", question: "$407$の十の位の数字は何ですか。", explanation: "十の位は真ん中です。$407$の真ん中の数字は$0$です。", answer: "$0$", choices: ["$0$", "$4$", "$7$"], visualNumbers: [407], number: 407, visualType: "place-value" },
        { difficulty: "medium", title: "580の分解", question: "$580$を分けて表した式は .... です。", explanation: "$580$は百が$5$こ、十が$8$こ、一が$0$こです。$580=500+80+0$です。", answer: "$500+80+0=580$", choices: ["$500+80+0=580$", "$50+8=58$", "$500+8=508$"], visualNumbers: [580], number: 580, visualType: "place-value" },
        { difficulty: "medium", title: "936の3の値", question: "$936$の$3$はいくつを表しますか。", explanation: "$3$は十の位にあるので、値は十が$3$こ分の$30$です。", answer: "$30$", choices: ["$3$", "$30$", "$300$"], visualNumbers: [936], number: 936, visualType: "place-value" },
        { difficulty: "hard", title: "百が十こ", question: "$1,000$は百がいくつ分ですか。", explanation: "百は$100$です。百が十こあると、$10\\times100=1,000$です。", answer: "百が$10$こ", choices: ["百が$1$こ", "百が$10$こ", "百が$100$こ"], visualNumbers: [1000], number: 1000, visualType: "place-value" },
      ],
    },
    "k2-compare-order-1000": {
      title: "1,000までの数の大小と順序",
      subtitle: "百の位、十の位、一の位の順に比べよう。",
      highlightTerm: "数の比較と順序",
      summary: "では、どちらが大きいか小さいかを調べます。まず百の位を比べます。同じなら十の位、次に一の位を比べます。その後、小さい順か大きい順に並べます。",
      stepsTitle: "比べて並べる方法",
      steps: ["それぞれの百の位を比べます。", "同じなら十の位を比べます。", "十の位も同じなら一の位を見ます。", "指示された順番に数を並べます。"],
      quote: "左から順に見よう。大きな位が最初のヒントです。",
      visualLabel: "数字カードが千までの数直線で競走する",
      activityTitle: "ゲーム：大きな数のレース",
      activityDescription: "正しい数字を選び、ピコといっしょにランナーをゴールへ並べよう！",
      activityPrompt: "正しい比べ方または順序を選びましょう。",
      examples: [
        { difficulty: "easy", title: "389と398を比べる", question: "$389\\;\\square\\;398$を完成させましょう。", explanation: "どちらも百の位は$3$です。十の位は$389$が$8$、$398$が$9$です。$8<9$なので、$389<398$です。", answer: "$<$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [389, 398], number: 398, visualType: "compare" },
        { difficulty: "easy", title: "560と506を比べる", question: "$560\\;\\square\\;506$に入る記号は .... です。", explanation: "どちらも百の位は$5$です。十の位を比べると$6>0$なので、$560>506$です。", answer: "$>$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [560, 506], number: 560, visualType: "compare" },
        { difficulty: "medium", title: "同じ数", question: "$707\\;\\square\\;707$を完成させましょう。", explanation: "百、十、一の位がすべて同じです。等号を使います。", answer: "$=$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [707, 707], number: 707, visualType: "compare" },
        { difficulty: "medium", title: "小さい順", question: "$128, 821, 218$を小さい順に並べましょう。", explanation: "$128$と$218$は$821$より百の位が小さいです。その二つでは$128<218$です。順番は$128, 218, 821$です。", answer: "$128, 218, 821$", choices: ["$128, 218, 821$", "$821, 218, 128$", "$128, 821, 218$"], visualNumbers: [128, 821, 218], number: 218, visualType: "compare" },
        { difficulty: "hard", title: "大きい順", question: "$950, 905, 590$を大きい順に並べましょう。", explanation: "$950$と$905$は百が$9$こで、$590$より大きいです。$950$と$905$では十の位が$5>0$なので、$950, 905, 590$です。", answer: "$950, 905, 590$", choices: ["$950, 905, 590$", "$590, 905, 950$", "$905, 950, 590$"], visualNumbers: [950, 905, 590], number: 950, visualType: "compare" },
      ],
    },
    "k2-add-subtract-1000": {
      title: "1,000までのかんたんなたし算とひき算",
      subtitle: "百、十、一をそろえて、ていねいに足したり引いたりしよう。",
      highlightTerm: "計算",
      summary: "たし算は二つの数を合わせ、ひき算は差や残りを求めます。百、十、一の位をそろえると、計算しやすくなります。",
      stepsTitle: "位ごとに計算する方法",
      steps: ["たすのか、ひくのかを確認します。", "百、十、一の位をそろえます。", "選んだ計算をします。", "答えが合っているか確かめます。"],
      quote: "たし算の答えは、ひき算を使って確かめることができます。",
      visualLabel: "百、十、一のブロックが計算に合わせて動く",
      activityTitle: "ゲーム：ピコの計算ミッション",
      activityDescription: "ブロックを足したり取ったりするピコを手伝おう。正しい答えを選んでミッションをクリア！",
      activityPrompt: "たし算またはひき算の正しい答えを選びましょう。",
      examples: [
        { difficulty: "easy", title: "二つの数を合わせる", question: "$234+125$を計算しましょう。", explanation: "位ごとに足します。百は$200+100=300$、十は$30+20=50$、一は$4+5=9$です。$300+50+9=359$です。", answer: "$359$", choices: ["$359$", "$369$", "$349$"], visualNumbers: [234, 125], number: 359, visualType: "operation", operation: "add" },
        { difficulty: "easy", title: "百と十を引く", question: "$421-120$を計算しましょう。", explanation: "位ごとに引きます。百は$400-100=300$、十は$20-20=0$、一は$1-0=1$です。答えは$301$です。", answer: "$301$", choices: ["$301$", "$311$", "$201$"], visualNumbers: [421, 120], number: 301, visualType: "operation", operation: "subtract" },
        { difficulty: "medium", title: "一の位を足す", question: "$328+47$はいくつですか。", explanation: "$47$を$40+7$に分けます。$328+40=368$、次に$368+7=375$です。", answer: "$375$", choices: ["$375$", "$365$", "$385$"], visualNumbers: [328, 47], number: 375, visualType: "operation", operation: "add" },
        { difficulty: "medium", title: "順番に引く", question: "$640-215$を計算しましょう。", explanation: "先に$200$を引くと$640-200=440$です。次に$15$を引き、$440-10=430$、$430-5=425$です。", answer: "$425$", choices: ["$425$", "$435$", "$415$"], visualNumbers: [640, 215], number: 425, visualType: "operation", operation: "subtract" },
        { difficulty: "hard", title: "八百を目指して", question: "$475+325$を計算しましょう。", explanation: "百は$400+300=700$、十は$70+20=90$、一は$5+5=10$です。$700+90+10=800$です。", answer: "$800$", choices: ["$800$", "$790$", "$810$"], visualNumbers: [475, 325], number: 800, visualType: "operation", operation: "add" },
      ],
    },
  },
};

const zhCN: Translation = {
  lessons: {
    "k2-read-write-1000": {
      title: "数、读、写1,000以内的数",
      subtitle: "认识百位、十位和个位，自信地读数。",
      highlightTerm: "整数",
      summary: "从$0$开始，每次增加$1$。读三位数时，先读百位，再读十位和个位。例如，$245$读作二百四十五。",
      stepsTitle: "读数和写数的方法",
      steps: ["先看最左边的百位数字。", "接着读十位数字。", "最后读个位数字。", "按百位、十位、个位的顺序写数。"],
      quote: "别漏掉中间的$0$。$308$读作三百零八。",
      visualLabel: "1,000以内的数名卡和数字卡",
      activityTitle: "任务：数字快递员1,000",
      activityDescription: "帮助皮可把数名送到对应的数字小屋。注意每个数位哦！",
      activityPrompt: "选择正确的数字或数名。",
      examples: [
        { difficulty: "easy", title: "一百零一", question: "“一百零一”对应的数字是……", explanation: "一百是$100$，再加$1$个一，所以写作$101$。", answer: "$101$", choices: ["$101$", "$110$", "$100$"], visualNumbers: [101], number: 101, visualType: "number-name", writtenNumber: "一百零一" },
        { difficulty: "easy", title: "二百四十五", question: "$245$读作什么？", explanation: "$2$表示二百，$4$表示四十，$5$表示五，合起来读作二百四十五。", answer: "二百四十五", choices: ["二百五十四", "二百四十五", "四百二十五"], visualNumbers: [245], number: 245, visualType: "number-name", writtenNumber: "二百四十五" },
        { difficulty: "medium", title: "中间有0", question: "“三百零八”对应的数字是……", explanation: "三百是$300$，十位没有数所以写$0$，再加$8$个一：$300+0+8=308$。", answer: "$308$", choices: ["$380$", "$308$", "$38$"], visualNumbers: [308], number: 308, visualType: "number-name", writtenNumber: "三百零八" },
        { difficulty: "medium", title: "六百七十", question: "$670$读作……", explanation: "$6$表示六百，$7$表示七十，个位是$0$。所以读作六百七十。", answer: "六百七十", choices: ["六百零七", "六百七十", "七百六十"], visualNumbers: [670], number: 670, visualType: "number-name", writtenNumber: "六百七十" },
        { difficulty: "hard", title: "一千", question: "“一千”对应的数字是……", explanation: "十个一百是一千，写作$1,000$。", answer: "$1,000$", choices: ["$100$", "$1,000$", "$10,000$"], visualNumbers: [1000], number: 1000, visualType: "number-name", writtenNumber: "一千" },
      ],
    },
    "k2-place-value-1000": {
      title: "百位、十位和个位",
      subtitle: "把数字拆成三个数位的积木组。",
      highlightTerm: "数位",
      summary: "表示数字所在位置的数值。在$352$中，$3$表示$300$，$5$表示$50$，$2$表示$2$。所以，$352=300+50+2$。",
      stepsTitle: "拆分数字的方法",
      steps: ["找出百位数字。", "确定十位数字的数值。", "检查个位数字。", "把各数位的值相加，还原原来的数。"],
      quote: "$0$也有作用：$407$中的$0$表示没有十。",
      visualLabel: "百位积木、十位小棒和个位圆片",
      activityTitle: "游戏：数位积木塔",
      activityDescription: "帮皮可搭好百位积木、十位小棒和个位圆片，拼出指定的数！",
      activityPrompt: "数一数某个数位，或选择正确的分解式。",
      examples: [
        { difficulty: "easy", title: "352中的百", question: "$352$有几个百？", explanation: "百位数字是$3$，表示$3$个百，也就是$300$。", answer: "$3$个百", choices: ["$3$个百", "$5$个百", "$2$个百"], visualNumbers: [352], number: 352, visualType: "place-value" },
        { difficulty: "easy", title: "407中的十位", question: "$407$的十位数字是什么？", explanation: "十位在中间。$407$中间的数字是$0$。", answer: "$0$", choices: ["$0$", "$4$", "$7$"], visualNumbers: [407], number: 407, visualType: "place-value" },
        { difficulty: "medium", title: "分解580", question: "$580$的正确分解式是……", explanation: "$580$有$5$个百、$8$个十和$0$个一。所以，$580=500+80+0$。", answer: "$500+80+0=580$", choices: ["$500+80+0=580$", "$50+8=58$", "$500+8=508$"], visualNumbers: [580], number: 580, visualType: "place-value" },
        { difficulty: "medium", title: "936中3的数值", question: "$936$中的数字$3$表示多少？", explanation: "$3$在十位上，表示$3$个十，也就是$30$。", answer: "$30$", choices: ["$3$", "$30$", "$300$"], visualNumbers: [936], number: 936, visualType: "place-value" },
        { difficulty: "hard", title: "十个百", question: "$1,000$等于几个百？", explanation: "一个百是$100$。十个百就是$10\\times100=1,000$。", answer: "$10$个百", choices: ["$1$个百", "$10$个百", "$100$个百"], visualNumbers: [1000], number: 1000, visualType: "place-value" },
      ],
    },
    "k2-compare-order-1000": {
      title: "比较并排列1,000以内的数",
      subtitle: "先比较百位，再看十位，最后看个位。",
      highlightTerm: "比较和排序",
      summary: "可以帮助我们判断哪个数更大或更小。先比较百位；如果相同，再比较十位和个位。然后按从小到大或从大到小排列。",
      stepsTitle: "比较和排序的方法",
      steps: ["比较每个数的百位数字。", "百位相同就比较十位。", "十位也相同再比较个位。", "按照要求排列这些数。"],
      quote: "从左往右看，较大的数位会先给出线索。",
      visualLabel: "数字卡在通往一千的数轴上比赛",
      activityTitle: "游戏：大数字竞速",
      activityDescription: "选对数字，帮助皮可把数字选手排好队冲向终点！",
      activityPrompt: "选择正确的比较符号或排列顺序。",
      examples: [
        { difficulty: "easy", title: "比较389和398", question: "填一填：$389\\;\\square\\;398$。", explanation: "两数都有$3$个百。$389$的十位是$8$，$398$的十位是$9$。因为$8<9$，所以$389<398$。", answer: "$<$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [389, 398], number: 398, visualType: "compare" },
        { difficulty: "easy", title: "比较560和506", question: "$560\\;\\square\\;506$应填入……", explanation: "两数都有$5$个百。比较十位：$6>0$，所以$560>506$。", answer: "$>$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [560, 506], number: 560, visualType: "compare" },
        { difficulty: "medium", title: "相同的数", question: "填一填：$707\\;\\square\\;707$。", explanation: "两个数的百位、十位和个位都相同，使用等号。", answer: "$=$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [707, 707], number: 707, visualType: "compare" },
        { difficulty: "medium", title: "从小到大", question: "把$128, 821, 218$从小到大排列。", explanation: "$128$和$218$的百位都小于$821$。再比较前两个数：$128<218$。顺序是$128, 218, 821$。", answer: "$128, 218, 821$", choices: ["$128, 218, 821$", "$821, 218, 128$", "$128, 821, 218$"], visualNumbers: [128, 821, 218], number: 218, visualType: "compare" },
        { difficulty: "hard", title: "从大到小", question: "把$950, 905, 590$从大到小排列。", explanation: "$950$和$905$有$9$个百，比$590$大。比较$950$和$905$的十位：$5>0$。顺序是$950, 905, 590$。", answer: "$950, 905, 590$", choices: ["$950, 905, 590$", "$590, 905, 950$", "$905, 950, 590$"], visualNumbers: [950, 905, 590], number: 950, visualType: "compare" },
      ],
    },
    "k2-add-subtract-1000": {
      title: "1,000以内的简单加法和减法",
      subtitle: "仔细对齐百位、十位和个位，再进行加减。",
      highlightTerm: "计算",
      summary: "加法把两个数合起来，减法求差或剩余数量。把百位、十位和个位对齐，计算会更清楚。",
      stepsTitle: "按数位计算的方法",
      steps: ["判断题目要做加法还是减法。", "对齐百位、十位和个位。", "使用正确的运算进行计算。", "检查结果是否合理。"],
      quote: "可以用相反的运算检查：减法能帮助验证加法。",
      visualLabel: "百位、十位和个位积木按运算移动",
      activityTitle: "游戏：皮可的计算任务",
      activityDescription: "帮皮可增加或拿走积木。选择正确的结果，完成任务！",
      activityPrompt: "选择正确的加法或减法结果。",
      examples: [
        { difficulty: "easy", title: "合并两个数", question: "计算$234+125$。", explanation: "按数位相加：百位$200+100=300$，十位$30+20=50$，个位$4+5=9$。所以$300+50+9=359$。", answer: "$359$", choices: ["$359$", "$369$", "$349$"], visualNumbers: [234, 125], number: 359, visualType: "operation", operation: "add" },
        { difficulty: "easy", title: "减去百位和十位", question: "计算$421-120$。", explanation: "按数位相减：百位$400-100=300$，十位$20-20=0$，个位$1-0=1$。结果是$301$。", answer: "$301$", choices: ["$301$", "$311$", "$201$"], visualNumbers: [421, 120], number: 301, visualType: "operation", operation: "subtract" },
        { difficulty: "medium", title: "个位也要相加", question: "$328+47$等于多少？", explanation: "把$47$拆成$40+7$。先算$328+40=368$，再算$368+7=375$。", answer: "$375$", choices: ["$375$", "$365$", "$385$"], visualNumbers: [328, 47], number: 375, visualType: "operation", operation: "add" },
        { difficulty: "medium", title: "分步相减", question: "算一算$640-215$。", explanation: "先减$200$：$640-200=440$。再减$15$：$440-10=430$，$430-5=425$。", answer: "$425$", choices: ["$425$", "$435$", "$415$"], visualNumbers: [640, 215], number: 425, visualType: "operation", operation: "subtract" },
        { difficulty: "hard", title: "接近八百", question: "计算$475+325$。", explanation: "百位$400+300=700$，十位$70+20=90$，个位$5+5=10$。所以$700+90+10=800$。", answer: "$800$", choices: ["$800$", "$790$", "$810$"], visualNumbers: [475, 325], number: 800, visualType: "operation", operation: "add" },
      ],
    },
  },
};

const ru: Translation = {
  lessons: {
    "k2-read-write-1000": {
      title: "Счёт, чтение и запись чисел до 1 000",
      subtitle: "Используй сотни, десятки и единицы, чтобы уверенно читать числа.",
      highlightTerm: "Целые числа",
      summary: "начинаются с $0$ и увеличиваются на единицу. Трёхзначное число читают сначала по сотням, затем по десяткам и единицам. Например, $245$ — двести сорок пять.",
      stepsTitle: "Как читать и записывать числа",
      steps: ["Посмотри на цифру сотен слева.", "Затем прочитай цифру десятков.", "Назови цифру единиц последней.", "Записывай число в порядке сотни, десятки, единицы."],
      quote: "Не пропускай ноль в середине. $308$ — это триста восемь.",
      visualLabel: "Карточки с названиями и цифрами до тысячи",
      activityTitle: "Миссия: числовая почта до 1 000",
      activityDescription: "Помоги Пико доставить название числа в подходящий числовой домик. Проверь каждый разряд!",
      activityPrompt: "Выбери правильную запись или название числа.",
      examples: [
        { difficulty: "easy", title: "Сто один", question: "Число «сто один» записывается так: ....", explanation: "Сто записывается как $100$, затем добавляем $1$ единицу. Получаем $101$.", answer: "$101$", choices: ["$101$", "$110$", "$100$"], visualNumbers: [101], number: 101, visualType: "number-name", writtenNumber: "сто один" },
        { difficulty: "easy", title: "Двести сорок пять", question: "Как читается число $245$?", explanation: "$2$ означает двести, $4$ — сорок, а $5$ — пять. Читаем: двести сорок пять.", answer: "двести сорок пять", choices: ["двести пятьдесят четыре", "двести сорок пять", "четыреста двадцать пять"], visualNumbers: [245], number: 245, visualType: "number-name", writtenNumber: "двести сорок пять" },
        { difficulty: "medium", title: "Ноль посередине", question: "Число «триста восемь» записывается так: ....", explanation: "Триста — это $300$. Десятков нет, поэтому в разряде десятков стоит $0$. Добавляем $8$ единиц: $300+0+8=308$.", answer: "$308$", choices: ["$380$", "$308$", "$38$"], visualNumbers: [308], number: 308, visualType: "number-name", writtenNumber: "триста восемь" },
        { difficulty: "medium", title: "Шестьсот семьдесят", question: "Число $670$ читается как ....", explanation: "$6$ означает шестьсот, $7$ — семьдесят, а единиц $0$. Получаем шестьсот семьдесят.", answer: "шестьсот семьдесят", choices: ["шестьсот семь", "шестьсот семьдесят", "семьсот шестьдесят"], visualNumbers: [670], number: 670, visualType: "number-name", writtenNumber: "шестьсот семьдесят" },
        { difficulty: "hard", title: "Тысяча", question: "Число «тысяча» записывается так: ....", explanation: "Десять сотен составляют тысячу. Записываем $1 000$.", answer: "$1 000$", choices: ["$100$", "$1 000$", "$10 000$"], visualNumbers: [1000], number: 1000, visualType: "number-name", writtenNumber: "тысяча" },
      ],
    },
    "k2-place-value-1000": {
      title: "Разряды сотен, десятков и единиц",
      subtitle: "Разложи число на три группы разрядов.",
      highlightTerm: "Разрядное значение",
      summary: "показывает значение цифры по её месту. В числе $352$ цифра $3$ означает $300$, $5$ означает $50$, а $2$ означает $2$. Значит, $352=300+50+2$.",
      stepsTitle: "Как разложить число",
      steps: ["Посмотри на цифру сотен.", "Определи значение цифры десятков.", "Проверь цифру единиц.", "Сложи значения разрядов, чтобы получить исходное число."],
      quote: "Ноль тоже важен: в числе $407$ он показывает, что десятков нет.",
      visualLabel: "Блоки сотен, палочки десятков и фишки единиц",
      activityTitle: "Игра: башня разрядов",
      activityDescription: "Помоги Пико сложить блоки сотен, десятков и единиц, чтобы построить число!",
      activityPrompt: "Посчитай разряд или выбери правильную запись числа.",
      examples: [
        { difficulty: "easy", title: "Сотни в числе 352", question: "Сколько сотен в числе $352$?", explanation: "В разряде сотен стоит $3$. Это $3$ сотни, или $300$.", answer: "$3$ сотни", choices: ["$3$ сотни", "$5$ сотен", "$2$ сотни"], visualNumbers: [352], number: 352, visualType: "place-value" },
        { difficulty: "easy", title: "Десятки в числе 407", question: "Какая цифра стоит в разряде десятков числа $407$?", explanation: "Разряд десятков находится посередине. В числе $407$ там стоит $0$.", answer: "$0$", choices: ["$0$", "$4$", "$7$"], visualNumbers: [407], number: 407, visualType: "place-value" },
        { difficulty: "medium", title: "Разложение числа 580", question: "Правильная запись числа $580$ по разрядам — ....", explanation: "В $580$ есть $5$ сотен, $8$ десятков и $0$ единиц. Значит, $580=500+80+0$.", answer: "$500+80+0=580$", choices: ["$500+80+0=580$", "$50+8=58$", "$500+8=508$"], visualNumbers: [580], number: 580, visualType: "place-value" },
        { difficulty: "medium", title: "Значение цифры 3 в 936", question: "Какое значение у цифры $3$ в числе $936$?", explanation: "$3$ стоит в разряде десятков. Это $3$ десятка, или $30$.", answer: "$30$", choices: ["$3$", "$30$", "$300$"], visualNumbers: [936], number: 936, visualType: "place-value" },
        { difficulty: "hard", title: "Десять сотен", question: "Сколько сотен составляют $1 000$?", explanation: "Одна сотня — это $100$. Десять сотен: $10\\times100=1 000$.", answer: "$10$ сотен", choices: ["$1$ сотня", "$10$ сотен", "$100$ сотен"], visualNumbers: [1000], number: 1000, visualType: "place-value" },
      ],
    },
    "k2-compare-order-1000": {
      title: "Сравнение и порядок чисел до 1 000",
      subtitle: "Сравни сначала сотни, затем десятки и единицы.",
      highlightTerm: "Сравнение и упорядочивание",
      summary: "помогают определить, какое число больше или меньше. Сначала сравни сотни. Если они равны, сравни десятки, затем единицы. После этого расположи числа по возрастанию или убыванию.",
      stepsTitle: "Как сравнивать и упорядочивать",
      steps: ["Сравни цифры сотен.", "Если они равны, сравни десятки.", "Если десятки тоже равны, проверь единицы.", "Расположи числа по условию."],
      quote: "Смотри слева направо. Старший разряд даёт первую подсказку.",
      visualLabel: "Карточки соревнуются на числовой прямой до тысячи",
      activityTitle: "Игра: гонка больших чисел",
      activityDescription: "Выбери верные числа и помоги Пико выстроить бегунов у финиша!",
      activityPrompt: "Выбери правильное сравнение или порядок чисел.",
      examples: [
        { difficulty: "easy", title: "Сравни 389 и 398", question: "Вставь знак: $389\\;\\square\\;398$.", explanation: "В обоих числах по $3$ сотни. В $389$ — $8$ десятков, а в $398$ — $9$. Так как $8<9$, получаем $389<398$.", answer: "$<$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [389, 398], number: 398, visualType: "compare" },
        { difficulty: "easy", title: "Сравни 560 и 506", question: "Для $560\\;\\square\\;506$ подходит знак ....", explanation: "В обоих числах по $5$ сотен. Сравним десятки: $6>0$, значит, $560>506$.", answer: "$>$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [560, 506], number: 560, visualType: "compare" },
        { difficulty: "medium", title: "Одинаковые числа", question: "Вставь знак: $707\\;\\square\\;707$.", explanation: "В обоих числах одинаковые сотни, десятки и единицы. Используем знак равенства.", answer: "$=$", choices: ["$<$", "$>$", "$=$"], visualNumbers: [707, 707], number: 707, visualType: "compare" },
        { difficulty: "medium", title: "От меньшего к большему", question: "Расположи $128, 821, 218$ от меньшего к большему.", explanation: "У $128$ и $218$ сотен меньше, чем у $821$. Между первыми числами $128<218$. Порядок: $128, 218, 821$.", answer: "$128, 218, 821$", choices: ["$128, 218, 821$", "$821, 218, 128$", "$128, 821, 218$"], visualNumbers: [128, 821, 218], number: 218, visualType: "compare" },
        { difficulty: "hard", title: "От большего к меньшему", question: "Расположи $950, 905, 590$ от большего к меньшему.", explanation: "В $950$ и $905$ по $9$ сотен, это больше, чем в $590$. Сравним десятки у $950$ и $905$: $5>0$. Порядок: $950, 905, 590$.", answer: "$950, 905, 590$", choices: ["$950, 905, 590$", "$590, 905, 950$", "$905, 950, 590$"], visualNumbers: [950, 905, 590], number: 950, visualType: "compare" },
      ],
    },
    "k2-add-subtract-1000": {
      title: "Простое сложение и вычитание до 1 000",
      subtitle: "Аккуратно складывай и вычитай сотни, десятки и единицы.",
      highlightTerm: "Вычисления",
      summary: "сложение объединяет два числа, а вычитание помогает найти разность или остаток. Расположи сотни, десятки и единицы по своим разрядам.",
      stepsTitle: "Как считать по разрядам",
      steps: ["Определи, нужно сложить или вычесть.", "Расположи сотни, десятки и единицы друг под другом.", "Выполни нужное действие.", "Проверь, разумен ли ответ."],
      quote: "Проверь обратным действием: вычитание помогает проверить сложение.",
      visualLabel: "Блоки сотен, десятков и единиц движутся по действию",
      activityTitle: "Игра: числовое задание Пико",
      activityDescription: "Помоги Пико добавить или убрать блоки. Выбери верный ответ и выполни задание!",
      activityPrompt: "Выбери правильный результат сложения или вычитания.",
      examples: [
        { difficulty: "easy", title: "Соедини два числа", question: "Вычисли $234+125$.", explanation: "Складываем разряды: сотни $200+100=300$, десятки $30+20=50$, единицы $4+5=9$. Получаем $300+50+9=359$.", answer: "$359$", choices: ["$359$", "$369$", "$349$"], visualNumbers: [234, 125], number: 359, visualType: "operation", operation: "add" },
        { difficulty: "easy", title: "Вычти сотни и десятки", question: "Вычисли $421-120$.", explanation: "Вычитаем по разрядам: сотни $400-100=300$, десятки $20-20=0$, единицы $1-0=1$. Ответ: $301$.", answer: "$301$", choices: ["$301$", "$311$", "$201$"], visualNumbers: [421, 120], number: 301, visualType: "operation", operation: "subtract" },
        { difficulty: "medium", title: "Сложение единиц", question: "Чему равно $328+47$?", explanation: "Разложим $47$ на $40+7$. Сначала $328+40=368$, затем $368+7=375$.", answer: "$375$", choices: ["$375$", "$365$", "$385$"], visualNumbers: [328, 47], number: 375, visualType: "operation", operation: "add" },
        { difficulty: "medium", title: "Вычитаем по шагам", question: "Реши $640-215$.", explanation: "Сначала вычтем $200$: $640-200=440$. Затем вычтем $15$: $440-10=430$, $430-5=425$.", answer: "$425$", choices: ["$425$", "$435$", "$415$"], visualNumbers: [640, 215], number: 425, visualType: "operation", operation: "subtract" },
        { difficulty: "hard", title: "Путь к восьмистам", question: "Вычисли $475+325$.", explanation: "Сотни: $400+300=700$, десятки: $70+20=90$, единицы: $5+5=10$. Получаем $700+90+10=800$.", answer: "$800$", choices: ["$800$", "$790$", "$810$"], visualNumbers: [475, 325], number: 800, visualType: "operation", operation: "add" },
      ],
    },
  },
};

export const SD_GRADE_2_NUMBERS_TO_1000_TRANSLATIONS = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, Translation>;
