import type { Language } from "@/contexts/LanguageContext";

export type AdditionSubtractionTo100LessonId =
  | "k2-add-no-carry"
  | "k2-add-with-carry"
  | "k2-subtract-no-borrow"
  | "k2-subtract-with-borrow"
  | "k2-operation-family";

type Difficulty = "easy" | "medium" | "hard";
type Operation = "add" | "subtract";
type SolutionKey = "addWithCarry" | "subtractWithBorrow" | "factAdd" | "factSubtract";

type Example = {
  difficulty: Difficulty;
  title: string;
  question: string;
  a: number;
  b: number;
  operation: Operation;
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
  examples: Example[];
};

type Grade2Content = {
  common: {
    grade2Label: string;
    solutionTemplates: Record<SolutionKey, string[]>;
  };
  lessons: Record<AdditionSubtractionTo100LessonId, Lesson>;
};

const id = {
  common: {
    grade2Label: "KELAS 2 · BERHITUNG",
    solutionTemplates: {
      addWithCarry: [
        "Jumlahkan satuan: ${{onesA}}+{{onesB}}={{onesTotal}}$. Tulis ${{onesRemainder}}$ pada satuan dan simpan $1$ puluhan.",
        "Jumlahkan puluhan beserta simpanannya: ${{tensA}}+{{tensB}}+10={{tensWithCarry}}$.",
        "Gabungkan puluhan dan satuan: ${{tensWithCarry}}+{{onesRemainder}}={{result}}$.",
      ],
      subtractWithBorrow: [
        "Tukar $1$ puluhan menjadi $10$ satuan: ${{onesA}}+10={{onesAfterBorrow}}$ dan puluhan menjadi ${{tensAfterBorrow}}$.",
        "Kurangkan satuan: ${{onesAfterBorrow}}-{{onesB}}={{onesResult}}$.",
        "Kurangkan puluhan dan gabungkan: ${{tensAfterBorrow}}-{{tensB}}+{{onesResult}}={{result}}$.",
      ],
      factAdd: [
        "Gabungkan dua bagian: ${{a}}+{{b}}={{result}}$.",
        "Periksa dengan pengurangan: ${{result}}-{{b}}={{a}}$.",
        "Ketiga bilangan ini saling terhubung dalam satu keluarga fakta.",
      ],
      factSubtract: [
        "Kurangi bagian dari jumlah keseluruhan: ${{a}}-{{b}}={{result}}$.",
        "Periksa dengan penjumlahan: ${{result}}+{{b}}={{a}}$.",
        "Penjumlahan dan pengurangan memakai keluarga bilangan yang sama.",
      ],
    },
  },
  lessons: {
    "k2-add-no-carry": {
      title: "Penjumlahan Tanpa Menyimpan",
      subtitle: "Jumlahkan satuan dan puluhan dengan rapi, tanpa menukar nilai tempat.",
      highlightTerm: "Penjumlahan tanpa menyimpan",
      summary: "dilakukan dengan menjumlahkan satuan dan puluhan pada kolomnya masing-masing. Cara ini tepat saat jumlah satuan masih kurang dari $10$, sehingga tidak ada puluhan yang perlu disimpan.",
      stepsTitle: "Langkah menjumlah tanpa menyimpan",
      steps: [
        "Susun bilangan dengan satuan sejajar dan puluhan sejajar.",
        "Jumlahkan angka satuan terlebih dahulu.",
        "Jumlahkan angka puluhan.",
        "Baca hasilnya dengan menggabungkan kedua nilai tempat.",
      ],
      quote: "Pastikan satuan tidak mencapai $10$. Jika sudah $10$ atau lebih, gunakan teknik menyimpan.",
      visualLabel: "Batang puluhan dan keping satuan bergabung menjadi hasil",
      activityTitle: "Permainan: Piko Merakit Balok Angka",
      activityDescription: "Bantu Piko menggabungkan balok puluhan dan keping satuan. Pilih jumlah yang benar untuk menyalakan efek bintang!",
      examples: [
        { difficulty: "easy", title: "Dua bilangan sederhana", question: "Hitung $23+14$.", a: 23, b: 14, operation: "add" },
        { difficulty: "easy", title: "Puluhan bertemu puluhan", question: "Berapakah hasil $45+32$?", a: 45, b: 32, operation: "add" },
        { difficulty: "medium", title: "Satuan hampir sepuluh", question: "Selesaikan $31+28$.", a: 31, b: 28, operation: "add" },
        { difficulty: "medium", title: "Menjumlah dengan teliti", question: "Hitung jumlah $54+15$.", a: 54, b: 15, operation: "add" },
        { difficulty: "hard", title: "Menara puluhan", question: "Berapakah hasil dari $72+17$?", a: 72, b: 17, operation: "add" },
      ],
    },
    "k2-add-with-carry": {
      title: "Penjumlahan dengan Menyimpan",
      subtitle: "Saat satuan membentuk puluhan baru, simpan puluhannya di kolom yang tepat.",
      highlightTerm: "Menyimpan",
      summary: "dipakai saat jumlah satuan mencapai $10$ atau lebih. Sepuluh satuan ditukar menjadi satu puluhan, lalu puluhan itu ditambahkan ke kolom puluhan.",
      stepsTitle: "Teknik bersusun dengan menyimpan",
      steps: [
        "Susun puluhan dan satuan dalam kolom yang sejajar.",
        "Jumlahkan satuan. Tulis angka satuannya, lalu simpan puluhannya.",
        "Jumlahkan puluhan beserta angka yang disimpan.",
        "Baca hasil penjumlahan dari puluhan dan satuan.",
      ],
      quote: "$8+7=15$: tulis $5$ di kolom satuan dan simpan $1$ puluhan.",
      visualLabel: "Angka satuan melompat menjadi satu puluhan tambahan",
      activityTitle: "Permainan: Mesin Simpan Puluhan",
      activityDescription: "Masukkan keping satuan ke mesin. Saat terkumpul sepuluh, mesin mengubahnya menjadi puluhan!",
      examples: [
        { difficulty: "easy", title: "Satuan membentuk sepuluh", question: "Hitung $28+17$ dengan teknik bersusun.", a: 28, b: 17, operation: "add" },
        { difficulty: "easy", title: "Simpan satu puluhan", question: "Berapakah hasil $36+27$?", a: 36, b: 27, operation: "add" },
        { difficulty: "medium", title: "Dua angka satuan besar", question: "Selesaikan penjumlahan $48+35$.", a: 48, b: 35, operation: "add" },
        { difficulty: "medium", title: "Puluhan ikut bertambah", question: "Hitung $56+38$ dengan cara bersusun.", a: 56, b: 38, operation: "add" },
        { difficulty: "hard", title: "Tantangan hampir seratus", question: "Berapakah jumlah $67+28$?", a: 67, b: 28, operation: "add" },
      ],
    },
    "k2-subtract-no-borrow": {
      title: "Pengurangan Tanpa Meminjam",
      subtitle: "Kurangkan satuan dengan satuan dan puluhan dengan puluhan.",
      highlightTerm: "Pengurangan tanpa meminjam",
      summary: "dapat dilakukan langsung jika angka satuan yang dikurangi tidak lebih besar dari satuan awal. Kurangi satuan pada kolom satuan, lalu puluhan pada kolom puluhan.",
      stepsTitle: "Langkah mengurangkan tanpa meminjam",
      steps: [
        "Susun kedua bilangan menurut nilai tempatnya.",
        "Kurangi angka satuan terlebih dahulu.",
        "Kurangi angka puluhan.",
        "Gabungkan sisa puluhan dan satuan.",
      ],
      quote: "Jika satuan pengurang lebih besar, jangan memaksakan hitungan. Gunakan teknik meminjam.",
      visualLabel: "Keping satuan diambil dan batang puluhan tetap terlihat",
      activityTitle: "Permainan: Piko Mengambil Keping",
      activityDescription: "Lihat berapa keping yang tersisa setelah diambil. Jawaban tepat membuat Piko bersorak!",
      examples: [
        { difficulty: "easy", title: "Ambil beberapa satuan", question: "Hitung $58-24$.", a: 58, b: 24, operation: "subtract" },
        { difficulty: "easy", title: "Kurangi puluhan dan satuan", question: "Berapakah hasil $76-31$?", a: 76, b: 31, operation: "subtract" },
        { difficulty: "medium", title: "Cari sisa benda", question: "Selesaikan $89-47$.", a: 89, b: 47, operation: "subtract" },
        { difficulty: "medium", title: "Pengurangan dua tempat", question: "Hitung $64-22$.", a: 64, b: 22, operation: "subtract" },
        { difficulty: "hard", title: "Sisa paling banyak", question: "Berapakah hasil dari $97-53$?", a: 97, b: 53, operation: "subtract" },
      ],
    },
    "k2-subtract-with-borrow": {
      title: "Pengurangan dengan Meminjam",
      subtitle: "Tukar satu puluhan menjadi sepuluh satuan agar pengurangan bisa dilanjutkan.",
      highlightTerm: "Meminjam",
      summary: "digunakan saat satuan pengurang lebih besar daripada satuan awal. Satu puluhan ditukar menjadi sepuluh satuan, kemudian kurangi satuan dan puluhannya.",
      stepsTitle: "Teknik bersusun dengan meminjam",
      steps: [
        "Susun puluhan dan satuan dengan sejajar.",
        "Jika satuan atas kurang, pinjam satu puluhan.",
        "Tambahkan $10$ pada satuan, lalu kurangi satuannya.",
        "Kurangi puluhan yang tersisa.",
      ],
      quote: "Meminjam tidak mengubah jumlah: satu puluhan sama nilainya dengan sepuluh satuan.",
      visualLabel: "Satu batang puluhan ditukar menjadi sepuluh keping satuan",
      activityTitle: "Permainan: Tukar Puluhan Piko",
      activityDescription: "Bantu Piko menukar satu batang puluhan menjadi sepuluh keping kecil, lalu hitung sisanya.",
      examples: [
        { difficulty: "easy", title: "Tukar satu puluhan", question: "Hitung $52-28$ dengan cara bersusun.", a: 52, b: 28, operation: "subtract" },
        { difficulty: "easy", title: "Satuan perlu bantuan", question: "Berapakah hasil $71-36$?", a: 71, b: 36, operation: "subtract" },
        { difficulty: "medium", title: "Meminjam satu puluhan", question: "Selesaikan $83-47$.", a: 83, b: 47, operation: "subtract" },
        { difficulty: "medium", title: "Nol di satuan", question: "Hitung pengurangan $90-56$.", a: 90, b: 56, operation: "subtract" },
        { difficulty: "hard", title: "Satuan pengurang besar", question: "Berapakah hasil dari $64-29$?", a: 64, b: 29, operation: "subtract" },
      ],
    },
    "k2-operation-family": {
      title: "Hubungan Penjumlahan dan Pengurangan",
      subtitle: "Dua operasi ini saling membantu dalam satu keluarga fakta.",
      highlightTerm: "Keluarga fakta",
      summary: "penjumlahan dan pengurangan saling berkaitan. Jika $a+b=c$, maka $c-a=b$ dan $c-b=a$. Penjumlahan menggabungkan bagian, sedangkan pengurangan mencari bagian yang belum diketahui.",
      stepsTitle: "Cara melihat hubungannya",
      steps: [
        "Kenali dua bagian dan jumlah seluruhnya.",
        "Gabungkan bagian dengan penjumlahan.",
        "Gunakan jumlah seluruhnya untuk membuat kalimat pengurangan.",
        "Periksa bahwa kedua operasi memberi hubungan yang cocok.",
      ],
      quote: "Jika $24+13=37$, maka $37-13=24$ dan $37-24=13$.",
      visualLabel: "Tiga angka dihubungkan menjadi keluarga fakta",
      activityTitle: "Permainan: Keluarga Angka Piko",
      activityDescription: "Lengkapi satu keluarga angka. Penjumlahan dan pengurangan akan saling membuka pintu!",
      examples: [
        { difficulty: "easy", title: "Dari bagian ke jumlah", question: "Jika ada $24$ benda dan ditambah $13$, berapa jumlahnya?", a: 24, b: 13, operation: "add" },
        { difficulty: "easy", title: "Cari bagian yang tersisa", question: "Dari $49$ benda, $21$ diambil. Berapa sisanya?", a: 49, b: 21, operation: "subtract" },
        { difficulty: "medium", title: "Periksa dengan operasi kebalikan", question: "Hitung $32+25$, lalu gunakan pengurangan untuk memeriksanya.", a: 32, b: 25, operation: "add" },
        { difficulty: "medium", title: "Jumlah seluruhnya diketahui", question: "Ada $68$ benda. Sebanyak $35$ sudah digunakan. Berapa yang tersisa?", a: 68, b: 35, operation: "subtract" },
        { difficulty: "hard", title: "Keluarga fakta lengkap", question: "Hitung $42+18$. Kalimat pengurangan mana yang dapat memeriksa hasilnya?", a: 42, b: 18, operation: "add" },
      ],
    },
  },
} satisfies Grade2Content;

type Translation = typeof id;

const en: Translation = {
  common: {
    grade2Label: "GRADE 2 · MATH",
    solutionTemplates: {
      addWithCarry: [
        "Add the ones: ${{onesA}}+{{onesB}}={{onesTotal}}$. Write ${{onesRemainder}}$ in the ones place and carry $1$ ten.",
        "Add the tens and the carried ten: ${{tensA}}+{{tensB}}+10={{tensWithCarry}}$.",
        "Combine the tens and ones: ${{tensWithCarry}}+{{onesRemainder}}={{result}}$.",
      ],
      subtractWithBorrow: [
        "Trade $1$ ten for $10$ ones: ${{onesA}}+10={{onesAfterBorrow}}$ and the tens become ${{tensAfterBorrow}}$.",
        "Subtract the ones: ${{onesAfterBorrow}}-{{onesB}}={{onesResult}}$.",
        "Subtract the tens and combine: ${{tensAfterBorrow}}-{{tensB}}+{{onesResult}}={{result}}$.",
      ],
      factAdd: [
        "Join the two parts: ${{a}}+{{b}}={{result}}$.",
        "Check with subtraction: ${{result}}-{{b}}={{a}}$.",
        "These three numbers belong to the same fact family.",
      ],
      factSubtract: [
        "Subtract one part from the whole: ${{a}}-{{b}}={{result}}$.",
        "Check with addition: ${{result}}+{{b}}={{a}}$.",
        "Addition and subtraction use the same fact family.",
      ],
    },
  },
  lessons: {
    "k2-add-no-carry": {
      title: "Addition Without Regrouping",
      subtitle: "Add the ones and tens neatly without trading between place values.",
      highlightTerm: "Addition without regrouping",
      summary: "is done by adding the ones and tens in their own columns. It works when the ones total is less than $10$, so no new ten needs to be carried.",
      stepsTitle: "Steps for adding without regrouping",
      steps: ["Line up the ones and tens columns.", "Add the ones first.", "Add the tens.", "Combine both place-value totals."],
      quote: "Check the ones. If they make $10$ or more, use the regrouping method.",
      visualLabel: "Tens rods and ones counters join to make a total",
      activityTitle: "Game: Piko Builds with Number Blocks",
      activityDescription: "Help Piko join tens rods and ones counters. Pick the right total to light up the stars!",
      examples: [
        { difficulty: "easy", title: "Two friendly numbers", question: "Calculate $23+14$.", a: 23, b: 14, operation: "add" },
        { difficulty: "easy", title: "Tens meet tens", question: "What is $45+32$?", a: 45, b: 32, operation: "add" },
        { difficulty: "medium", title: "Ones almost make ten", question: "Solve $31+28$.", a: 31, b: 28, operation: "add" },
        { difficulty: "medium", title: "Add carefully", question: "Find the sum of $54+15$.", a: 54, b: 15, operation: "add" },
        { difficulty: "hard", title: "A tower of tens", question: "What is $72+17$?", a: 72, b: 17, operation: "add" },
      ],
    },
    "k2-add-with-carry": {
      title: "Addition with Regrouping",
      subtitle: "When the ones make a new ten, carry that ten into the tens column.",
      highlightTerm: "Regrouping",
      summary: "is used when the ones total is $10$ or more. Trade ten ones for one ten, then add that ten in the tens column.",
      stepsTitle: "Column addition with carrying",
      steps: ["Line up the tens and ones columns.", "Add the ones. Write the ones digit and carry the ten.", "Add the tens and the carried ten.", "Read the total from the tens and ones."],
      quote: "$8+7=15$: write $5$ in the ones column and carry $1$ ten.",
      visualLabel: "Ones hop together to make one extra ten",
      activityTitle: "Game: The Carrying Machine",
      activityDescription: "Drop ones counters into the machine. When it collects ten, it trades them for a ten rod!",
      examples: [
        { difficulty: "easy", title: "Ones make a ten", question: "Calculate $28+17$ using columns.", a: 28, b: 17, operation: "add" },
        { difficulty: "easy", title: "Carry one ten", question: "What is $36+27$?", a: 36, b: 27, operation: "add" },
        { difficulty: "medium", title: "Two large ones digits", question: "Solve $48+35$.", a: 48, b: 35, operation: "add" },
        { difficulty: "medium", title: "Tens grow too", question: "Add $56+38$ using the column method.", a: 56, b: 38, operation: "add" },
        { difficulty: "hard", title: "Almost one hundred", question: "What is the sum of $67+28$?", a: 67, b: 28, operation: "add" },
      ],
    },
    "k2-subtract-no-borrow": {
      title: "Subtraction Without Borrowing",
      subtitle: "Subtract ones from ones and tens from tens.",
      highlightTerm: "Subtraction without borrowing",
      summary: "can be done directly when the ones digit being subtracted is not greater than the starting ones digit. Subtract the ones column, then the tens column.",
      stepsTitle: "Steps for subtraction without borrowing",
      steps: ["Line up the numbers by place value.", "Subtract the ones first.", "Subtract the tens.", "Combine the remaining tens and ones."],
      quote: "If the subtracted ones digit is greater, do not force it. Use the borrowing method.",
      visualLabel: "Ones counters are taken away while the tens rods stay",
      activityTitle: "Game: Piko Takes Away Counters",
      activityDescription: "See how many counters remain after some are taken away. A correct answer makes Piko cheer!",
      examples: [
        { difficulty: "easy", title: "Take away some ones", question: "Calculate $58-24$.", a: 58, b: 24, operation: "subtract" },
        { difficulty: "easy", title: "Subtract tens and ones", question: "What is $76-31$?", a: 76, b: 31, operation: "subtract" },
        { difficulty: "medium", title: "Find what is left", question: "Solve $89-47$.", a: 89, b: 47, operation: "subtract" },
        { difficulty: "medium", title: "Subtract in two columns", question: "Calculate $64-22$.", a: 64, b: 22, operation: "subtract" },
        { difficulty: "hard", title: "Find the larger remainder", question: "What is $97-53$?", a: 97, b: 53, operation: "subtract" },
      ],
    },
    "k2-subtract-with-borrow": {
      title: "Subtraction with Borrowing",
      subtitle: "Trade one ten for ten ones so you can finish the subtraction.",
      highlightTerm: "Borrowing",
      summary: "is used when the ones digit being subtracted is greater than the starting ones digit. Trade one ten for ten ones, then subtract the ones and tens.",
      stepsTitle: "Column subtraction with borrowing",
      steps: ["Line up the tens and ones columns.", "If the top ones are too small, borrow one ten.", "Add $10$ to the ones, then subtract them.", "Subtract the remaining tens."],
      quote: "Borrowing does not change the total: one ten has the same value as ten ones.",
      visualLabel: "One tens rod trades places for ten ones counters",
      activityTitle: "Game: Piko's Ten-for-Ones Swap",
      activityDescription: "Help Piko trade a tens rod for ten small counters, then count what remains.",
      examples: [
        { difficulty: "easy", title: "Trade one ten", question: "Calculate $52-28$ using columns.", a: 52, b: 28, operation: "subtract" },
        { difficulty: "easy", title: "The ones need help", question: "What is $71-36$?", a: 71, b: 36, operation: "subtract" },
        { difficulty: "medium", title: "Borrow one ten", question: "Solve $83-47$.", a: 83, b: 47, operation: "subtract" },
        { difficulty: "medium", title: "Zero in the ones", question: "Calculate $90-56$.", a: 90, b: 56, operation: "subtract" },
        { difficulty: "hard", title: "A big ones digit to subtract", question: "What is $64-29$?", a: 64, b: 29, operation: "subtract" },
      ],
    },
    "k2-operation-family": {
      title: "The Relationship Between Addition and Subtraction",
      subtitle: "These two operations help each other in one fact family.",
      highlightTerm: "Fact family",
      summary: "addition and subtraction are connected. If $a+b=c$, then $c-a=b$ and $c-b=a$. Addition joins parts, while subtraction finds a missing part.",
      stepsTitle: "How to see the connection",
      steps: ["Identify the two parts and the whole.", "Join the parts with addition.", "Use the whole to write a subtraction sentence.", "Check that both operations fit the same numbers."],
      quote: "If $24+13=37$, then $37-13=24$ and $37-24=13$.",
      visualLabel: "Three numbers connect to make a fact family",
      activityTitle: "Game: Piko's Number Family",
      activityDescription: "Complete a number family. Addition and subtraction open each other's doors!",
      examples: [
        { difficulty: "easy", title: "Parts make a whole", question: "There are $24$ objects and $13$ more are added. How many are there?", a: 24, b: 13, operation: "add" },
        { difficulty: "easy", title: "Find the part left", question: "There are $49$ objects. $21$ are taken away. How many remain?", a: 49, b: 21, operation: "subtract" },
        { difficulty: "medium", title: "Check with the inverse", question: "Calculate $32+25$, then use subtraction to check it.", a: 32, b: 25, operation: "add" },
        { difficulty: "medium", title: "The whole is known", question: "There are $68$ objects. $35$ are used. How many are left?", a: 68, b: 35, operation: "subtract" },
        { difficulty: "hard", title: "A complete fact family", question: "Calculate $42+18$. Which subtraction sentence can check it?", a: 42, b: 18, operation: "add" },
      ],
    },
  },
};

const msMY: Translation = {
  common: {
    grade2Label: "TAHUN 2 · MATEMATIK",
    solutionTemplates: {
      addWithCarry: [
        "Tambah unit: ${{onesA}}+{{onesB}}={{onesTotal}}$. Tulis ${{onesRemainder}}$ pada tempat unit dan kumpulkan $1$ puluh.",
        "Tambah puluh berserta puluh yang dikumpulkan: ${{tensA}}+{{tensB}}+10={{tensWithCarry}}$.",
        "Gabungkan puluh dan unit: ${{tensWithCarry}}+{{onesRemainder}}={{result}}$.",
      ],
      subtractWithBorrow: [
        "Tukar $1$ puluh kepada $10$ unit: ${{onesA}}+10={{onesAfterBorrow}}$ dan puluh menjadi ${{tensAfterBorrow}}$.",
        "Tolak unit: ${{onesAfterBorrow}}-{{onesB}}={{onesResult}}$.",
        "Tolak puluh dan gabungkan: ${{tensAfterBorrow}}-{{tensB}}+{{onesResult}}={{result}}$.",
      ],
      factAdd: ["Gabungkan dua bahagian: ${{a}}+{{b}}={{result}}$.", "Semak dengan penolakan: ${{result}}-{{b}}={{a}}$.", "Ketiga-tiga nombor ini berada dalam keluarga fakta yang sama."],
      factSubtract: ["Tolak satu bahagian daripada jumlah keseluruhan: ${{a}}-{{b}}={{result}}$.", "Semak dengan penambahan: ${{result}}+{{b}}={{a}}$.", "Penambahan dan penolakan menggunakan keluarga fakta yang sama."],
    },
  },
  lessons: {
    "k2-add-no-carry": {
      title: "Penambahan Tanpa Mengumpul Semula",
      subtitle: "Tambah unit dan puluh dengan teratur tanpa menukar nilai tempat.",
      highlightTerm: "Penambahan tanpa mengumpul semula",
      summary: "dilakukan dengan menambah unit dan puluh pada lajurnya masing-masing. Cara ini sesuai apabila jumlah unit kurang daripada $10$, jadi tiada puluh baharu perlu dikumpulkan.",
      stepsTitle: "Langkah menambah tanpa mengumpul semula",
      steps: ["Susun nombor supaya unit dan puluh berada dalam lajur yang sama.", "Tambah unit dahulu.", "Tambah puluh.", "Gabungkan kedua-dua nilai tempat."],
      quote: "Semak unit. Jika jumlahnya $10$ atau lebih, gunakan kaedah mengumpul semula.",
      visualLabel: "Batang puluh dan keping unit bergabung menjadi hasil",
      activityTitle: "Permainan: Piko Membina Blok Nombor",
      activityDescription: "Bantu Piko menggabungkan batang puluh dan keping unit. Pilih jumlah yang betul untuk menyalakan bintang!",
      examples: [
        { difficulty: "easy", title: "Dua nombor mudah", question: "Cari hasil $23+14$.", a: 23, b: 14, operation: "add" },
        { difficulty: "easy", title: "Puluh bertemu puluh", question: "Berapakah hasil $45+32$?", a: 45, b: 32, operation: "add" },
        { difficulty: "medium", title: "Unit hampir sepuluh", question: "Selesaikan $31+28$.", a: 31, b: 28, operation: "add" },
        { difficulty: "medium", title: "Tambah dengan teliti", question: "Cari jumlah $54+15$.", a: 54, b: 15, operation: "add" },
        { difficulty: "hard", title: "Menara puluh", question: "Berapakah hasil $72+17$?", a: 72, b: 17, operation: "add" },
      ],
    },
    "k2-add-with-carry": {
      title: "Penambahan dengan Pengumpulan Semula",
      subtitle: "Apabila unit membentuk puluh baharu, kumpulkan puluh itu pada lajurnya.",
      highlightTerm: "Pengumpulan semula",
      summary: "digunakan apabila jumlah unit mencapai $10$ atau lebih. Tukarkan sepuluh unit kepada satu puluh, kemudian tambah puluh itu pada lajur puluh.",
      stepsTitle: "Penambahan bentuk lazim dengan mengumpul",
      steps: ["Susun lajur puluh dan unit dengan sejajar.", "Tambah unit. Tulis digit unit dan kumpulkan puluh.", "Tambah puluh bersama puluh yang dikumpulkan.", "Baca hasil daripada puluh dan unit."],
      quote: "$8+7=15$: tulis $5$ pada lajur unit dan kumpulkan $1$ puluh.",
      visualLabel: "Unit melompat bersama untuk membentuk satu puluh tambahan",
      activityTitle: "Permainan: Mesin Kumpul Puluh",
      activityDescription: "Masukkan keping unit ke dalam mesin. Apabila cukup sepuluh, mesin menukarkannya menjadi batang puluh!",
      examples: [
        { difficulty: "easy", title: "Unit membentuk puluh", question: "Hitung $28+17$ menggunakan bentuk lazim.", a: 28, b: 17, operation: "add" },
        { difficulty: "easy", title: "Kumpulkan satu puluh", question: "Berapakah hasil $36+27$?", a: 36, b: 27, operation: "add" },
        { difficulty: "medium", title: "Dua digit unit besar", question: "Selesaikan penambahan $48+35$.", a: 48, b: 35, operation: "add" },
        { difficulty: "medium", title: "Puluh turut bertambah", question: "Hitung $56+38$ dengan kaedah bentuk lazim.", a: 56, b: 38, operation: "add" },
        { difficulty: "hard", title: "Hampir seratus", question: "Berapakah jumlah $67+28$?", a: 67, b: 28, operation: "add" },
      ],
    },
    "k2-subtract-no-borrow": {
      title: "Penolakan Tanpa Mengumpul Semula",
      subtitle: "Tolak unit daripada unit dan puluh daripada puluh.",
      highlightTerm: "Penolakan tanpa mengumpul semula",
      summary: "boleh dilakukan terus apabila digit unit yang ditolak tidak lebih besar daripada unit asal. Tolak lajur unit dahulu, kemudian lajur puluh.",
      stepsTitle: "Langkah menolak tanpa mengumpul semula",
      steps: ["Susun nombor mengikut nilai tempat.", "Tolak unit dahulu.", "Tolak puluh.", "Gabungkan baki puluh dan unit."],
      quote: "Jika unit yang ditolak lebih besar, gunakan kaedah meminjam.",
      visualLabel: "Keping unit diambil sementara batang puluh kekal",
      activityTitle: "Permainan: Piko Mengambil Keping",
      activityDescription: "Lihat baki keping selepas sebahagiannya diambil. Jawapan betul membuat Piko bersorak!",
      examples: [
        { difficulty: "easy", title: "Ambil beberapa unit", question: "Hitung $58-24$.", a: 58, b: 24, operation: "subtract" },
        { difficulty: "easy", title: "Tolak puluh dan unit", question: "Berapakah hasil $76-31$?", a: 76, b: 31, operation: "subtract" },
        { difficulty: "medium", title: "Cari baki benda", question: "Selesaikan $89-47$.", a: 89, b: 47, operation: "subtract" },
        { difficulty: "medium", title: "Tolak dua nilai tempat", question: "Hitung $64-22$.", a: 64, b: 22, operation: "subtract" },
        { difficulty: "hard", title: "Cari baki yang banyak", question: "Berapakah hasil $97-53$?", a: 97, b: 53, operation: "subtract" },
      ],
    },
    "k2-subtract-with-borrow": {
      title: "Penolakan dengan Meminjam",
      subtitle: "Tukar satu puluh kepada sepuluh unit supaya penolakan dapat diteruskan.",
      highlightTerm: "Meminjam",
      summary: "digunakan apabila unit yang ditolak lebih besar daripada unit asal. Tukar satu puluh kepada sepuluh unit, kemudian tolak unit dan puluh.",
      stepsTitle: "Penolakan bentuk lazim dengan meminjam",
      steps: ["Susun lajur puluh dan unit dengan sejajar.", "Jika unit di atas terlalu kecil, pinjam satu puluh.", "Tambah $10$ pada unit, kemudian tolak.", "Tolak puluh yang tinggal."],
      quote: "Meminjam tidak mengubah jumlah: satu puluh sama nilainya dengan sepuluh unit.",
      visualLabel: "Satu batang puluh ditukar menjadi sepuluh keping unit",
      activityTitle: "Permainan: Tukar Puluh Piko",
      activityDescription: "Bantu Piko menukar satu batang puluh kepada sepuluh keping kecil, kemudian kira bakinya.",
      examples: [
        { difficulty: "easy", title: "Tukar satu puluh", question: "Hitung $52-28$ dengan bentuk lazim.", a: 52, b: 28, operation: "subtract" },
        { difficulty: "easy", title: "Unit perlukan bantuan", question: "Berapakah hasil $71-36$?", a: 71, b: 36, operation: "subtract" },
        { difficulty: "medium", title: "Pinjam satu puluh", question: "Selesaikan $83-47$.", a: 83, b: 47, operation: "subtract" },
        { difficulty: "medium", title: "Sifar pada unit", question: "Hitung penolakan $90-56$.", a: 90, b: 56, operation: "subtract" },
        { difficulty: "hard", title: "Digit unit yang besar", question: "Berapakah hasil $64-29$?", a: 64, b: 29, operation: "subtract" },
      ],
    },
    "k2-operation-family": {
      title: "Hubungan Penambahan dan Penolakan",
      subtitle: "Kedua-dua operasi saling membantu dalam satu keluarga fakta.",
      highlightTerm: "Keluarga fakta",
      summary: "penambahan dan penolakan saling berkaitan. Jika $a+b=c$, maka $c-a=b$ dan $c-b=a$. Penambahan menggabungkan bahagian, manakala penolakan mencari bahagian yang belum diketahui.",
      stepsTitle: "Cara melihat hubungannya",
      steps: ["Kenal pasti dua bahagian dan jumlah keseluruhan.", "Gabungkan bahagian dengan penambahan.", "Gunakan jumlah keseluruhan untuk menulis ayat penolakan.", "Semak bahawa kedua-dua operasi menggunakan nombor yang sama."],
      quote: "Jika $24+13=37$, maka $37-13=24$ dan $37-24=13$.",
      visualLabel: "Tiga nombor dihubungkan sebagai keluarga fakta",
      activityTitle: "Permainan: Keluarga Nombor Piko",
      activityDescription: "Lengkapkan satu keluarga nombor. Penambahan dan penolakan saling membuka pintu!",
      examples: [
        { difficulty: "easy", title: "Bahagian menjadi jumlah", question: "Ada $24$ benda dan ditambah $13$ lagi. Berapakah jumlahnya?", a: 24, b: 13, operation: "add" },
        { difficulty: "easy", title: "Cari baki bahagian", question: "Daripada $49$ benda, $21$ diambil. Berapakah bakinya?", a: 49, b: 21, operation: "subtract" },
        { difficulty: "medium", title: "Semak dengan operasi songsang", question: "Hitung $32+25$, kemudian semak dengan penolakan.", a: 32, b: 25, operation: "add" },
        { difficulty: "medium", title: "Jumlah keseluruhan diketahui", question: "Ada $68$ benda. Sebanyak $35$ telah digunakan. Berapa yang tinggal?", a: 68, b: 35, operation: "subtract" },
        { difficulty: "hard", title: "Keluarga fakta lengkap", question: "Hitung $42+18$. Ayat penolakan manakah yang boleh menyemak hasilnya?", a: 42, b: 18, operation: "add" },
      ],
    },
  },
};

const ja: Translation = {
  common: {
    grade2Label: "小学2年 · 計算",
    solutionTemplates: {
      addWithCarry: [
        "一の位を足します。${{onesA}}+{{onesB}}={{onesTotal}}$です。一の位に${{onesRemainder}}$を書き、十を$1$くり上げます。",
        "十の位とくり上げた十を足します。${{tensA}}+{{tensB}}+10={{tensWithCarry}}$です。",
        "十の位と一の位を合わせます。${{tensWithCarry}}+{{onesRemainder}}={{result}}$です。",
      ],
      subtractWithBorrow: [
        "十を$1$くり下げて一を$10$増やします。${{onesA}}+10={{onesAfterBorrow}}$、十の値は${{tensAfterBorrow}}$です。",
        "一の位を引きます。${{onesAfterBorrow}}-{{onesB}}={{onesResult}}$です。",
        "十の位を引いて合わせます。${{tensAfterBorrow}}-{{tensB}}+{{onesResult}}={{result}}$です。",
      ],
      factAdd: ["二つの部分を合わせます。${{a}}+{{b}}={{result}}$です。", "引き算で確かめます。${{result}}-{{b}}={{a}}$です。", "この三つの数は同じ計算の仲間です。"],
      factSubtract: ["全体から一つの部分を引きます。${{a}}-{{b}}={{result}}$です。", "足し算で確かめます。${{result}}+{{b}}={{a}}$です。", "足し算と引き算は同じ数の仲間を使います。"],
    },
  },
  lessons: {
    "k2-add-no-carry": {
      title: "くり上がりのないたし算",
      subtitle: "位をそろえて、一の位と十の位を順番に足そう。",
      highlightTerm: "くり上がりのないたし算",
      summary: "では、一の位と十の位をそれぞれの場所で足します。一の位の合計が$10$より小さいときは、新しい十をくり上げる必要がありません。",
      stepsTitle: "くり上がりのないたし算",
      steps: ["一の位と十の位をそろえて書きます。", "一の位から足します。", "十の位を足します。", "それぞれの値を合わせます。"],
      quote: "一の位の合計を確認しよう。$10$以上なら、くり上がりを使います。",
      visualLabel: "十の棒と一のコインが合わさって答えになる",
      activityTitle: "ゲーム：ピコと数字ブロック",
      activityDescription: "十の棒と一のコインを合わせるピコを手伝おう。正しい答えを選ぶと星が光るよ！",
      examples: [
        { difficulty: "easy", title: "二つの数を足す", question: "$23+14$を計算しましょう。", a: 23, b: 14, operation: "add" },
        { difficulty: "easy", title: "十のまとまり", question: "$45+32$はいくつですか。", a: 45, b: 32, operation: "add" },
        { difficulty: "medium", title: "一の位が十に近い", question: "$31+28$を計算しましょう。", a: 31, b: 28, operation: "add" },
        { difficulty: "medium", title: "ていねいに足そう", question: "$54+15$の答えを求めましょう。", a: 54, b: 15, operation: "add" },
        { difficulty: "hard", title: "十のタワー", question: "$72+17$はいくつですか。", a: 72, b: 17, operation: "add" },
      ],
    },
    "k2-add-with-carry": {
      title: "くり上がりのあるたし算",
      subtitle: "一の位が十を作ったら、その十を十の位にくり上げよう。",
      highlightTerm: "くり上がり",
      summary: "は、一の位の合計が$10$以上のときに使います。一を$10$こ集めて十を一つ作り、その十を十の位に加えます。",
      stepsTitle: "筆算でくり上げる方法",
      steps: ["十の位と一の位をそろえます。", "一の位を足し、一の位を書いて十をくり上げます。", "十の位とくり上げた十を足します。", "十の位と一の位を合わせて答えにします。"],
      quote: "$8+7=15$なら、一の位に$5$を書き、十を$1$くり上げます。",
      visualLabel: "一のコインが集まり、十の棒に変わる",
      activityTitle: "ゲーム：くり上がりマシン",
      activityDescription: "一のコインをマシンに入れよう。十こ集まると、十の棒に変身するよ！",
      examples: [
        { difficulty: "easy", title: "一の位で十を作る", question: "筆算で$28+17$を計算しましょう。", a: 28, b: 17, operation: "add" },
        { difficulty: "easy", title: "十を一つくり上げる", question: "$36+27$はいくつですか。", a: 36, b: 27, operation: "add" },
        { difficulty: "medium", title: "大きな一の位どうし", question: "$48+35$を計算しましょう。", a: 48, b: 35, operation: "add" },
        { difficulty: "medium", title: "十の位も増える", question: "筆算で$56+38$を計算しましょう。", a: 56, b: 38, operation: "add" },
        { difficulty: "hard", title: "百に近づこう", question: "$67+28$の和はいくつですか。", a: 67, b: 28, operation: "add" },
      ],
    },
    "k2-subtract-no-borrow": {
      title: "くり下がりのないひき算",
      subtitle: "一の位どうし、十の位どうしを引こう。",
      highlightTerm: "くり下がりのないひき算",
      summary: "では、上の一の位が引く一の位以上のとき、そのまま計算できます。一の位を引いてから、十の位を引きます。",
      stepsTitle: "くり下がりのないひき算",
      steps: ["位をそろえて数を書きます。", "一の位から引きます。", "十の位を引きます。", "残った十と一を合わせます。"],
      quote: "引く一の位のほうが大きいときは、くり下がりを使おう。",
      visualLabel: "一のコインを取り、十の棒はそのまま残す",
      activityTitle: "ゲーム：ピコがコインをお片づけ",
      activityDescription: "いくつ残ったかを見てみよう。正解するとピコが大喜び！",
      examples: [
        { difficulty: "easy", title: "一をいくつか取る", question: "$58-24$を計算しましょう。", a: 58, b: 24, operation: "subtract" },
        { difficulty: "easy", title: "十と一を引く", question: "$76-31$はいくつですか。", a: 76, b: 31, operation: "subtract" },
        { difficulty: "medium", title: "残りを見つける", question: "$89-47$を計算しましょう。", a: 89, b: 47, operation: "subtract" },
        { difficulty: "medium", title: "二つの位を引く", question: "$64-22$を計算しましょう。", a: 64, b: 22, operation: "subtract" },
        { difficulty: "hard", title: "残りはいくつ？", question: "$97-53$はいくつですか。", a: 97, b: 53, operation: "subtract" },
      ],
    },
    "k2-subtract-with-borrow": {
      title: "くり下がりのあるひき算",
      subtitle: "十を一つ一に替えて、ひき算を続けよう。",
      highlightTerm: "くり下がり",
      summary: "は、引く一の位が上の一の位より大きいときに使います。十を一つ十の一に替えてから、一の位と十の位を引きます。",
      stepsTitle: "筆算でくり下げる方法",
      steps: ["十の位と一の位をそろえます。", "一の位が足りなければ、十を一つくり下げます。", "一の位に$10$を足して引きます。", "残った十の位を引きます。"],
      quote: "十を一つくり下げても、数の大きさは変わりません。十は一が$10$こです。",
      visualLabel: "十の棒が一のコイン十枚に変わる",
      activityTitle: "ゲーム：ピコの十と一の交換",
      activityDescription: "十の棒を十枚のコインに交換して、残った数を数えるピコを手伝おう。",
      examples: [
        { difficulty: "easy", title: "十を一つ交換", question: "筆算で$52-28$を計算しましょう。", a: 52, b: 28, operation: "subtract" },
        { difficulty: "easy", title: "一の位を助けよう", question: "$71-36$はいくつですか。", a: 71, b: 36, operation: "subtract" },
        { difficulty: "medium", title: "十を一つくり下げる", question: "$83-47$を計算しましょう。", a: 83, b: 47, operation: "subtract" },
        { difficulty: "medium", title: "一の位が0", question: "$90-56$を計算しましょう。", a: 90, b: 56, operation: "subtract" },
        { difficulty: "hard", title: "大きな一の位を引く", question: "$64-29$はいくつですか。", a: 64, b: 29, operation: "subtract" },
      ],
    },
    "k2-operation-family": {
      title: "たし算とひき算の関係",
      subtitle: "二つの計算は、一つの計算ファミリーで助け合うよ。",
      highlightTerm: "計算ファミリー",
      summary: "たし算とひき算はつながっています。$a+b=c$なら、$c-a=b$、$c-b=a$です。たし算は部分を合わせ、ひき算は分からない部分を見つけます。",
      stepsTitle: "つながりの見つけ方",
      steps: ["二つの部分と全体の数を見つけます。", "たし算で二つの部分を合わせます。", "全体の数を使ってひき算の式を作ります。", "二つの計算が同じ数を使っているか確かめます。"],
      quote: "$24+13=37$なら、$37-13=24$、$37-24=13$です。",
      visualLabel: "三つの数が計算ファミリーとしてつながる",
      activityTitle: "ゲーム：ピコの数字ファミリー",
      activityDescription: "数字の家族を完成させよう。たし算とひき算が、お互いの扉を開けるよ！",
      examples: [
        { difficulty: "easy", title: "部分を合わせる", question: "$24$こに$13$こを足します。全部でいくつですか。", a: 24, b: 13, operation: "add" },
        { difficulty: "easy", title: "残った部分を見つける", question: "$49$こから$21$こを取ります。いくつ残りますか。", a: 49, b: 21, operation: "subtract" },
        { difficulty: "medium", title: "逆の計算で確かめる", question: "$32+25$を計算し、ひき算で確かめましょう。", a: 32, b: 25, operation: "add" },
        { difficulty: "medium", title: "全体の数が分かっている", question: "$68$こあります。$35$こ使いました。いくつ残っていますか。", a: 68, b: 35, operation: "subtract" },
        { difficulty: "hard", title: "計算ファミリーを完成", question: "$42+18$を計算しましょう。答えを確かめるひき算はどれですか。", a: 42, b: 18, operation: "add" },
      ],
    },
  },
};

const zhCN: Translation = {
  common: {
    grade2Label: "二年级 · 计算",
    solutionTemplates: {
      addWithCarry: [
        "先加个位：${{onesA}}+{{onesB}}={{onesTotal}}$。个位写${{onesRemainder}}$，向十位进$1$个十。",
        "十位加上进位：${{tensA}}+{{tensB}}+10={{tensWithCarry}}$。",
        "合并十位和个位：${{tensWithCarry}}+{{onesRemainder}}={{result}}$。",
      ],
      subtractWithBorrow: [
        "把$1$个十换成$10$个一：${{onesA}}+10={{onesAfterBorrow}}$，十位变成${{tensAfterBorrow}}$。",
        "计算个位：${{onesAfterBorrow}}-{{onesB}}={{onesResult}}$。",
        "计算十位并合并：${{tensAfterBorrow}}-{{tensB}}+{{onesResult}}={{result}}$。",
      ],
      factAdd: ["把两个部分合起来：${{a}}+{{b}}={{result}}$。", "用减法检查：${{result}}-{{b}}={{a}}$。", "这三个数属于同一个加减法数族。"],
      factSubtract: ["从整体中减去一个部分：${{a}}-{{b}}={{result}}$。", "用加法检查：${{result}}+{{b}}={{a}}$。", "加法和减法使用同一组数。"],
    },
  },
  lessons: {
    "k2-add-no-carry": {
      title: "不进位加法",
      subtitle: "把个位和十位对齐，分别相加，不用换位。",
      highlightTerm: "不进位加法",
      summary: "是把个位和十位分别相加。当个位的和小于$10$时，不需要把个位换成新的十位。",
      stepsTitle: "不进位加法步骤",
      steps: ["让两个数的个位和十位分别对齐。", "先加个位。", "再加十位。", "合并两个数位的结果。"],
      quote: "先检查个位。如果和达到$10$或更多，就要使用进位方法。",
      visualLabel: "十位积木和个位圆片合成总数",
      activityTitle: "游戏：皮可搭数字积木",
      activityDescription: "帮皮可把十位积木和个位圆片合起来。选对总数，星星就会亮起来！",
      examples: [
        { difficulty: "easy", title: "两个简单的数", question: "计算$23+14$。", a: 23, b: 14, operation: "add" },
        { difficulty: "easy", title: "十位相加", question: "$45+32$等于多少？", a: 45, b: 32, operation: "add" },
        { difficulty: "medium", title: "个位接近十", question: "算一算$31+28$。", a: 31, b: 28, operation: "add" },
        { difficulty: "medium", title: "仔细相加", question: "求$54+15$的和。", a: 54, b: 15, operation: "add" },
        { difficulty: "hard", title: "十位积木塔", question: "$72+17$等于多少？", a: 72, b: 17, operation: "add" },
      ],
    },
    "k2-add-with-carry": {
      title: "进位加法",
      subtitle: "个位凑成一个十时，把这个十进到十位。",
      highlightTerm: "进位",
      summary: "用于个位的和达到$10$或更多的情况。把$10$个一换成$1$个十，再把这个十加到十位。",
      stepsTitle: "竖式进位步骤",
      steps: ["对齐十位和个位。", "先加个位，写下个位数字，再向十位进位。", "十位加上进位的十。", "合并十位和个位，读出结果。"],
      quote: "$8+7=15$：个位写$5$，向十位进$1$个十。",
      visualLabel: "个位圆片聚在一起变成一个十位积木",
      activityTitle: "游戏：进位小机器",
      activityDescription: "把个位圆片放进机器。凑够十个时，机器会把它们变成一块十位积木！",
      examples: [
        { difficulty: "easy", title: "个位凑成十", question: "用竖式计算$28+17$。", a: 28, b: 17, operation: "add" },
        { difficulty: "easy", title: "进一个十", question: "$36+27$等于多少？", a: 36, b: 27, operation: "add" },
        { difficulty: "medium", title: "两个较大的个位数", question: "算一算$48+35$。", a: 48, b: 35, operation: "add" },
        { difficulty: "medium", title: "十位也增加", question: "用竖式计算$56+38$。", a: 56, b: 38, operation: "add" },
        { difficulty: "hard", title: "接近一百", question: "$67+28$的和是多少？", a: 67, b: 28, operation: "add" },
      ],
    },
    "k2-subtract-no-borrow": {
      title: "不退位减法",
      subtitle: "个位减个位，十位减十位。",
      highlightTerm: "不退位减法",
      summary: "可以直接计算的条件是：被减数的个位不小于减数的个位。先算个位，再算十位。",
      stepsTitle: "不退位减法步骤",
      steps: ["按数位对齐两个数。", "先算个位。", "再算十位。", "合并剩下的十和一。"],
      quote: "如果个位不够减，就使用退位方法。",
      visualLabel: "拿走个位圆片，十位积木保留下来",
      activityTitle: "游戏：皮可拿走圆片",
      activityDescription: "看看拿走一些圆片后还剩多少。答对了，皮可就会欢呼！",
      examples: [
        { difficulty: "easy", title: "拿走一些个位", question: "计算$58-24$。", a: 58, b: 24, operation: "subtract" },
        { difficulty: "easy", title: "减去十位和个位", question: "$76-31$等于多少？", a: 76, b: 31, operation: "subtract" },
        { difficulty: "medium", title: "找出剩下的数量", question: "算一算$89-47$。", a: 89, b: 47, operation: "subtract" },
        { difficulty: "medium", title: "两个数位都要减", question: "计算$64-22$。", a: 64, b: 22, operation: "subtract" },
        { difficulty: "hard", title: "求剩余的数量", question: "$97-53$等于多少？", a: 97, b: 53, operation: "subtract" },
      ],
    },
    "k2-subtract-with-borrow": {
      title: "退位减法",
      subtitle: "把一个十换成十个一，再继续计算。",
      highlightTerm: "退位",
      summary: "用于减数的个位大于被减数个位的情况。把一个十换成十个一，再分别计算个位和十位。",
      stepsTitle: "竖式退位步骤",
      steps: ["对齐十位和个位。", "个位不够减时，从十位退一个十。", "个位加$10$后再相减。", "减去剩下的十位。"],
      quote: "退位不会改变总数：一个十和十个一的大小相同。",
      visualLabel: "一块十位积木换成十个个位圆片",
      activityTitle: "游戏：皮可交换十和一",
      activityDescription: "帮皮可把一块十位积木换成十个小圆片，再数一数剩下多少。",
      examples: [
        { difficulty: "easy", title: "换一个十", question: "用竖式计算$52-28$。", a: 52, b: 28, operation: "subtract" },
        { difficulty: "easy", title: "个位需要帮助", question: "$71-36$等于多少？", a: 71, b: 36, operation: "subtract" },
        { difficulty: "medium", title: "退一个十", question: "算一算$83-47$。", a: 83, b: 47, operation: "subtract" },
        { difficulty: "medium", title: "个位是0", question: "计算$90-56$。", a: 90, b: 56, operation: "subtract" },
        { difficulty: "hard", title: "减去较大的个位数", question: "$64-29$等于多少？", a: 64, b: 29, operation: "subtract" },
      ],
    },
    "k2-operation-family": {
      title: "加法和减法的关系",
      subtitle: "这两种运算可以在同一个数字家族里互相帮助。",
      highlightTerm: "数字家族",
      summary: "加法和减法相互关联。如果$a+b=c$，那么$c-a=b$并且$c-b=a$。加法把部分合起来，减法可以找出未知的部分。",
      stepsTitle: "怎样找到它们的联系",
      steps: ["找出两个部分和整体数量。", "用加法把两个部分合起来。", "用整体数量写出减法算式。", "检查两种运算是否使用同一组数。"],
      quote: "如果$24+13=37$，那么$37-13=24$，$37-24=13$。",
      visualLabel: "三个数字连成一个加减法数族",
      activityTitle: "游戏：皮可的数字家族",
      activityDescription: "完成数字家族。加法和减法会为彼此打开大门！",
      examples: [
        { difficulty: "easy", title: "部分合成整体", question: "有$24$个物品，又增加$13$个。一共有多少个？", a: 24, b: 13, operation: "add" },
        { difficulty: "easy", title: "找出剩下的部分", question: "有$49$个物品，拿走$21$个。还剩多少个？", a: 49, b: 21, operation: "subtract" },
        { difficulty: "medium", title: "用相反运算检查", question: "计算$32+25$，再用减法检查。", a: 32, b: 25, operation: "add" },
        { difficulty: "medium", title: "已知整体数量", question: "一共有$68$个物品，用掉了$35$个。还剩多少个？", a: 68, b: 35, operation: "subtract" },
        { difficulty: "hard", title: "完整的数字家族", question: "计算$42+18$。哪一个减法算式可以检查结果？", a: 42, b: 18, operation: "add" },
      ],
    },
  },
};

const ru: Translation = {
  common: {
    grade2Label: "2 КЛАСС · СЧЁТ",
    solutionTemplates: {
      addWithCarry: [
        "Сложи единицы: ${{onesA}}+{{onesB}}={{onesTotal}}$. Запиши ${{onesRemainder}}$ в разряд единиц, а $1$ десяток перенеси.",
        "Сложи десятки и перенесённый десяток: ${{tensA}}+{{tensB}}+10={{tensWithCarry}}$.",
        "Соедини десятки и единицы: ${{tensWithCarry}}+{{onesRemainder}}={{result}}$.",
      ],
      subtractWithBorrow: [
        "Замени $1$ десяток на $10$ единиц: ${{onesA}}+10={{onesAfterBorrow}}$, а десятки станут равны ${{tensAfterBorrow}}$.",
        "Вычти единицы: ${{onesAfterBorrow}}-{{onesB}}={{onesResult}}$.",
        "Вычти десятки и соедини результат: ${{tensAfterBorrow}}-{{tensB}}+{{onesResult}}={{result}}$.",
      ],
      factAdd: ["Соедини две части: ${{a}}+{{b}}={{result}}$.", "Проверь вычитанием: ${{result}}-{{b}}={{a}}$.", "Эти три числа принадлежат одной семье примеров."],
      factSubtract: ["Вычти часть из целого: ${{a}}-{{b}}={{result}}$.", "Проверь сложением: ${{result}}+{{b}}={{a}}$.", "Сложение и вычитание используют одну семью чисел."],
    },
  },
  lessons: {
    "k2-add-no-carry": {
      title: "Сложение без переноса",
      subtitle: "Складывай единицы и десятки в своих разрядах.",
      highlightTerm: "Сложение без переноса",
      summary: "выполняют, складывая единицы и десятки отдельно. Этот способ подходит, если сумма единиц меньше $10$ и новый десяток переносить не нужно.",
      stepsTitle: "Как складывать без переноса",
      steps: ["Запиши числа так, чтобы единицы и десятки стояли друг под другом.", "Сначала сложи единицы.", "Сложи десятки.", "Соедини значения разрядов."],
      quote: "Проверь сумму единиц. Если получилось $10$ или больше, используй перенос.",
      visualLabel: "Палочки-десятки и фишки-единицы соединяются в сумму",
      activityTitle: "Игра: Пико строит из числовых блоков",
      activityDescription: "Помоги Пико соединить десятки и единицы. Выбери верную сумму, чтобы зажглись звёзды!",
      examples: [
        { difficulty: "easy", title: "Два простых числа", question: "Вычисли $23+14$.", a: 23, b: 14, operation: "add" },
        { difficulty: "easy", title: "Десятки складываются", question: "Чему равно $45+32$?", a: 45, b: 32, operation: "add" },
        { difficulty: "medium", title: "Единицы почти составили десяток", question: "Реши $31+28$.", a: 31, b: 28, operation: "add" },
        { difficulty: "medium", title: "Складываем внимательно", question: "Найди сумму $54+15$.", a: 54, b: 15, operation: "add" },
        { difficulty: "hard", title: "Башня из десятков", question: "Чему равно $72+17$?", a: 72, b: 17, operation: "add" },
      ],
    },
    "k2-add-with-carry": {
      title: "Сложение с переносом",
      subtitle: "Когда единицы составляют десяток, перенеси его в разряд десятков.",
      highlightTerm: "Перенос",
      summary: "используют, когда сумма единиц равна $10$ или больше. Объедини $10$ единиц в один десяток и прибавь его к десяткам.",
      stepsTitle: "Сложение столбиком с переносом",
      steps: ["Расположи десятки и единицы друг под другом.", "Сложи единицы: запиши единицы, а десяток перенеси.", "Сложи десятки вместе с перенесённым десятком.", "Соедини десятки и единицы в ответ."],
      quote: "$8+7=15$: запиши $5$ в единицах и перенеси $1$ десяток.",
      visualLabel: "Единицы объединяются и превращаются в дополнительный десяток",
      activityTitle: "Игра: машина переноса",
      activityDescription: "Опускай фишки в машину. Когда их станет десять, машина обменяет их на палочку-десяток!",
      examples: [
        { difficulty: "easy", title: "Единицы составляют десяток", question: "Вычисли столбиком $28+17$.", a: 28, b: 17, operation: "add" },
        { difficulty: "easy", title: "Перенеси один десяток", question: "Чему равно $36+27$?", a: 36, b: 27, operation: "add" },
        { difficulty: "medium", title: "Большие цифры единиц", question: "Реши пример $48+35$.", a: 48, b: 35, operation: "add" },
        { difficulty: "medium", title: "Десятков становится больше", question: "Сложи столбиком $56+38$.", a: 56, b: 38, operation: "add" },
        { difficulty: "hard", title: "Почти сто", question: "Чему равна сумма $67+28$?", a: 67, b: 28, operation: "add" },
      ],
    },
    "k2-subtract-no-borrow": {
      title: "Вычитание без заимствования",
      subtitle: "Вычитай единицы из единиц, а десятки из десятков.",
      highlightTerm: "Вычитание без заимствования",
      summary: "можно выполнить сразу, если цифра единиц уменьшаемого не меньше цифры единиц вычитаемого. Сначала вычти единицы, затем десятки.",
      stepsTitle: "Как вычитать без заимствования",
      steps: ["Запиши числа по разрядам.", "Сначала вычти единицы.", "Вычти десятки.", "Соедини оставшиеся десятки и единицы."],
      quote: "Если единиц не хватает, не торопись — используй способ с заимствованием.",
      visualLabel: "Фишки-единицы убираются, а палочки-десятки остаются",
      activityTitle: "Игра: Пико убирает фишки",
      activityDescription: "Посмотри, сколько фишек осталось. За правильный ответ Пико тебя поздравит!",
      examples: [
        { difficulty: "easy", title: "Убери несколько единиц", question: "Вычисли $58-24$.", a: 58, b: 24, operation: "subtract" },
        { difficulty: "easy", title: "Вычитаем десятки и единицы", question: "Чему равно $76-31$?", a: 76, b: 31, operation: "subtract" },
        { difficulty: "medium", title: "Найди остаток", question: "Реши $89-47$.", a: 89, b: 47, operation: "subtract" },
        { difficulty: "medium", title: "Вычитаем по разрядам", question: "Вычисли $64-22$.", a: 64, b: 22, operation: "subtract" },
        { difficulty: "hard", title: "Сколько осталось?", question: "Чему равно $97-53$?", a: 97, b: 53, operation: "subtract" },
      ],
    },
    "k2-subtract-with-borrow": {
      title: "Вычитание с заимствованием",
      subtitle: "Замени один десяток десятью единицами, чтобы продолжить вычитание.",
      highlightTerm: "Заимствование",
      summary: "нужно, если цифра единиц вычитаемого больше цифры единиц уменьшаемого. Замени один десяток десятью единицами, затем вычти единицы и десятки.",
      stepsTitle: "Вычитание столбиком с заимствованием",
      steps: ["Расположи десятки и единицы друг под другом.", "Если единиц не хватает, займи один десяток.", "Прибавь к единицам $10$ и вычти.", "Вычти оставшиеся десятки."],
      quote: "Заимствование не меняет число: один десяток равен десяти единицам.",
      visualLabel: "Одна палочка-десяток обменивается на десять фишек",
      activityTitle: "Игра: обмен десятка у Пико",
      activityDescription: "Помоги Пико обменять десяток на десять фишек, а затем посчитать остаток.",
      examples: [
        { difficulty: "easy", title: "Обменяй один десяток", question: "Вычисли столбиком $52-28$.", a: 52, b: 28, operation: "subtract" },
        { difficulty: "easy", title: "Единицам нужна помощь", question: "Чему равно $71-36$?", a: 71, b: 36, operation: "subtract" },
        { difficulty: "medium", title: "Займи один десяток", question: "Реши $83-47$.", a: 83, b: 47, operation: "subtract" },
        { difficulty: "medium", title: "Ноль в единицах", question: "Вычисли $90-56$.", a: 90, b: 56, operation: "subtract" },
        { difficulty: "hard", title: "Вычитаем большую цифру единиц", question: "Чему равно $64-29$?", a: 64, b: 29, operation: "subtract" },
      ],
    },
    "k2-operation-family": {
      title: "Связь сложения и вычитания",
      subtitle: "Эти действия помогают друг другу в одной семье примеров.",
      highlightTerm: "Семья примеров",
      summary: "сложение и вычитание связаны. Если $a+b=c$, то $c-a=b$ и $c-b=a$. Сложение объединяет части, а вычитание помогает найти неизвестную часть.",
      stepsTitle: "Как увидеть связь",
      steps: ["Найди две части и целое количество.", "Соедини части сложением.", "Используй целое, чтобы составить пример на вычитание.", "Проверь, что оба действия связаны одними числами."],
      quote: "Если $24+13=37$, то $37-13=24$ и $37-24=13$.",
      visualLabel: "Три числа соединяются в семью примеров",
      activityTitle: "Игра: семья чисел Пико",
      activityDescription: "Собери семью чисел. Сложение и вычитание откроют друг другу двери!",
      examples: [
        { difficulty: "easy", title: "Части составляют целое", question: "Было $24$ предмета, добавили ещё $13$. Сколько стало?", a: 24, b: 13, operation: "add" },
        { difficulty: "easy", title: "Найди оставшуюся часть", question: "Было $49$ предметов, $21$ забрали. Сколько осталось?", a: 49, b: 21, operation: "subtract" },
        { difficulty: "medium", title: "Проверь обратным действием", question: "Вычисли $32+25$, затем проверь вычитанием.", a: 32, b: 25, operation: "add" },
        { difficulty: "medium", title: "Известно целое", question: "Есть $68$ предметов. $35$ использовали. Сколько осталось?", a: 68, b: 35, operation: "subtract" },
        { difficulty: "hard", title: "Полная семья примеров", question: "Вычисли $42+18$. Каким примером на вычитание можно проверить ответ?", a: 42, b: 18, operation: "add" },
      ],
    },
  },
};

export const SD_GRADE_2_ADD_SUBTRACT_TRANSLATIONS = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, Translation>;
