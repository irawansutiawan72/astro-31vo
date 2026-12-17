import { useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import InteractiveLKPD, { MathText, type PracticeItem } from "@/components/InteractiveLKPD";
import { SD_ANIMATED_BOOK_TOPICS, SD_GRADE_2_CHAPTER_TRANSLATIONS } from "@/data/sdAnimatedBookTopics";
import { GRADE_3_LESSON_ID_GROUPS, type Grade3Lesson, type Grade3LessonId } from "@/data/sdKelas3Shared";
import {
  SD_GRADE_3_NUMBER_OPERATION_TRANSLATIONS,
} from "@/data/sdKelas3BilanganDanOperasi";
import {
  SD_GRADE_3_MULTIPLICATION_DIVISION_FRACTION_TRANSLATIONS,
} from "@/data/sdKelas3PerkalianPembagianPecahan";
import {
  SD_GRADE_3_MEASUREMENT_GEOMETRY_DATA_TRANSLATIONS,
} from "@/data/sdKelas3PengukuranBangunData";
import { GRADE_4_LESSON_ID_GROUPS, GRADE_4_LESSONS } from "@/data/sdKelas4";
import { GRADE_5_LESSON_ID_GROUPS, GRADE_5_LESSONS } from "@/data/sdKelas5";
import { GRADE_6_LESSON_ID_GROUPS, GRADE_6_LESSONS } from "@/data/sdKelas6";

type ExampleSource = {
  title?: string;
  question: string;
  answer: string;
  choices?: string[];
  explanation?: string | string[];
  explanationIntro?: string;
  steps?: string[];
  selfCheck?: string;
};

type LessonSource = {
  title: string;
  summary: string;
  tip?: string;
  quote?: string;
  focus?: string;
  highlightTerm?: string;
  steps?: string[];
  learningSteps?: readonly string[];
  examples: ExampleSource[];
};

const GRADE_3_LESSONS: Partial<Record<Grade3LessonId, Grade3Lesson>> = {
  ...SD_GRADE_3_NUMBER_OPERATION_TRANSLATIONS.id,
  ...SD_GRADE_3_MULTIPLICATION_DIVISION_FRACTION_TRANSLATIONS.id,
  ...SD_GRADE_3_MEASUREMENT_GEOMETRY_DATA_TRANSLATIONS.id,
};

const asLesson = (source: LessonSource | undefined): LessonSource | undefined => source;

const getLesson = (grade: number, chapterIndex: number, topicIndex: number): LessonSource | undefined => {
  if (grade === 3) {
    const id = GRADE_3_LESSON_ID_GROUPS[chapterIndex]?.[topicIndex];
    return id ? asLesson(GRADE_3_LESSONS[id]) : undefined;
  }
  if (grade === 4) {
    const id = GRADE_4_LESSON_ID_GROUPS[chapterIndex]?.[topicIndex];
    return id ? asLesson(GRADE_4_LESSONS[id]) : undefined;
  }
  if (grade === 5) {
    const id = GRADE_5_LESSON_ID_GROUPS[chapterIndex]?.[topicIndex];
    return id ? asLesson(GRADE_5_LESSONS[id]) : undefined;
  }
  if (grade === 6) {
    const id = GRADE_6_LESSON_ID_GROUPS[chapterIndex]?.[topicIndex];
    return id ? asLesson(GRADE_6_LESSONS[id]) : undefined;
  }
  return undefined;
};

type GeneratedExample = {
  question: string;
  answer: string;
  choices: string[];
  explanation: string[];
};

const makeExample = (
  question: string,
  answer: string,
  options: string[],
  explanation: string[],
): GeneratedExample => ({ question, answer, choices: options, explanation });

const foundationLesson = (grade: number, chapter: string, topic: string): LessonSource => {
  const lower = `${chapter} ${topic}`.toLowerCase();
  const isTime = /waktu|jam|menit|hari|minggu|bulan|durasi/.test(lower);
  const isMeasure = /ukur|panjang|berat|kg|gram|cm|meter|estimasi/.test(lower);
  const isShape = /bentuk|bangun|sisi|sudut|kubus|balok|bola|tabung|kerucut/.test(lower);
  const isData = /data|tabel|piktogram/.test(lower);
  const isPattern = /pola/.test(lower);
  const isMultiplication = /perkalian|mengalikan|pembagian|membagi/.test(lower);
  const isSubtraction = /pengurangan|mengurang|mengurangi/.test(lower);
  const isOperation = /penjumlahan|menjumlah|soal cerita|operasi|fakta dasar/.test(lower);
  const isFraction = /pecahan|setengah|sepertiga|seperempat/.test(lower);
  const isPlaceValue = /nilai tempat|puluhan dan satuan/.test(lower);
  const isNumberWords = /membaca.*menulis|lambang bilangan/.test(topic.toLowerCase());

  let summary = "Bilangan membantu kita menghitung, membandingkan, dan menjelaskan banyak benda. Amati informasi dengan teliti, pilih cara yang sesuai, lalu periksa kembali hasilnya.";
  let tip = "Baca pertanyaannya sampai selesai dan tuliskan jawaban dengan jelas.";
  let steps = ["Amati angka, gambar, atau informasi yang tersedia.", "Pilih aturan atau cara yang sesuai dengan pertanyaan.", "Kerjakan secara berurutan dan periksa kembali hasilnya."];
  let examples: GeneratedExample[] = [];

  if (isTime) {
    summary = "Waktu membantu kita mengetahui kapan kegiatan dimulai dan berapa lama kegiatan berlangsung. Satu jam sama dengan $60$ menit, satu hari terdiri dari $24$ jam, dan satu minggu terdiri dari $7$ hari.";
    tip = "Perhatikan jarum pendek untuk jam dan jarum panjang untuk menit. Samakan satuan sebelum menjumlahkan durasi.";
    steps = ["Kenali satuan waktu pada soal.", "Tentukan apakah yang dicari waktu mulai, waktu selesai, atau lama kegiatan.", "Gunakan hubungan satuan waktu untuk memeriksa jawaban."];
    examples = [
      makeExample("Satu jam sama dengan berapa menit?", "$60$ menit", ["$30$ menit", "$60$ menit", "$100$ menit"], ["Satu jam terdiri dari $60$ menit.", "Jadi, $1$ jam $=60$ menit."]),
      makeExample("Pukul $3$ tepat ditulis sebagai pukul ....", "$03.00$", ["$03.00$", "$03.30$", "$12.03$"], ["Jarum menit berada di angka $12$, artinya menitnya $00$.", "Jarum jam menunjuk angka $3$."]),
      makeExample("Sebuah kegiatan berlangsung selama $30$ menit. Itu sama dengan berapa setengah jam?", "$1$ setengah jam", ["$1$ setengah jam", "$2$ setengah jam", "$3$ setengah jam"], ["Setengah jam adalah $30$ menit.", "Jadi, $30$ menit sama dengan satu setengah jam."]),
      makeExample("Ada berapa hari dalam satu minggu?", "$7$ hari", ["$5$ hari", "$7$ hari", "$10$ hari"], ["Urutan hari dalam satu minggu berjumlah tujuh.", "Maka, satu minggu terdiri dari $7$ hari."]),
      makeExample("Rani belajar dari pukul $08.00$ sampai $09.00$. Berapa lama ia belajar?", "$1$ jam", ["$30$ menit", "$1$ jam", "$2$ jam"], ["Hitung selisih waktu: $09.00-08.00=1$ jam.", "Lama Rani belajar adalah $1$ jam."]),
    ];
  } else if (isMeasure && /tidak baku|jengkal|hasta|langkah|pensil|klip/.test(lower)) {
    summary = "Satuan tidak baku memakai benda atau bagian tubuh sebagai pembanding, misalnya jengkal, langkah, pensil, atau klip. Hasilnya mudah dipahami, tetapi dapat berbeda karena ukuran setiap orang atau benda tidak selalu sama.";
    tip = "Gunakan satu jenis satuan dari awal sampai akhir dan pastikan benda ukur tidak renggang atau bertumpuk.";
    steps = ["Pilih satuan tidak baku yang akan digunakan.", "Ukur dengan mengulang satuan secara berurutan tanpa celah.", "Catat banyak satuan dan bandingkan hasilnya."];
    examples = [
      makeExample("Panjang meja sama dengan $6$ pensil. Berapa pensil panjang mejanya?", "$6$ pensil", ["$4$ pensil", "$6$ pensil", "$8$ pensil"], ["Hitung banyak pensil yang berjajar dari ujung ke ujung meja.", "Meja itu panjangnya $6$ pensil."]),
      makeExample("Pita diukur dengan jengkal dan hasilnya $4$ jengkal. Satuan yang dipakai adalah ....", "jengkal", ["meter", "jengkal", "kilogram"], ["Jengkal adalah satuan tidak baku yang menggunakan rentang tangan.", "Jadi, satuan yang dipakai adalah jengkal."]),
      makeExample("Dua siswa mengukur meja dengan jengkal. Hasilnya berbeda. Mengapa?", "ukuran jengkal mereka berbeda", ["ukuran jengkal mereka berbeda", "mejanya berubah panjang", "penggarisnya rusak"], ["Ukuran tangan setiap siswa dapat berbeda.", "Karena itu, hasil pengukuran dengan jengkal bisa berbeda."]),
      makeExample("Saat mengukur dengan klip, klip sebaiknya disusun ....", "rapat tanpa celah", ["rapat tanpa celah", "bertumpuk", "berjauhan"], ["Susun klip berurutan dari ujung ke ujung.", "Jangan memberi celah atau menumpuk klip."]),
      makeExample("Cara membandingkan dua benda dengan satuan tidak baku adalah ....", "ukur dengan satuan yang sama", ["ukur dengan satuan yang sama", "gunakan satuan berbeda", "tebak panjangnya"], ["Pilih satu satuan yang sama untuk kedua benda.", "Kemudian bandingkan banyak satuan yang diperlukan."]),
    ];
  } else if (isMeasure) {
    summary = "Pengukuran membandingkan panjang atau berat benda menggunakan satuan yang disepakati. Contohnya, $1$ meter sama dengan $100$ sentimeter dan $1$ kilogram sama dengan $1.000$ gram.";
    tip = "Jangan lupa menuliskan satuan. Samakan satuan terlebih dahulu sebelum membandingkan ukuran.";
    steps = ["Tentukan apakah soal membahas panjang atau berat.", "Pilih satuan dan alat ukur yang sesuai.", "Ubah satuan jika diperlukan, lalu bandingkan hasilnya."];
    examples = [
      makeExample("$1$ meter sama dengan berapa sentimeter?", "$100$ cm", ["$10$ cm", "$100$ cm", "$1.000$ cm"], ["Hubungan satuan panjang adalah $1$ m $=100$ cm.", "Jadi, $1$ meter sama dengan $100$ sentimeter."]),
      makeExample("$1$ kilogram sama dengan berapa gram?", "$1.000$ g", ["$100$ g", "$500$ g", "$1.000$ g"], ["Satu kilogram terdiri dari $1.000$ gram.", "Maka, $1$ kg $=1.000$ g."]),
      makeExample("Benda yang lebih panjang dari pensil biasanya diukur dengan satuan ....", "sentimeter", ["sentimeter", "kilogram", "menit"], ["Panjang benda kecil dapat diukur dengan sentimeter.", "Kilogram mengukur berat, sedangkan menit mengukur waktu."]),
      makeExample("Pita $2$ m panjangnya sama dengan berapa cm?", "$200$ cm", ["$20$ cm", "$200$ cm", "$2.000$ cm"], ["Setiap $1$ m sama dengan $100$ cm.", "Maka, $2\\times100=200$ cm."]),
      makeExample("Satuan yang tepat untuk berat sekantong beras adalah ....", "kilogram", ["kilometer", "kilogram", "sentimeter"], ["Beras memiliki berat, sehingga satuannya dapat berupa kilogram.", "Kilometer dan sentimeter digunakan untuk mengukur panjang atau jarak."]),
    ];
  } else if (isShape) {
    summary = "Bangun datar dan bangun ruang dapat dikenali dari ciri-cirinya. Bangun datar memiliki sisi atau lengkung pada bidang, sedangkan bangun ruang memiliki bentuk yang dapat dipegang dan menempati ruang.";
    tip = "Hitung sisi, sudut, atau permukaan bangun. Jangan hanya menebak dari warnanya.";
    steps = ["Amati bentuk dan permukaan benda.", "Hitung sisi, sudut, atau bagian yang diminta.", "Cocokkan cirinya dengan nama bangun."];
    examples = [
      makeExample("Bangun datar yang memiliki $3$ sisi disebut ....", "segitiga", ["lingkaran", "segitiga", "persegi"], ["Segitiga memiliki tiga sisi.", "Jadi, nama bangunnya adalah segitiga."]),
      makeExample("Bangun datar dengan $4$ sisi sama panjang disebut ....", "persegi", ["persegi", "segitiga", "lingkaran"], ["Persegi mempunyai empat sisi sama panjang.", "Maka, bangun yang dimaksud adalah persegi."]),
      makeExample("Benda berbentuk bola dapat menggelinding karena permukaannya ....", "lengkung", ["datar", "lengkung", "memiliki sudut"], ["Bola memiliki permukaan lengkung.", "Permukaan lengkung membuat bola mudah menggelinding."]),
      makeExample("Berapa sudut pada persegi?", "$4$", ["$3$", "$4$", "$5$"], ["Persegi memiliki empat pojok atau sudut.", "Jadi, banyak sudutnya adalah $4$."]),
      makeExample("Kaleng minuman paling mirip dengan bangun ruang ....", "tabung", ["kubus", "tabung", "kerucut"], ["Kaleng memiliki dua bidang lingkaran dan satu sisi lengkung.", "Ciri-ciri itu sesuai dengan tabung."]),
    ];
  } else if (isData) {
    summary = "Data adalah kumpulan informasi yang dapat dikelompokkan dan disajikan supaya mudah dibaca. Tabel dan piktogram membantu kita membandingkan jumlah setiap kelompok.";
    tip = "Baca judul dan keterangan gambar lebih dahulu. Satu gambar pada piktogram bisa mewakili lebih dari satu benda.";
    steps = ["Perhatikan judul dan keterangan data.", "Hitung banyak tanda atau gambar pada setiap kelompok.", "Bandingkan jumlahnya dan jawab sesuai pertanyaan."];
    examples = [
      makeExample("Pada tabel, jumlah apel $4$ dan jeruk $3$. Buah apa yang lebih banyak?", "apel", ["apel", "jeruk", "sama banyak"], ["Bandingkan kedua jumlah: $4>3$.", "Jadi, apel lebih banyak."]),
      makeExample("Data hobi: membaca $2$ siswa dan menggambar $5$ siswa. Berapa jumlah semuanya?", "$7$ siswa", ["$3$ siswa", "$7$ siswa", "$10$ siswa"], ["Jumlahkan semua siswa: $2+5=7$.", "Jumlah seluruhnya adalah $7$ siswa."]),
      makeExample("Jika satu gambar mewakili satu siswa, tiga gambar berarti ....", "$3$ siswa", ["$1$ siswa", "$2$ siswa", "$3$ siswa"], ["Satu gambar bernilai satu siswa.", "Tiga gambar berarti $3$ siswa."]),
      makeExample("Data buku yang dibaca: Senin $2$, Selasa $4$. Hari apa yang jumlah bukunya lebih banyak?", "Selasa", ["Senin", "Selasa", "Sama banyak"], ["Bandingkan $2$ dan $4$.", "Karena $4>2$, jumlah terbanyak ada pada Selasa."]),
      makeExample("Jumlah pensil merah $3$ dan biru $3$. Apa kesimpulannya?", "sama banyak", ["merah lebih banyak", "biru lebih banyak", "sama banyak"], ["Kedua jumlah bernilai $3$.", "Jadi, pensil merah dan biru sama banyak."]),
    ];
  } else if (isPattern) {
    summary = "Pola adalah susunan yang mengikuti aturan berulang atau bertambah secara teratur. Temukan perubahan dari satu bagian ke bagian berikutnya untuk memperkirakan bagian selanjutnya.";
    tip = "Bandingkan dua suku yang bersebelahan. Cari apakah polanya bertambah, berkurang, atau berganti bentuk.";
    steps = ["Amati beberapa gambar atau bilangan pertama.", "Cari aturan perubahan yang berulang.", "Gunakan aturan yang sama untuk menentukan suku berikutnya."];
    examples = [
      makeExample("Bilangan berikutnya dari $2,4,6,\\ldots$ adalah ....", "$8$", ["$7$", "$8$", "$10$"], ["Pola bertambah $2$ setiap langkah.", "Setelah $6$, bilangan berikutnya adalah $6+2=8$."]),
      makeExample("Pola $5,10,15,\\ldots$ bertambah sebanyak ....", "$5$", ["$2$", "$5$", "$10$"], ["Hitung selisih: $10-5=5$ dan $15-10=5$.", "Jadi, aturan polanya adalah bertambah $5$."]),
      makeExample("Lanjutkan pola: merah, biru, merah, biru, ....", "merah", ["merah", "biru", "hijau"], ["Warna bergantian merah lalu biru.", "Setelah biru, pola kembali ke merah."]),
      makeExample("Bilangan berikutnya dari $10,8,6,\\ldots$ adalah ....", "$4$", ["$2$", "$4$", "$8$"], ["Pola berkurang $2$ setiap langkah.", "Setelah $6$, hasilnya $6-2=4$."]),
      makeExample("Pola bentuk: lingkaran, segitiga, lingkaran, segitiga, ....", "lingkaran", ["persegi", "segitiga", "lingkaran"], ["Dua bentuk bergantian secara berulang.", "Setelah segitiga, bentuk berikutnya adalah lingkaran."]),
    ];
  } else if (isMultiplication) {
    const isDivision = /pembagian|membagi/.test(lower);
    summary = isDivision
      ? "Pembagian membagi jumlah benda menjadi beberapa kelompok sama banyak. Perkalian dapat dipakai untuk memeriksa hasil pembagian."
      : "Perkalian dapat dipahami sebagai penjumlahan berulang dari kelompok yang sama banyak. Susun kelompoknya, lalu hitung jumlah seluruh benda.";
    tip = isDivision
      ? "Pastikan setiap kelompok menerima jumlah yang sama, lalu periksa dengan perkalian."
      : "Perkalian berarti kelompok yang sama banyak; hitung jumlah kelompok dan isi tiap kelompok.";
    steps = isDivision
      ? ["Tentukan jumlah benda dan banyak kelompok.", "Bagikan benda sama banyak.", "Periksa hasil dengan perkalian."]
      : ["Tentukan banyak kelompok.", "Tentukan banyak benda di setiap kelompok.", "Jumlahkan berulang atau kalikan kedua bilangan."];
    examples = isDivision
      ? [
          makeExample("$12$ kue dibagikan kepada $3$ anak sama banyak. Tiap anak mendapat ....", "$4$ kue", ["$3$ kue", "$4$ kue", "$9$ kue"], ["Bagikan $12$ kue ke dalam $3$ kelompok.", "Hitung $12\\div3=4$."]),
          makeExample("Hasil dari $20\\div5$ adalah ....", "$4$", ["$2$", "$4$", "$5$"], ["Cari bilangan yang jika dikali $5$ menghasilkan $20$.", "Karena $5\\times4=20$, maka $20\\div5=4$."]),
          makeExample("$18$ benda dibagi ke dalam $2$ kelompok sama banyak. Tiap kelompok berisi ....", "$9$", ["$8$", "$9$", "$10$"], ["Hitung $18\\div2$.", "Hasilnya $9$ benda per kelompok."]),
          makeExample("Kalimat perkalian untuk memeriksa $15\\div3=5$ adalah ....", "$3\\times5=15$", ["$3+5=8$", "$3\\times5=15$", "$15+3=18$"], ["Kalikan pembagi dengan hasil bagi.", "Karena $3\\times5=15$, pembagian benar."]),
          makeExample("Ada $24$ pensil dimasukkan sama banyak ke $6$ kotak. Isi setiap kotak ....", "$4$ pensil", ["$3$ pensil", "$4$ pensil", "$6$ pensil"], ["Hitung $24\\div6=4$.", "Setiap kotak berisi $4$ pensil."]),
        ]
      : [
          makeExample("Ada $3$ piring dengan $4$ kue di setiap piring. Jumlah kue adalah ....", "$12$", ["$7$", "$12$", "$14$"], ["Jumlahkan $4+4+4$.", "Jadi, $3\\times4=12$ kue."]),
          makeExample("Hasil dari $2\\times5$ adalah ....", "$10$", ["$7$", "$10$", "$12$"], ["Artinya ada $2$ kelompok yang masing-masing berisi $5$.", "Hitung $5+5=10$."]),
          makeExample("$4+4+4$ dapat ditulis sebagai perkalian ....", "$3\\times4$", ["$4\\times2$", "$3\\times4$", "$4+3$"], ["Ada tiga kelompok berisi empat.", "Jadi, bentuk perkaliannya $3\\times4$."]),
          makeExample("Hasil dari $6\\times3$ adalah ....", "$18$", ["$9$", "$18$", "$21$"], ["Hitung $6+6+6=18$.", "Maka, $6\\times3=18$."]),
          makeExample("Ada $5$ baris kursi dengan $4$ kursi di setiap baris. Jumlah kursi adalah ....", "$20$", ["$9$", "$20$", "$25$"], ["Ada $5$ kelompok, setiap kelompok berisi $4$ kursi.", "Hitung $5\\times4=20$."]),
        ];
  } else if (isFraction) {
    summary = "Pecahan menunjukkan bagian dari satu benda utuh yang dibagi menjadi bagian-bagian sama besar. Penyebut menyatakan jumlah semua bagian, sedangkan pembilang menyatakan bagian yang dipilih.";
    tip = "Bagian pecahan harus sama besar. Perhatikan pembilang dan penyebut agar tidak tertukar.";
    steps = ["Pastikan benda dibagi menjadi bagian yang sama besar.", "Hitung jumlah seluruh bagian sebagai penyebut.", "Hitung bagian yang dipilih sebagai pembilang."];
    examples = [
      makeExample("Satu dari dua bagian sama besar disebut ....", "$\\frac{1}{2}$", ["$\\frac{1}{2}$", "$\\frac{1}{3}$", "$\\frac{2}{1}$"], ["Benda dibagi menjadi $2$ bagian sama besar.", "Satu bagian ditulis $\\frac{1}{2}$."]),
      makeExample("Pada pecahan $\\frac{3}{4}$, penyebutnya adalah ....", "$4$", ["$3$", "$4$", "$7$"], ["Penyebut adalah angka di bawah garis pecahan.", "Pada $\\frac{3}{4}$, penyebutnya $4$."]),
      makeExample("Jika $2$ dari $5$ bagian diwarnai, pecahannya adalah ....", "$\\frac{2}{5}$", ["$\\frac{2}{5}$", "$\\frac{5}{2}$", "$\\frac{3}{5}$"], ["Bagian yang diwarnai adalah pembilang, yaitu $2$.", "Jumlah semua bagian adalah penyebut, yaitu $5$."]),
      makeExample("Mana yang lebih besar: $\\frac{1}{2}$ atau $\\frac{1}{4}$?", "$\\frac{1}{2}$", ["$\\frac{1}{2}$", "$\\frac{1}{4}$", "sama besar"], ["Jika satu benda dibagi menjadi $2$ bagian, tiap bagian lebih besar daripada jika dibagi menjadi $4$.", "Jadi, $\\frac{1}{2}>\\frac{1}{4}$."]),
      makeExample("Dua dari empat bagian sama besar ditulis sebagai ....", "$\\frac{2}{4}$", ["$\\frac{1}{4}$", "$\\frac{2}{4}$", "$\\frac{4}{2}$"], ["Ada $2$ bagian yang dipilih dari total $4$ bagian.", "Pecahannya adalah $\\frac{2}{4}$."]),
    ];
  } else if (isPlaceValue) {
    summary = "Nilai tempat menunjukkan posisi sebuah angka di dalam bilangan. Pada bilangan dua angka, posisi kiri adalah puluhan dan posisi kanan adalah satuan. Contohnya, $42$ terdiri dari $4$ puluhan dan $2$ satuan.";
    tip = "Baca posisi angka dari kanan: satuan, lalu puluhan. Nilai angka tidak selalu sama dengan lambangnya.";
    steps = ["Temukan angka yang ditanyakan.", "Tentukan apakah letaknya pada puluhan atau satuan.", "Tuliskan nilai angka sesuai tempatnya dan periksa dengan bentuk panjang."];
    examples = [
      makeExample("Pada bilangan $42$, angka $4$ menempati tempat ....", "puluhan", ["satuan", "puluhan", "ratusan"], ["Angka $4$ berada di posisi kiri pada bilangan dua angka.", "Posisi kiri adalah puluhan."]),
      makeExample("Bentuk panjang dari $35$ adalah ....", "$30+5$", ["$3+5$", "$30+5$", "$30+50$"], ["Ada $3$ puluhan yang bernilai $30$ dan $5$ satuan.", "Jadi, $35=30+5$."]),
      makeExample("Berapa nilai angka $6$ pada bilangan $68$?", "$60$", ["$6$", "$60$", "$68$"], ["Angka $6$ berada pada tempat puluhan.", "Nilainya adalah $6\\times10=60$."]),
      makeExample("Bilangan dengan $7$ puluhan dan $2$ satuan adalah ....", "$72$", ["$27$", "$72$", "$702$"], ["Tujuh puluhan bernilai $70$ dan dua satuan bernilai $2$.", "Gabungkan: $70+2=72$."]),
      makeExample("Bilangan $90$ terdiri dari ....", "$9$ puluhan dan $0$ satuan", ["$0$ puluhan dan $9$ satuan", "$9$ puluhan dan $0$ satuan", "$9$ puluhan dan $9$ satuan"], ["Angka $9$ berada pada puluhan sehingga nilainya $90$.", "Angka satuannya $0$."]),
    ];
  } else if (isNumberWords) {
    summary = "Nama bilangan dan lambang angka menyatakan nilai yang sama. Saat membaca bilangan, perhatikan urutan angka dan nilai tempatnya supaya puluhan, ratusan, atau satuan tidak tertukar.";
    tip = "Baca angka dari nilai tempat terbesar, lalu cocokkan setiap bagian dengan lambang yang ditulis.";
    steps = ["Baca nama atau lambang bilangan dengan teliti.", "Pisahkan ratusan, puluhan, dan satuan bila ada.", "Cocokkan susunan angka dengan nama bilangannya."];
    examples = grade === 1
      ? [
          makeExample("Lambang bilangan untuk tujuh adalah ....", "$7$", ["$7$", "$17$", "$70$"], ["Tujuh ditulis menggunakan satu angka, yaitu $7$.", "Jadi, lambang bilangannya adalah $7$."]),
          makeExample("Nama bilangan untuk $9$ adalah ....", "sembilan", ["sembilan", "enam", "sepuluh"], ["Angka $9$ dibaca sembilan.", "Jadi, nama bilangannya adalah sembilan."]),
          makeExample("Manakah lambang bilangan untuk sepuluh?", "$10$", ["$1$", "$10$", "$20$"], ["Sepuluh tersusun dari angka $1$ dan $0$.", "Lambang bilangannya adalah $10$."]),
          makeExample("Bilangan setelah $8$ ditulis ....", "$9$", ["$7$", "$9$", "$10$"], ["Urutan bilangan bertambah satu.", "Setelah $8$ adalah $9$."]),
          makeExample("Bilangan $6$ dibaca ....", "enam", ["enam", "lima", "tujuh"], ["Cocokkan lambang angka $6$ dengan nama bilangannya.", "Angka $6$ dibaca enam."]),
        ]
      : [
          makeExample("Lambang bilangan untuk lima puluh delapan adalah ....", "$58$", ["$85$", "$58$", "$50$"], ["Lima puluh berarti $50$, lalu tambahkan $8$ satuan.", "Maka, lambangnya $58$."]),
          makeExample("Nama bilangan untuk $73$ adalah ....", "tujuh puluh tiga", ["tiga puluh tujuh", "tujuh puluh tiga", "tujuh puluh"], ["Angka $7$ menunjukkan tujuh puluh dan angka $3$ menunjukkan tiga satuan.", "Jadi, nama bilangannya tujuh puluh tiga."]),
          makeExample("Lambang bilangan untuk seratus adalah ....", "$100$", ["$10$", "$90$", "$100$"], ["Seratus ditulis dengan angka $1$ diikuti dua angka nol.", "Lambangnya adalah $100$."]),
          makeExample("Nama bilangan untuk $24$ adalah ....", "dua puluh empat", ["dua puluh empat", "empat puluh dua", "dua puluh"], ["Angka $2$ berada pada tempat puluhan dan angka $4$ pada satuan.", "Bilangan $24$ dibaca dua puluh empat."]),
          makeExample("Bilangan lima ratus enam ditulis ....", "$506$", ["$560$", "$506$", "$56$"], ["Lima ratus ditulis $500$ dan enam satuan ditulis $6$.", "Gabungkan menjadi $506$."]),
        ];
  } else if (isSubtraction || isOperation) {
    const max = /sampai\s+10\b/.test(lower) ? 10 : /sampai\s+20\b/.test(lower) ? 20 : grade === 1 ? 20 : 100;
    const needsBorrow = /meminjam/.test(lower);
    const needsCarry = /menyimpan/.test(lower);
    const a = needsBorrow ? 42 : needsCarry ? 27 : Math.max(6, Math.floor(max * 0.6));
    const b = needsBorrow ? 17 : needsCarry ? 18 : Math.max(2, Math.floor(max * 0.2));
    const subtract = isSubtraction;
    const result = subtract ? a - b : a + b;
    summary = subtract
      ? "Pengurangan mencari sisa atau selisih. Mulailah dari jumlah awal, lalu ambil bagian yang dikurangi atau bandingkan dua jumlah."
      : "Penjumlahan menggabungkan beberapa kelompok untuk mengetahui jumlah semuanya. Kita dapat menghitung maju, memakai benda, atau memecah bilangan menjadi bagian yang lebih mudah.";
    tip = "Tandai kata kunci pada cerita: digabung berarti menjumlahkan, sedangkan diambil atau tersisa biasanya berarti mengurangkan.";
    steps = ["Cari jumlah awal dan jumlah yang berubah.", "Tentukan apakah kelompok digabung atau sebagian diambil.", `Gunakan operasi yang sesuai lalu periksa hasilnya.`];
    examples = [
      makeExample(`Hitung $${a}${subtract ? "-" : "+"}${b}$.`, `$${result}$`, [`$${Math.max(0, result - 1)}$`, `$${result}$`, `$${result + 2}$`], [`Tentukan operasinya: ${subtract ? "kurangi" : "jumlahkan"} kedua bilangan.`, `Hasilnya $${a}${subtract ? "-" : "+"}${b}=${result}$.`]),
      makeExample(`Ada $${a}$ benda lalu ${subtract ? `${b} benda diambil` : `ditambah ${b} benda`}. Berapa jumlah akhirnya?`, `$${result}$`, [`$${Math.max(0, result - 2)}$`, `$${result}$`, `$${result + 1}$`], [`Informasi pada cerita menunjukkan operasi ${subtract ? "pengurangan" : "penjumlahan"}.`, `Hitung $${a}${subtract ? "-" : "+"}${b}=${result}$.`]),
      makeExample(`Lengkapi: $${result}${subtract ? "+" : "-"}${b}=\\square$.`, `$${a}$`, [`$${a - 1}$`, `$${a}$`, `$${a + 1}$`], [`Gunakan operasi kebalikan untuk memeriksa hasil.`, `Nilai yang tepat adalah $${a}$.`]),
      makeExample(`Manakah hasil yang sesuai untuk $${a}${subtract ? "-" : "+"}${b}$?`, `$${result}$`, [`$${result + 3}$`, `$${result}$`, `$${Math.max(0, result - 3)}$`], [`Susun bilangan sesuai nilai tempatnya.`, `Hitung $${a}${subtract ? "-" : "+"}${b}=${result}$.`]),
      makeExample(`Buat satu cara lain untuk memeriksa $${a}${subtract ? "-" : "+"}${b}=${result}$.`, `Gunakan operasi kebalikan`, ["Gunakan operasi kebalikan", "Ubah angka tanpa aturan", "Abaikan hasil hitung"], [`Periksa penjumlahan dengan pengurangan, atau pengurangan dengan penjumlahan.`, "Cara kebalikan membantu memastikan hasil tetap sama."]),
    ];
  } else {
    const maxMatch = topic.match(/(\d+)\s*(?:sampai|hingga|to)\s*(\d+)/i);
    const max = maxMatch ? Number(maxMatch[2]) : grade === 1 ? 20 : 100;
    const first = Math.max(1, Math.floor(max * 0.2));
    const second = Math.max(first + 1, Math.floor(max * 0.4));
    const third = Math.max(second + 1, Math.floor(max * 0.6));
    summary = `Pada subtopik ${topic.toLowerCase()}, kita berlatih membaca dan menggunakan bilangan dengan cermat. Perhatikan urutannya, nilai setiap angka, dan informasi yang diminta sebelum menjawab.`;
    tip = "Hitung satu demi satu dan periksa kembali urutan angka agar tidak ada benda atau nilai yang terlewat.";
    steps = ["Amati benda atau lambang bilangan yang tersedia.", "Hitung atau baca dari kiri ke kanan secara teratur.", "Sebutkan hasil terakhir sebagai jawaban dan periksa kembali."];
    examples = [
      makeExample(`Bilangan setelah $${first}$ adalah ....`, `$${first + 1}$`, [`$${first - 1}$`, `$${first + 1}$`, `$${first + 2}$`], [`Urutan bilangan bertambah satu setiap langkah.`, `Setelah $${first}$ adalah $${first + 1}$.`]),
      makeExample(`Bilangan sebelum $${second}$ adalah ....`, `$${second - 1}$`, [`$${second + 1}$`, `$${second - 1}$`, `$${second}$`], [`Untuk mencari bilangan sebelumnya, kurangi satu.`, `$${second}-1=${second - 1}$.`]),
      makeExample(`Pilih bilangan yang lebih besar: $${first}$ atau $${third}$.`, `$${third}$`, [`$${first}$`, `$${third}$`, "sama besar"], [`Bandingkan kedua bilangan.`, `Karena $${third}>${first}$, bilangan yang lebih besar adalah $${third}$.`]),
      makeExample(`Susun dari kecil: $${third}, ${first}, ${second}$.`, `$${first}, ${second}, ${third}$`, [`$${third}, ${second}, ${first}$`, `$${first}, ${second}, ${third}$`, `$${second}, ${first}, ${third}$`], [`Mulai dari bilangan dengan nilai paling kecil.`, `Urutannya adalah $${first}<${second}<${third}$.`]),
      makeExample(`Tuliskan jumlah bilangan dari $1$ sampai $${first}$.`, `$${first}$`, [`$${first - 1}$`, `$${first}$`, `$${first + 1}$`], [`Hitung berurutan mulai dari $1$.`, `Bilangan terakhir yang disebut adalah $${first}$.`]),
    ];
  }

  return {
    title: topic,
    summary,
    tip,
    focus: `Gagasan utama: ${topic}.`,
    learningSteps: steps,
    examples,
  };
};

const normalized = (value: string) => value.toLowerCase().replace(/[\s,.$]/g, "");

const optionsFor = (example: ExampleSource) => {
  const distractors = [...new Set(example.choices ?? [])]
    .filter((option) => normalized(option) !== normalized(example.answer))
    .slice(0, 3);
  const compact = [example.answer, ...distractors];
  if (compact.length > 1) {
    const firstOption = compact.shift();
    if (firstOption) compact.push(firstOption);
  }
  const correctIndex = compact.findIndex((option) => normalized(option) === normalized(example.answer));
  return { options: compact, correctIndex: Math.max(0, correctIndex) };
};

const explanationFor = (example: ExampleSource) => [
  ...(example.explanationIntro ? [example.explanationIntro] : []),
  ...(example.steps ?? []),
  ...(Array.isArray(example.explanation)
    ? example.explanation
    : example.explanation
      ? [example.explanation]
      : []),
  ...(example.selfCheck ? [example.selfCheck] : []),
  `Jawaban yang tepat: ${example.answer}.`,
];

const makePracticeItems = (lesson: LessonSource, topic: string): PracticeItem[] => {
  const examples = lesson.examples;
  const first = examples[0];
  const second = examples[1] ?? first;
  const third = examples[2] ?? first;
  const last = examples[examples.length - 1] ?? first;
  const steps = lesson.learningSteps ?? lesson.steps ?? [
    "Baca pertanyaan dan cari informasi penting.",
    "Pilih aturan yang sesuai dengan materi.",
    "Kerjakan dan periksa kembali jawaban.",
  ];
  const summaryLine = lesson.summary.trim();
  const tip = lesson.tip ?? lesson.quote ?? "Periksa kembali jawaban dan satuannya.";
  const hintFor = (example: ExampleSource) =>
    Array.isArray(example.explanation) ? example.explanation[0] ?? tip : example.explanation ?? tip;
  const makeBase = (id: string, question: string, hint: string, discussion: string[]) => ({
    id,
    question,
    hint,
    discussion,
  });
  const firstOptions = optionsFor(first);
  const secondOptions = optionsFor(second);
  const practice: PracticeItem[] = [
    {
      ...makeBase("choice-1", first.question, hintFor(first), explanationFor(first)),
      kind: "choice",
      ...firstOptions,
    },
    {
      ...makeBase("choice-2", second.question, hintFor(second), explanationFor(second)),
      kind: "choice",
      ...secondOptions,
    },
    {
      ...makeBase(
        "truefalse-1",
        `Benar atau salah: ${summaryLine}.`,
        "Baca kembali ringkasan sebelum memilih.",
        [lesson.summary, "Pernyataan ini sesuai dengan gagasan utama materi.", "Kunci jawaban: Benar."],
      ),
      kind: "truefalse",
      correct: true,
    },
    {
      ...makeBase(
        "truefalse-2",
        `Benar atau salah: Saat mempelajari ${topic.toLowerCase()}, semua langkah dan pemeriksaan jawaban boleh diabaikan.`,
        tip,
        [tip, "Langkah kerja membantu kita memahami alasan di balik jawaban.", "Kunci jawaban: Salah."],
      ),
      kind: "truefalse",
      correct: false,
    },
    {
      ...makeBase(
        "multi-1",
        `Pilih semua langkah yang tepat untuk mempelajari ${topic.toLowerCase()}.`,
        "Pilih lebih dari satu jawaban yang benar.",
        [`Langkah yang benar: ${steps[0]}`, `Langkah yang benar: ${steps[1]}`, "Tebak hasil tanpa membaca soal.", "Abaikan informasi yang diberikan."],
      ),
      kind: "multi-choice",
      options: [steps[0], "Tebak hasil tanpa membaca soal.", steps[1], "Abaikan informasi yang diberikan."],
      correctIndices: [0, 2],
    },
    {
      ...makeBase(
        "multi-2",
        `Pilih semua pernyataan yang benar tentang ${topic.toLowerCase()}.`,
        "Pilih semua pernyataan yang sesuai dengan ringkasan dan tips.",
        [lesson.summary, tip, "Satuan dan informasi pada soal tidak perlu diperhatikan.", "Tidak perlu mengecek apakah jawaban masuk akal."],
      ),
      kind: "multi-choice",
      options: [lesson.summary, "Satuan dan informasi pada soal tidak perlu diperhatikan.", tip, "Tidak perlu mengecek apakah jawaban masuk akal."],
      correctIndices: [0, 2],
    },
    {
      ...makeBase(
        "match-1",
        "Jodohkan setiap contoh soal dengan jawabannya.",
        "Pilih pasangan jawaban yang sesuai untuk setiap contoh.",
        [`${first.question} → ${first.answer}`, `${second.question} → ${second.answer}`, `Kunci jawaban: ${first.answer}; ${second.answer}.`],
      ),
      kind: "match",
      pairs: [
        { left: "Contoh 1", right: first.answer },
        { left: "Contoh 2", right: second.answer },
      ],
      shuffleOptions: true,
    },
    {
      ...makeBase(
        "match-2",
        "Jodohkan urutan kerja dengan langkah penemuannya.",
        "Hubungkan setiap nomor dengan langkah yang tepat.",
        steps.map((step, index) => `Langkah ${index + 1}: ${step}`),
      ),
      kind: "match",
      pairs: steps.slice(0, 3).map((step, index) => ({ left: `Langkah ${index + 1}`, right: step })),
      shuffleOptions: true,
    },
    {
      ...makeBase("fill-1", third.question, hintFor(third), explanationFor(third)),
      kind: "fill",
      answers: [third.answer],
    },
    {
      ...makeBase("fill-2", last.question, hintFor(last), explanationFor(last)),
      kind: "fill",
      answers: [last.answer],
    },
  ];
  return practice;
};

const DiscoveryActivity = ({ topic, examples }: { topic: string; examples: ExampleSource[] }) => {
  const [stage, setStage] = useState(0);
  const stages = [
    { title: "Amati", text: "Lihat contoh dan temukan informasi yang penting.", color: "#38bdf8" },
    { title: "Coba", text: "Ubah satu bagian, lalu perhatikan apa yang terjadi.", color: "#facc15" },
    { title: "Simpulkan", text: "Ceritakan aturan yang kamu temukan dengan kata-katamu.", color: "#a78bfa" },
  ];
  const current = stages[stage];
  const example = examples[Math.min(stage, examples.length - 1)];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-center">
        <svg viewBox="0 0 240 130" role="img" aria-label={`Animasi belajar ${topic}`} className="h-32 w-full max-w-xs">
          <rect x="12" y="12" width="216" height="106" rx="22" fill="#0f172a" />
          <motion.circle
            cx={stage === 1 ? 158 : 86}
            cy={stage === 2 ? 52 : 70}
            r="29"
            fill={current.color}
            animate={{ cx: stage === 1 ? 158 : 86, cy: stage === 2 ? 52 : 70, scale: [0.92, 1.08, 1] }}
            transition={{ duration: 0.7 }}
          />
          <motion.rect
            x={stage === 1 ? 56 : 128}
            y={stage === 2 ? 72 : 54}
            width="44"
            height="32"
            rx="8"
            fill="#fb7185"
            animate={{ x: stage === 1 ? 56 : 128, y: stage === 2 ? 72 : 54, rotate: stage * 12 }}
            transition={{ duration: 0.7 }}
          />
          <text x="120" y="111" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">
            {current.title.toUpperCase()} • {stage + 1}/3
          </text>
        </svg>
      </div>
      <div className="flex justify-center gap-2">
        {stages.map((item, index) => (
          <button
            key={item.title}
            type="button"
            onClick={() => setStage(index)}
            aria-pressed={stage === index}
            className={`rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
              stage === index ? "border-cyan-200 bg-cyan-400/20 text-cyan-100" : "border-white/15 bg-white/5 text-white/65"
            }`}
          >
            {item.title}
          </button>
        ))}
      </div>
      <div className="space-y-2 text-center">
        <p className="text-sm text-white/75">{current.text}</p>
        <p className="text-sm text-cyan-100">
          <MathText text={stage === 2 ? `Temuan: ${example.answer}` : `Contoh: ${example.question}`} />
        </p>
      </div>
    </div>
  );
};

export default function SDWorksheetPage() {
  const { grade: gradeParam, chapterIndex: chapterParam, topicIndex: topicParam } = useParams();
  const grade = Number(gradeParam);
  const chapterIndex = Number(chapterParam);
  const topicIndex = Number(topicParam);
  const gradeData = SD_ANIMATED_BOOK_TOPICS.find((item) => item.grade === grade);
  const chapters = grade === 2
    ? SD_GRADE_2_CHAPTER_TRANSLATIONS.id
    : gradeData?.chapters;
  const chapter = chapters?.[chapterIndex];
  const topic = chapter?.topics[topicIndex];

  if (!gradeData || !chapter || !topic || !Number.isInteger(chapterIndex) || !Number.isInteger(topicIndex)) {
    return <Navigate to="/lkpd" replace />;
  }

  const source = getLesson(grade, chapterIndex, topicIndex) ?? foundationLesson(grade, chapter.title, topic);
  const lesson = { ...source, title: topic };
  const practiceItems = makePracticeItems(lesson, topic);
  const summaryCards = [
    { title: "Intisari", text: lesson.summary, tone: "cyan" as const },
    {
      title: "Langkah penemuan",
      text: (lesson.learningSteps ?? lesson.steps ?? []).join(" "),
      tone: "yellow" as const,
    },
    { title: "Tips penting", text: lesson.tip ?? lesson.quote ?? "Kerjakan dengan teliti dan periksa kembali.", tone: "emerald" as const },
  ];

  return (
    <InteractiveLKPD
      badgeText={`LKPD DISCOVERY LEARNING · KELAS ${grade}`}
      title={topic}
      intro="Baca rangkuman terlebih dahulu, mainkan animasi untuk mengamati konsep, lalu kerjakan 10 soal. Setiap jawaban mendapat respons langsung."
      steps={[
        { icon: "Compass", title: "Amati", text: "Baca rangkuman dan perhatikan model interaktif." },
        { icon: "Lightbulb", title: "Temukan", text: "Pilih jawaban dan gunakan petunjuk untuk menemukan pola." },
        { icon: "Target", title: "Terapkan", text: "Selesaikan semua soal, lalu cek skor dan pembahasan." },
      ]}
      situations={[
        {
          title: "Mini-lab: amati, coba, simpulkan",
          visual: <DiscoveryActivity topic={topic} examples={lesson.examples} />,
          text: `Jelajahi tiga tahap kecil ini untuk memulai penemuan pada materi ${topic.toLowerCase()}.`,
        },
      ]}
      guidedIntro="Gunakan tombol tahap pada animasi untuk mengamati, mencoba, dan menyimpulkan. Setelah itu, buktikan pemahamanmu lewat soal latihan."
      guidedItems={[]}
      summaryCards={summaryCards}
      practiceIntro="Ada 10 soal: dua pilihan ganda, dua benar/salah, dua pilihan ganda kompleks, dua menjodohkan, dan dua isian singkat. Jawaban dinilai langsung; pilih semua opsi yang benar pada soal kompleks."
      practiceItems={practiceItems}
      prevPath="/lkpd"
      backLabel="Kembali ke menu LKPD"
      summaryFirst
      requireAllAnswered
    />
  );
}
