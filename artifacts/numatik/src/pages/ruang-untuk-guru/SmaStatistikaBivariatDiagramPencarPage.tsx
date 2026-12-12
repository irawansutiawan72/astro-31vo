import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BookOpen, CheckCircle2, Eye, EyeOff, Lightbulb, Play, Sparkles } from "lucide-react";
import { InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";

type ExampleCopy = {
  title: string;
  question: string;
  steps: [string, string, string];
  answer: string;
  math: string;
  tip: string;
};

type SectionCopy = {
  title: string;
  summary: string;
  keyIdeas: [string, string, string];
  examples: [ExampleCopy, ExampleCopy, ExampleCopy];
};

type LessonCopy = {
  title: string;
  eyebrow: string;
  intro: string;
  overallSummary: string;
  pairLabel: string;
  pairExplanation: string;
  closingNote: string;
  objectiveTitle: string;
  objectives: [string, string, string];
  labels: {
    summary: string;
    keyIdeas: string;
    example: string;
    question: string;
    data: string;
    record: string;
    solution: string;
    step: string;
    answer: string;
    tip: string;
    easy: string;
    medium: string;
    hard: string;
  };
  chart: {
    title: string;
    description: string;
    xAxis: string;
    yAxis: string;
    choosePoint: string;
    selectedPoint: string;
    selectedHint: string;
    showGuides: string;
    hideGuides: string;
    replay: string;
    challenge: string;
    challengeStart: string;
    challengeEnd: string;
    check: string;
    correct: string;
    incorrect: string;
    pointLabel: string;
    mascot: string;
    mascotBadge: string;
    chartAria: string;
  };
  sections: [SectionCopy, SectionCopy, SectionCopy];
};

const id: LessonCopy = {
  title: "Mengenal Data Bivariat melalui Diagram Pencar",
  eyebrow: "SMA · Buku Animasi · Statistika Bivariat",
  intro: "Dua hal yang diamati bersama bisa membentuk cerita menarik. Yuk, belajar memasangkan data dengan tepat, mengubahnya menjadi titik, lalu menyajikannya dalam diagram pencar yang mudah dibaca.",
  overallSummary: "Data bivariat mengamati dua variabel pada unit yang sama. Pada diagram pencar, setiap pasangan data ditampilkan sebagai satu titik.",
  pairLabel: "Pasangan koordinat",
  pairExplanation: "Nilai pertama dibaca pada sumbu mendatar, lalu nilai kedua pada sumbu tegak.",
  closingNote: "Satu pasangan lengkap menjadi satu titik. Periksa pasangan, sumbu, skala, dan label sebelum membaca pola.",
  objectiveTitle: "Setelah belajar, kamu bisa",
  objectives: [
    "menjelaskan arti data bivariat dan pasangan pengamatan;",
    "menempatkan pasangan data sebagai satu titik pada bidang koordinat;",
    "menyiapkan diagram pencar dengan sumbu, skala, dan label yang jelas.",
  ],
  labels: {
    summary: "Ringkasan Intisari",
    keyIdeas: "Ingat tiga hal ini",
    example: "Contoh",
    question: "Soal",
    data: "Data pengamatan",
    record: "Catatan",
    solution: "Pembahasan langkah demi langkah",
    step: "Langkah",
    answer: "Kesimpulan",
    tip: "Tips",
    easy: "Mudah",
    medium: "Sedang",
    hard: "Sulit",
  },
  chart: {
    title: "Studio titik Numatik",
    description: "Klik titik untuk melihat pasangan datanya. Garis bantu memperlihatkan cara membaca nilai pada kedua sumbu.",
    xAxis: "Waktu belajar (jam)",
    yAxis: "Skor kuis (poin)",
    choosePoint: "Pilih sebuah titik pada grafik atau tombol di bawah.",
    selectedPoint: "Titik terpilih",
    selectedHint: "Satu titik mewakili satu pasangan pengamatan.",
    showGuides: "Tampilkan garis bantu",
    hideGuides: "Sembunyikan garis bantu",
    replay: "Ulangi animasi titik",
    challenge: "Tantangan cepat",
    challengeStart: "Titik mana yang menunjukkan pasangan",
    challengeEnd: "? Pilih titiknya, lalu periksa jawaban.",
    check: "Periksa jawaban",
    correct: "Tepat! Kamu menemukan pasangan yang diminta.",
    incorrect: "Belum tepat. Baca nilai pada sumbu mendatar dan tegak, lalu coba lagi.",
    pointLabel: "Titik {name}: waktu belajar {x} jam, skor {y} poin",
    mascot: "Hai! Aku Piko si Titik. Satu pasangan data, satu titik pada grafik!",
    mascotBadge: "Piko si Titik",
    chartAria: "Diagram pencar interaktif waktu belajar dan skor kuis. Pilih titik untuk melihat nilainya.",
  },
  sections: [
    {
      title: "1. Data bivariat: dua ukuran, satu pengamatan",
      summary: "Data bivariat mencatat dua variabel pada unit pengamatan yang sama. Contohnya, untuk setiap peserta, kita bisa mencatat waktu belajar dan skor kuis. Kedua nilai harus tetap berpasangan sesuai orang atau objek yang diamati.",
      keyIdeas: [
        "Satu baris data mewakili satu unit pengamatan.",
        "Pasangan nilai harus berasal dari baris yang sama.",
        "Nilai yang hilang tidak boleh ditebak atau dipasangkan sembarangan.",
      ],
      examples: [
        {
          title: "Menemukan pasangan pada tabel",
          question: "Sebuah kelas mencatat waktu belajar dan skor kuis beberapa peserta. Tentukan pasangan data pada Catatan B.",
          steps: [
            "Baca dua kolom yang dicatat untuk setiap peserta.",
            "Pada Catatan B, waktu belajar adalah 2 jam dan skornya 72 poin.",
            "Pertahankan kedua nilai dari baris yang sama sebagai satu pasangan.",
          ],
          answer: "Catatan B diwakili oleh satu pasangan data.",
          math: "B=(2,72)",
          tip: "Jangan memasangkan waktu milik satu peserta dengan skor peserta lain.",
        },
        {
          title: "Pasangan tetap utuh saat urutan berubah",
          question: "Tiga pengamatan dicatat tidak berurutan berdasarkan waktu belajar. Tuliskan pasangan untuk Catatan A, B, dan C tanpa mengacak nilai pasangannya.",
          steps: [
            "Ambil kedua nilai pada setiap baris sebelum mengurutkan apa pun.",
            "Catatan A memiliki 3 jam dan 25 poin; Catatan B memiliki 1 jam dan 15 poin; Catatan C memiliki 2 jam dan 21 poin.",
            "Jika tabel diurutkan ulang, pindahkan satu baris secara utuh agar pasangan tetap benar.",
          ],
          answer: "Urutan baris boleh berubah, tetapi anggota setiap pasangan tidak boleh tertukar.",
          math: "A=(3,25),\\quad B=(1,15),\\quad C=(2,21)",
          tip: "Satu baris adalah satu paket informasi—jangan mengurutkan kolom secara terpisah.",
        },
        {
          title: "Menangani satu nilai yang kosong",
          question: "Sebuah percobaan mencatat suhu dan waktu pelarutan. Catatan B tidak memiliki nilai waktu. Berapa pasangan lengkap yang dapat digunakan?",
          steps: [
            "Periksa apakah kedua variabel tersedia pada setiap catatan.",
            "Catatan B tidak lengkap, sehingga tidak dapat ditempatkan sebagai satu titik.",
            "Gunakan hanya Catatan A, C, dan D; jangan mengisi nilai yang tidak diukur.",
          ],
          answer: "Ada tiga pasangan lengkap yang siap digambar.",
          math: "A=(20,8),\\quad C=(24,6),\\quad D=(26,5)",
          tip: "Data yang kosong lebih baik ditandai daripada diisi dengan tebakan.",
        },
      ],
    },
    {
      title: "2. Dari pasangan data menjadi titik",
      summary: "Diagram pencar menampilkan setiap pasangan sebagai sebuah titik pada bidang koordinat. Nilai variabel pertama dibaca pada sumbu mendatar, sedangkan nilai variabel kedua dibaca pada sumbu tegak.",
      keyIdeas: [
        "Baca koordinat dengan urutan mendatar lalu tegak.",
        "Setiap pasangan lengkap menghasilkan satu titik.",
        "Titik yang berdekatan tetap mewakili pengamatan yang berbeda.",
      ],
      examples: [
        {
          title: "Menempatkan satu titik",
          question: "Pada diagram waktu belajar dan skor kuis, tempatkan pengamatan dengan waktu belajar 2 jam dan skor 70 poin.",
          steps: [
            "Temukan angka 2 pada sumbu mendatar.",
            "Dari posisi itu, bergerak tegak sampai sejajar dengan nilai 70 pada sumbu tegak.",
            "Beri satu titik pada pertemuan kedua nilai tersebut.",
          ],
          answer: "Titik berada pada koordinat berikut.",
          math: "(2,70)",
          tip: "Urutan koordinat selalu mengikuti urutan sumbu: mendatar dahulu, lalu tegak.",
        },
        {
          title: "Mengubah tabel menjadi beberapa titik",
          question: "Sebuah tabel memuat empat pasangan waktu belajar dan skor. Tentukan koordinat Catatan D dan jumlah titik yang perlu digambar.",
          steps: [
            "Baca nilai Catatan D pada kedua kolom yang sesuai.",
            "Catatan D berisi 4 jam dan 88 poin, jadi keduanya menjadi satu koordinat.",
            "Ada empat catatan lengkap, maka gambar satu titik untuk setiap catatan.",
          ],
          answer: "Catatan D menjadi satu dari empat titik pada diagram.",
          math: "D=(4,88)",
          tip: "Jumlah titik sama dengan jumlah pasangan lengkap, bukan jumlah kolom.",
        },
        {
          title: "Mengapa urutan koordinat penting?",
          question: "Sebuah titik ditulis sebagai (4,3). Tentukan nilai pada sumbu mendatar dan sumbu tegak, lalu bedakan dari titik (3,4).",
          steps: [
            "Angka pertama dibaca pada sumbu mendatar.",
            "Angka kedua dibaca pada sumbu tegak.",
            "Jika kedua angka ditukar, posisi titik juga berpindah; kedua koordinat tersebut bukan titik yang sama.",
          ],
          answer: "Koordinat yang tertukar menunjukkan lokasi berbeda.",
          math: "(4,3)\\ne(3,4)",
          tip: "Gunakan pengingat: mendatar dulu, tegak kemudian.",
        },
      ],
    },
    {
      title: "3. Membuat diagram pencar yang mudah dibaca",
      summary: "Diagram yang baik memiliki nama variabel dan satuan pada kedua sumbu, skala yang teratur, serta titik yang terlihat jelas. Untuk data berpasangan biasa, titik tidak otomatis dihubungkan dengan garis.",
      keyIdeas: [
        "Letakkan variabel yang digunakan untuk menjelaskan pada sumbu mendatar.",
        "Gunakan jarak skala yang konsisten dan tulis satuannya.",
        "Satu titik adalah satu pengamatan; jangan menghubungkannya tanpa alasan.",
      ],
      examples: [
        {
          title: "Memilih nama sumbu dan satuan",
          question: "Kamu ingin menggambar data waktu belajar dalam jam dan skor kuis dalam poin. Tuliskan label kedua sumbu dengan jelas.",
          steps: [
            "Tentukan variabel yang menjadi pembanding: waktu belajar.",
            "Letakkan waktu belajar pada sumbu mendatar dan sertakan satuannya.",
            "Letakkan skor kuis pada sumbu tegak dan sertakan satuannya juga.",
          ],
          answer: "Label sumbu memberi tahu pembaca arti dan satuan setiap nilai.",
          math: "",
          tip: "Label tanpa satuan dapat membuat angka sulit ditafsirkan.",
        },
        {
          title: "Memilih skala yang konsisten",
          question: "Nilai waktu belajar berkisar dari 0 sampai 8 jam, sedangkan skor berkisar dari 40 sampai 100 poin. Pilih interval skala yang rapi.",
          steps: [
            "Periksa nilai terkecil dan terbesar pada masing-masing variabel.",
            "Sumbu waktu dapat diberi tanda setiap 2 jam; sumbu skor dapat diberi tanda setiap 10 poin.",
            "Pastikan jarak antar-tanda untuk satu sumbu selalu sama dan semua data masuk pada bidang.",
          ],
          answer: "Skala teratur memudahkan pembaca membandingkan posisi titik.",
          math: "\\Delta x=2,\\quad \\Delta y=10",
          tip: "Skala boleh berbeda antar-sumbu, tetapi interval pada sumbu yang sama harus konsisten.",
        },
        {
          title: "Haruskah titik-titik dihubungkan?",
          question: "Empat titik mewakili empat peserta yang berbeda. Apakah titik-titik itu perlu dihubungkan menjadi satu garis?",
          steps: [
            "Setiap titik mewakili satu peserta, bukan urutan waktu yang berkesinambungan.",
            "Menghubungkan titik dapat memberi kesan seolah-olah ada lintasan di antara peserta.",
            "Tampilkan titik secara terpisah; gunakan garis hanya jika konteks dan tujuan analisis memang memerlukannya.",
          ],
          answer: "Untuk kumpulan data peserta ini, tampilkan empat titik tanpa garis penghubung.",
          math: "4\\longrightarrow4",
          tip: "Diagram pencar membantu melihat pola, tetapi tidak membuktikan bahwa satu variabel menyebabkan yang lain.",
        },
      ],
    },
  ],
};

const en: LessonCopy = {
  title: "Getting to Know Bivariate Data with a Scatter Plot",
  eyebrow: "SMA · Animation Book · Bivariate Statistics",
  intro: "Two things observed together can tell an interesting story. Learn to pair data correctly, turn each pair into a point, and present it in a scatter plot that is easy to read.",
  overallSummary: "Bivariate data observes two variables for the same unit. A scatter plot displays each data pair as one point.",
  pairLabel: "Coordinate pair",
  pairExplanation: "Read the first value on the horizontal axis, then the second on the vertical axis.",
  closingNote: "One complete pair becomes one point. Check the pairs, axes, scale, and labels before reading a pattern.",
  objectiveTitle: "After this lesson, you can",
  objectives: [
    "explain bivariate data and paired observations;",
    "place a data pair as one point on a coordinate plane;",
    "prepare a scatter plot with clear axes, scales, and labels.",
  ],
  labels: {
    summary: "Key idea",
    keyIdeas: "Keep these three ideas in mind",
    example: "Example",
    question: "Problem",
    data: "Observed data",
    record: "Record",
    solution: "Step-by-step solution",
    step: "Step",
    answer: "Conclusion",
    tip: "Tip",
    easy: "Easy",
    medium: "Medium",
    hard: "Hard",
  },
  chart: {
    title: "Numatik's point studio",
    description: "Click a point to see its data pair. Guide lines show how to read values from both axes.",
    xAxis: "Study time (hours)",
    yAxis: "Quiz score (points)",
    choosePoint: "Choose a point on the graph or use a button below.",
    selectedPoint: "Selected point",
    selectedHint: "One point represents one observed pair.",
    showGuides: "Show guide lines",
    hideGuides: "Hide guide lines",
    replay: "Replay point animation",
    challenge: "Quick challenge",
    challengeStart: "Which point represents the pair",
    challengeEnd: "? Choose it, then check your answer.",
    check: "Check answer",
    correct: "Correct! You found the requested pair.",
    incorrect: "Not quite. Read the horizontal and vertical axes, then try again.",
    pointLabel: "Point {name}: {x} hours of study, {y} points",
    mascot: "Hi! I'm Pico the Point. One data pair, one point on the graph!",
    mascotBadge: "Pico the Point",
    chartAria: "Interactive scatter plot of study time and quiz scores. Choose a point to inspect its values.",
  },
  sections: [
    {
      title: "1. Bivariate data: two measures, one observation",
      summary: "Bivariate data records two variables for the same observational unit. For each learner, for example, we could record study time and quiz score. Keep both values paired with the same person or object.",
      keyIdeas: [
        "Each data row represents one observational unit.",
        "The paired values must come from the same row.",
        "Never guess a missing value or pair it arbitrarily.",
      ],
      examples: [
        {
          title: "Finding a pair in a table",
          question: "A class records each learner's study time and quiz score. Find the data pair in Record B.",
          steps: [
            "Read the two columns recorded for each learner.",
            "Record B shows 2 hours of study and a score of 72 points.",
            "Keep both values from the same row as one pair.",
          ],
          answer: "Record B is represented by one data pair.",
          math: "B=(2,72)",
          tip: "Do not pair one learner's study time with another learner's score.",
        },
        {
          title: "Keep pairs together when order changes",
          question: "Three observations are not listed in order of study time. Write the pairs for Records A, B, and C without mixing their values.",
          steps: [
            "Take both values from each row before sorting anything.",
            "Record A has 3 hours and 25 points; B has 1 hour and 15 points; C has 2 hours and 21 points.",
            "If you reorder the table, move each whole row so its pair stays intact.",
          ],
          answer: "Rows may change order, but the values within each pair must not be separated.",
          math: "A=(3,25),\\quad B=(1,15),\\quad C=(2,21)",
          tip: "Treat each row as one information packet—never sort its columns separately.",
        },
        {
          title: "Handling one missing value",
          question: "An experiment records temperature and dissolving time. Record B has no time value. How many complete pairs can be used?",
          steps: [
            "Check whether both variables are available in each record.",
            "Record B is incomplete, so it cannot be placed as a point.",
            "Use only Records A, C, and D; do not fill in a value that was never measured.",
          ],
          answer: "Three complete pairs are ready to plot.",
          math: "A=(20,8),\\quad C=(24,6),\\quad D=(26,5)",
          tip: "Mark missing data rather than replacing it with a guess.",
        },
      ],
    },
    {
      title: "2. Turning a data pair into a point",
      summary: "A scatter plot displays each pair as a point on a coordinate plane. Read the first variable on the horizontal axis and the second on the vertical axis.",
      keyIdeas: [
        "Read coordinates horizontally first, then vertically.",
        "Each complete pair produces one point.",
        "Nearby points still represent different observations.",
      ],
      examples: [
        {
          title: "Plotting one point",
          question: "On a study-time and quiz-score plot, place the observation with 2 hours of study and 70 points.",
          steps: [
            "Find 2 on the horizontal axis.",
            "From that position, move vertically until it lines up with 70 on the vertical axis.",
            "Place one point where the two values meet.",
          ],
          answer: "The point is at this coordinate.",
          math: "(2,70)",
          tip: "Coordinates follow the axis order: horizontal first, vertical second.",
        },
        {
          title: "Turning a table into several points",
          question: "A table contains four pairs of study times and scores. Find the coordinate for Record D and the number of points to plot.",
          steps: [
            "Read Record D's value from each of the two columns.",
            "Record D shows 4 hours and 88 points, which form one coordinate.",
            "There are four complete records, so plot one point for each record.",
          ],
          answer: "Record D becomes one of the four points on the plot.",
          math: "D=(4,88)",
          tip: "The number of points equals the number of complete pairs, not the number of columns.",
        },
        {
          title: "Why does coordinate order matter?",
          question: "A point is written as (4,3). Identify its horizontal and vertical values, then compare it with (3,4).",
          steps: [
            "The first number is read on the horizontal axis.",
            "The second number is read on the vertical axis.",
            "Switching the numbers moves the point; these coordinates are not the same location.",
          ],
          answer: "Swapped coordinates represent a different location.",
          math: "(4,3)\\ne(3,4)",
          tip: "Remember: horizontal first, vertical next.",
        },
      ],
    },
    {
      title: "3. Making a scatter plot easy to read",
      summary: "A clear plot names both variables and their units, uses an even scale, and makes each point visible. In an ordinary paired dataset, points are not automatically connected by lines.",
      keyIdeas: [
        "Put the explanatory variable on the horizontal axis.",
        "Use consistent intervals and include units in the labels.",
        "One point is one observation; connect points only when there is a reason.",
      ],
      examples: [
        {
          title: "Choosing axis labels and units",
          question: "You want to plot study time in hours and quiz score in points. Write clear labels for both axes.",
          steps: [
            "Identify the variable used as the comparison: study time.",
            "Place study time on the horizontal axis and include its unit.",
            "Place quiz score on the vertical axis and include its unit too.",
          ],
          answer: "Label the horizontal axis Study time (hours) and the vertical axis Quiz score (points).",
          math: "",
          tip: "A label without a unit can make a number hard to interpret.",
        },
        {
          title: "Choosing a consistent scale",
          question: "Study times range from 0 to 8 hours, while scores range from 40 to 100 points. Choose clear scale intervals.",
          steps: [
            "Check the smallest and largest values for each variable.",
            "Mark the study-time axis every 2 hours and the score axis every 10 points.",
            "Keep the spacing between marks even on each axis and include every data value.",
          ],
          answer: "An even scale makes point positions easier to compare.",
          math: "\\Delta x=2,\\quad \\Delta y=10",
          tip: "The axes may use different intervals, but each individual axis must be consistent.",
        },
        {
          title: "Should the points be connected?",
          question: "Four points represent four different learners. Should the points be joined into one line?",
          steps: [
            "Each point represents one learner, not a continuous sequence over time.",
            "Connecting the points may suggest a path between learners that does not exist.",
            "Show separate points; use connecting lines only when the context and purpose support them.",
          ],
          answer: "For this group of learners, show four unconnected points.",
          math: "4\\longrightarrow4",
          tip: "A scatter plot can reveal an association, but it does not prove that one variable causes the other.",
        },
      ],
    },
  ],
};

const msMY: LessonCopy = {
  title: "Mengenali Data Bivariat melalui Plot Serakan",
  eyebrow: "SMA · Buku Animasi · Statistik Bivariat",
  intro: "Dua perkara yang diperhatikan bersama boleh membentuk cerita yang menarik. Mari belajar memadankan data dengan betul, menukarkan setiap pasangan kepada titik, dan memaparkannya dalam plot serakan yang mudah dibaca.",
  overallSummary: "Data bivariat memerhatikan dua pemboleh ubah pada unit yang sama. Dalam plot serakan, setiap pasangan data dipaparkan sebagai satu titik.",
  pairLabel: "Pasangan koordinat",
  pairExplanation: "Baca nilai pertama pada paksi mengufuk, kemudian nilai kedua pada paksi menegak.",
  closingNote: "Satu pasangan lengkap menjadi satu titik. Semak pasangan, paksi, skala dan label sebelum membaca pola.",
  objectiveTitle: "Selepas pembelajaran ini, anda boleh",
  objectives: [
    "menerangkan maksud data bivariat dan pemerhatian berpasangan;",
    "meletakkan pasangan data sebagai satu titik pada satah koordinat;",
    "menyediakan plot serakan dengan paksi, skala dan label yang jelas.",
  ],
  labels: {
    summary: "Inti pati",
    keyIdeas: "Ingat tiga perkara ini",
    example: "Contoh",
    question: "Soalan",
    data: "Data pemerhatian",
    record: "Catatan",
    solution: "Penyelesaian langkah demi langkah",
    step: "Langkah",
    answer: "Kesimpulan",
    tip: "Petua",
    easy: "Mudah",
    medium: "Sederhana",
    hard: "Sukar",
  },
  chart: {
    title: "Studio titik Numatik",
    description: "Klik titik untuk melihat pasangan datanya. Garis panduan menunjukkan cara membaca nilai pada kedua-dua paksi.",
    xAxis: "Masa belajar (jam)",
    yAxis: "Skor kuiz (mata)",
    choosePoint: "Pilih titik pada graf atau gunakan butang di bawah.",
    selectedPoint: "Titik dipilih",
    selectedHint: "Satu titik mewakili satu pasangan pemerhatian.",
    showGuides: "Tunjukkan garis panduan",
    hideGuides: "Sembunyikan garis panduan",
    replay: "Ulang animasi titik",
    challenge: "Cabaran pantas",
    challengeStart: "Titik yang manakah mewakili pasangan",
    challengeEnd: "? Pilih titik itu, kemudian semak jawapan.",
    check: "Semak jawapan",
    correct: "Betul! Anda menemui pasangan yang diminta.",
    incorrect: "Belum tepat. Baca paksi mendatar dan menegak, kemudian cuba lagi.",
    pointLabel: "Titik {name}: masa belajar {x} jam, skor {y} mata",
    mascot: "Hai! Saya Pico si Titik. Satu pasangan data, satu titik pada graf!",
    mascotBadge: "Pico si Titik",
    chartAria: "Plot serakan interaktif masa belajar dan skor kuiz. Pilih titik untuk melihat nilainya.",
  },
  sections: [
    {
      title: "1. Data bivariat: dua ukuran, satu pemerhatian",
      summary: "Data bivariat merekodkan dua pemboleh ubah bagi unit pemerhatian yang sama. Bagi setiap pelajar, contohnya, kita boleh merekodkan masa belajar dan skor kuiz. Kedua-dua nilai mesti kekal berpasangan dengan orang atau objek yang diperhatikan.",
      keyIdeas: [
        "Setiap baris data mewakili satu unit pemerhatian.",
        "Nilai berpasangan mesti datang daripada baris yang sama.",
        "Jangan meneka nilai yang hilang atau memasangkannya sesuka hati.",
      ],
      examples: [
        {
          title: "Mencari pasangan dalam jadual",
          question: "Sebuah kelas merekodkan masa belajar dan skor kuiz setiap pelajar. Cari pasangan data dalam Catatan B.",
          steps: [
            "Baca dua lajur yang direkodkan bagi setiap pelajar.",
            "Catatan B menunjukkan 2 jam belajar dan skor 72 mata.",
            "Kekalkan kedua-dua nilai daripada baris yang sama sebagai satu pasangan.",
          ],
          answer: "Catatan B diwakili oleh satu pasangan data.",
          math: "B=(2,72)",
          tip: "Jangan padankan masa belajar seorang pelajar dengan skor pelajar yang lain.",
        },
        {
          title: "Kekalkan pasangan apabila susunan berubah",
          question: "Tiga pemerhatian tidak disenaraikan mengikut masa belajar. Tulis pasangan bagi Catatan A, B dan C tanpa mencampur nilai.",
          steps: [
            "Ambil kedua-dua nilai daripada setiap baris sebelum menyusun apa-apa.",
            "Catatan A mempunyai 3 jam dan 25 mata; B mempunyai 1 jam dan 15 mata; C mempunyai 2 jam dan 21 mata.",
            "Jika jadual disusun semula, pindahkan seluruh baris supaya pasangannya kekal.",
          ],
          answer: "Susunan baris boleh berubah, tetapi nilai dalam setiap pasangan tidak boleh dipisahkan.",
          math: "A=(3,25),\\quad B=(1,15),\\quad C=(2,21)",
          tip: "Anggap setiap baris sebagai satu set maklumat—jangan susun lajurnya secara berasingan.",
        },
        {
          title: "Mengendalikan satu nilai yang kosong",
          question: "Satu eksperimen merekodkan suhu dan masa pelarutan. Catatan B tiada nilai masa. Berapakah pasangan lengkap yang boleh digunakan?",
          steps: [
            "Semak sama ada kedua-dua pemboleh ubah tersedia bagi setiap catatan.",
            "Catatan B tidak lengkap, jadi ia tidak boleh ditandakan sebagai satu titik.",
            "Gunakan Catatan A, C dan D sahaja; jangan mengisi nilai yang tidak diukur.",
          ],
          answer: "Tiga pasangan lengkap sedia untuk diplotkan.",
          math: "A=(20,8),\\quad C=(24,6),\\quad D=(26,5)",
          tip: "Tandakan data yang hilang daripada menggantikannya dengan tekaan.",
        },
      ],
    },
    {
      title: "2. Menukarkan pasangan data kepada titik",
      summary: "Plot serakan memaparkan setiap pasangan sebagai satu titik pada satah koordinat. Nilai pemboleh ubah pertama dibaca pada paksi mengufuk, manakala nilai kedua dibaca pada paksi menegak.",
      keyIdeas: [
        "Baca koordinat secara mengufuk dahulu, kemudian menegak.",
        "Setiap pasangan lengkap menghasilkan satu titik.",
        "Titik yang berdekatan masih mewakili pemerhatian yang berlainan.",
      ],
      examples: [
        {
          title: "Meletakkan satu titik",
          question: "Pada plot masa belajar dan skor kuiz, letakkan pemerhatian dengan masa belajar 2 jam dan skor 70 mata.",
          steps: [
            "Cari angka 2 pada paksi mengufuk.",
            "Dari kedudukan itu, bergerak menegak sehingga sejajar dengan nilai 70 pada paksi menegak.",
            "Letakkan satu titik pada persilangan kedua-dua nilai.",
          ],
          answer: "Titik berada pada koordinat ini.",
          math: "(2,70)",
          tip: "Susunan koordinat mengikut paksi: mengufuk dahulu, menegak kemudian.",
        },
        {
          title: "Menukarkan jadual kepada beberapa titik",
          question: "Sebuah jadual mengandungi empat pasangan masa belajar dan skor. Cari koordinat Catatan D dan bilangan titik yang perlu diplotkan.",
          steps: [
            "Baca nilai Catatan D daripada setiap dua lajur.",
            "Catatan D menunjukkan 4 jam dan 88 mata, yang membentuk satu koordinat.",
            "Terdapat empat catatan lengkap, jadi plotkan satu titik bagi setiap catatan.",
          ],
          answer: "Catatan D menjadi satu daripada empat titik pada plot.",
          math: "D=(4,88)",
          tip: "Bilangan titik sama dengan bilangan pasangan lengkap, bukan bilangan lajur.",
        },
        {
          title: "Mengapa susunan koordinat penting?",
          question: "Satu titik ditulis sebagai (4,3). Kenal pasti nilai mengufuk dan menegaknya, kemudian bandingkan dengan (3,4).",
          steps: [
            "Nombor pertama dibaca pada paksi mengufuk.",
            "Nombor kedua dibaca pada paksi menegak.",
            "Menukar susunan nombor mengalihkan titik; koordinat ini bukan lokasi yang sama.",
          ],
          answer: "Koordinat yang tertukar mewakili lokasi yang berbeza.",
          math: "(4,3)\\ne(3,4)",
          tip: "Ingat: mengufuk dahulu, menegak kemudian.",
        },
      ],
    },
    {
      title: "3. Membina plot serakan yang mudah dibaca",
      summary: "Plot yang jelas menamakan kedua-dua pemboleh ubah dan unitnya, menggunakan skala sekata, serta menunjukkan setiap titik dengan nyata. Dalam set data berpasangan biasa, titik tidak semestinya disambungkan dengan garis.",
      keyIdeas: [
        "Letakkan pemboleh ubah penerang pada paksi mengufuk.",
        "Gunakan sela yang konsisten dan sertakan unit pada label.",
        "Satu titik ialah satu pemerhatian; sambungkan titik hanya jika ada sebab.",
      ],
      examples: [
        {
          title: "Memilih label paksi dan unit",
          question: "Anda mahu memplot masa belajar dalam jam dan skor kuiz dalam mata. Tulis label yang jelas bagi kedua-dua paksi.",
          steps: [
            "Kenal pasti pemboleh ubah yang digunakan sebagai pembanding: masa belajar.",
            "Letakkan masa belajar pada paksi mengufuk dan sertakan unitnya.",
            "Letakkan skor kuiz pada paksi menegak dan sertakan unitnya juga.",
          ],
          answer: "Labelkan paksi mengufuk Masa belajar (jam) dan paksi menegak Skor kuiz (mata).",
          math: "",
          tip: "Label tanpa unit boleh menyukarkan tafsiran angka.",
        },
        {
          title: "Memilih skala yang konsisten",
          question: "Masa belajar berjulat dari 0 hingga 8 jam, manakala skor berjulat dari 40 hingga 100 mata. Pilih sela skala yang kemas.",
          steps: [
            "Semak nilai terkecil dan terbesar bagi setiap pemboleh ubah.",
            "Tandakan paksi masa belajar setiap 2 jam dan paksi skor setiap 10 mata.",
            "Pastikan jarak antara tanda sekata pada setiap paksi dan semua data muat.",
          ],
          answer: "Skala sekata memudahkan kedudukan titik dibandingkan.",
          math: "\\Delta x=2,\\quad \\Delta y=10",
          tip: "Sela antara paksi boleh berbeza, tetapi setiap paksi mesti konsisten.",
        },
        {
          title: "Perlukah titik disambungkan?",
          question: "Empat titik mewakili empat pelajar yang berlainan. Perlukah titik itu disambungkan menjadi satu garis?",
          steps: [
            "Setiap titik mewakili seorang pelajar, bukannya urutan masa yang berterusan.",
            "Garis penghubung boleh memberi gambaran seolah-olah ada laluan antara pelajar.",
            "Paparkan titik secara berasingan; gunakan garis hanya jika konteks dan tujuan menyokongnya.",
          ],
          answer: "Bagi kumpulan pelajar ini, paparkan empat titik tanpa sambungan.",
          math: "4\\longrightarrow4",
          tip: "Plot serakan boleh menunjukkan perkaitan, tetapi tidak membuktikan sebab-akibat.",
        },
      ],
    },
  ],
};

const ja: LessonCopy = {
  title: "散布図で学ぶ2変量データ",
  eyebrow: "高校 · アニメーション教材 · 2変量統計",
  intro: "2つの項目を同時に観察すると、興味深い関係が見えてきます。データを正しく組にし、1組を1つの点に表し、読みやすい散布図を作る方法を学びましょう。",
  overallSummary: "2変量データは、同じ対象について2つの変数を観察したデータです。散布図では、データの組を1つの点で表します。",
  pairLabel: "座標の組",
  pairExplanation: "最初の値を横軸で読み、次の値を縦軸で読みます。",
  closingNote: "完全なデータの組1つが点1つになります。パターンを読む前に、組、軸、目盛り、ラベルを確認しましょう。",
  objectiveTitle: "この学習でできるようになること",
  objectives: [
    "2変量データと対応する観測値を説明する;",
    "データの組を座標平面上の1点として表す;",
    "軸、目盛り、ラベルが明確な散布図を作る。",
  ],
  labels: {
    summary: "要点",
    keyIdeas: "覚えておきたい3つのこと",
    example: "例",
    question: "問題",
    data: "観測データ",
    record: "記録",
    solution: "解き方を順に確認",
    step: "手順",
    answer: "まとめ",
    tip: "ヒント",
    easy: "やさしい",
    medium: "標準",
    hard: "発展",
  },
  chart: {
    title: "Numatikの点スタジオ",
    description: "点をクリックすると対応するデータの組が表示されます。補助線で両方の軸の値を確認できます。",
    xAxis: "学習時間（時間）",
    yAxis: "小テストの点数（点）",
    choosePoint: "グラフの点、または下のボタンを選んでください。",
    selectedPoint: "選択した点",
    selectedHint: "1つの点は1組の観測データを表します。",
    showGuides: "補助線を表示",
    hideGuides: "補助線を隠す",
    replay: "点のアニメーションを再生",
    challenge: "クイックチャレンジ",
    challengeStart: "次の組を表す点はどれですか",
    challengeEnd: "？点を選んで答えを確認しましょう。",
    check: "答えを確認",
    correct: "正解です。求められた組を見つけました。",
    incorrect: "もう一度。横軸と縦軸の値を読んでみましょう。",
    pointLabel: "点{name}：学習時間{x}時間、点数{y}点",
    mascot: "こんにちは、点のピコです。データの組1つにつき、グラフの点も1つ！",
    mascotBadge: "点のピコ",
    chartAria: "学習時間と小テストの点数を示すインタラクティブな散布図。点を選ぶと値を確認できます。",
  },
  sections: [
    {
      title: "1. 2変量データ：1つの観測に2つの値",
      summary: "2変量データでは、同じ観測対象について2つの変数を記録します。例えば、学習者ごとに学習時間と小テストの点数を記録します。2つの値は、同じ人や物の組として保ちます。",
      keyIdeas: [
        "データの1行は1つの観測対象を表す。",
        "組になる値は同じ行から取る。",
        "欠けた値を推測したり、勝手に組み合わせたりしない。",
      ],
      examples: [
        {
          title: "表からデータの組を見つける",
          question: "クラスで学習時間と小テストの点数を記録しました。記録Bのデータの組を答えましょう。",
          steps: [
            "学習者ごとに記録された2つの列を確認する。",
            "記録Bは学習時間が2時間、点数が72点である。",
            "同じ行の2つの値を1組として保つ。",
          ],
          answer: "記録Bは1組のデータで表される。",
          math: "B=(2,72)",
          tip: "ある学習者の時間と、別の学習者の点数を組み合わせない。",
        },
        {
          title: "順番を変えても組はそのまま",
          question: "3件の観測値は学習時間順に並んでいません。値を混ぜずに、記録A、B、Cの組を書きましょう。",
          steps: [
            "並べ替える前に、各行から2つの値を取り出す。",
            "記録Aは3時間と25点、Bは1時間と15点、Cは2時間と21点である。",
            "表を並べ替える場合は、組が崩れないよう行全体を移動する。",
          ],
          answer: "行の順番は変えられるが、組の値を分けてはいけない。",
          math: "A=(3,25),\\quad B=(1,15),\\quad C=(2,21)",
          tip: "1行を1つの情報セットとして扱い、列を別々に並べ替えない。",
        },
        {
          title: "値が1つ欠けている場合",
          question: "実験で温度と溶解時間を記録しました。記録Bには時間の値がありません。使える完全な組はいくつですか。",
          steps: [
            "各記録に2つの変数がそろっているか確認する。",
            "記録Bは不完全なので、点として配置できない。",
            "記録A、C、Dだけを使い、測定されていない値を補わない。",
          ],
          answer: "プロットできる完全な組は3つである。",
          math: "A=(20,8),\\quad C=(24,6),\\quad D=(26,5)",
          tip: "欠測値は推測で埋めず、欠けていることを明示する。",
        },
      ],
    },
    {
      title: "2. データの組を点に表す",
      summary: "散布図では、データの組を座標平面上の点として表します。最初の変数は横軸、2番目の変数は縦軸で読み取ります。",
      keyIdeas: [
        "座標は横方向、次に縦方向の順で読む。",
        "完全な組1つにつき点を1つ描く。",
        "近くにある点も、それぞれ別の観測を表す。",
      ],
      examples: [
        {
          title: "1つの点を配置する",
          question: "学習時間と小テストの散布図に、学習時間2時間、点数70点の観測を配置しましょう。",
          steps: [
            "横軸で2を見つける。",
            "そこから縦に進み、縦軸の70と同じ高さにする。",
            "2つの値が交わる位置に点を1つ置く。",
          ],
          answer: "点の座標は次のとおり。",
          math: "(2,70)",
          tip: "座標は軸の順番どおり、横が先で縦が後。",
        },
        {
          title: "表を複数の点にする",
          question: "表には学習時間と点数の組が4つあります。記録Dの座標と、描く点の数を答えましょう。",
          steps: [
            "記録Dについて、2つの列の値を読む。",
            "記録Dは4時間と88点なので、1つの座標になる。",
            "完全な記録は4件あるため、記録ごとに点を1つ描く。",
          ],
          answer: "記録Dは散布図の4点のうちの1つになる。",
          math: "D=(4,88)",
          tip: "点の数は列の数ではなく、完全な組の数と同じ。",
        },
        {
          title: "座標の順番が大切な理由",
          question: "点が(4,3)と表されています。横軸と縦軸の値を確認し、(3,4)と比べましょう。",
          steps: [
            "最初の数は横軸で読む。",
            "2番目の数は縦軸で読む。",
            "数の順番を入れ替えると点の位置が変わり、同じ場所ではなくなる。",
          ],
          answer: "順番を入れ替えた座標は別の位置を表す。",
          math: "(4,3)\\ne(3,4)",
          tip: "「横が先、縦が次」と覚えよう。",
        },
      ],
    },
    {
      title: "3. 読みやすい散布図を作る",
      summary: "見やすい散布図には、変数名と単位、等間隔の目盛り、はっきりした点が必要です。通常の対応データでは、点を自動的に線で結びません。",
      keyIdeas: [
        "説明に使う変数を横軸に置く。",
        "目盛りの間隔をそろえ、ラベルに単位を付ける。",
        "点1つは観測1つ。理由がある場合だけ点を結ぶ。",
      ],
      examples: [
        {
          title: "軸のラベルと単位を決める",
          question: "学習時間（時間）と小テストの点数（点）を描きます。2つの軸に分かりやすいラベルを付けましょう。",
          steps: [
            "比較に使う変数、学習時間を確認する。",
            "学習時間を横軸に置き、単位も書く。",
            "小テストの点数を縦軸に置き、こちらも単位を書く。",
          ],
          answer: "横軸を学習時間（時間）、縦軸を小テストの点数（点）とする。",
          math: "",
          tip: "単位のないラベルでは数値を正しく解釈しにくい。",
        },
        {
          title: "一貫した目盛りを選ぶ",
          question: "学習時間は0から8時間、点数は40から100点です。見やすい目盛りの間隔を選びましょう。",
          steps: [
            "それぞれの変数の最小値と最大値を確認する。",
            "時間の軸は2時間ごと、点数の軸は10点ごとに目盛りを付ける。",
            "各軸で目盛りの間隔をそろえ、すべてのデータが入るようにする。",
          ],
          answer: "等間隔の目盛りなら点の位置を比べやすい。",
          math: "\\Delta x=2,\\quad \\Delta y=10",
          tip: "軸ごとに間隔が違ってもよいが、同じ軸では一定にする。",
        },
        {
          title: "点を線で結ぶべき？",
          question: "4つの点は別々の学習者を表しています。点を1本の線で結ぶべきでしょうか。",
          steps: [
            "点はそれぞれ1人の学習者を表し、時間の連続した順序ではない。",
            "線で結ぶと、学習者の間に実際にはない経路があるように見える。",
            "点は別々に示し、文脈と目的に合う場合だけ線を使う。",
          ],
          answer: "この学習者のデータでは、4点を線で結ばずに示す。",
          math: "4\\longrightarrow4",
          tip: "散布図は関連を示すが、一方が他方の原因だとは証明しない。",
        },
      ],
    },
  ],
};

const zhCN: LessonCopy = {
  title: "用散点图认识双变量数据",
  eyebrow: "高中 · 动画教材 · 双变量统计",
  intro: "同时观察两个项目，可能会发现有趣的联系。让我们学习正确配对数据、把每一对表示成一个点，并绘制清晰易读的散点图。",
  overallSummary: "双变量数据在同一个观测对象上记录两个变量。散点图把每一对数据表示成一个点。",
  pairLabel: "坐标数据对",
  pairExplanation: "先在横轴读取第一个数值，再在纵轴读取第二个数值。",
  closingNote: "一对完整数据对应一个点。观察规律前，先检查配对、坐标轴、刻度和标签。",
  objectiveTitle: "学完后，你将能够",
  objectives: [
    "解释双变量数据和成对观测值;",
    "把一对数据表示为坐标平面上的一个点;",
    "绘制坐标轴、刻度和标签清晰的散点图。",
  ],
  labels: {
    summary: "核心摘要",
    keyIdeas: "记住这三点",
    example: "例题",
    question: "题目",
    data: "观测数据",
    record: "记录",
    solution: "分步讲解",
    step: "步骤",
    answer: "结论",
    tip: "提示",
    easy: "简单",
    medium: "中等",
    hard: "较难",
  },
  chart: {
    title: "Numatik 点点实验室",
    description: "点击一个点查看对应的数据对。辅助线可以帮助读取两个坐标轴上的数值。",
    xAxis: "学习时间（小时）",
    yAxis: "测验成绩（分）",
    choosePoint: "请选择图上的点，或点击下方按钮。",
    selectedPoint: "已选点",
    selectedHint: "一个点代表一对观测数据。",
    showGuides: "显示辅助线",
    hideGuides: "隐藏辅助线",
    replay: "重播点的动画",
    challenge: "快速挑战",
    challengeStart: "哪个点表示数据对",
    challengeEnd: "？选中后检查答案。",
    check: "检查答案",
    correct: "正确！你找到了题目要求的数据对。",
    incorrect: "还不对。先读横轴，再读纵轴，然后再试一次。",
    pointLabel: "点{name}：学习{x}小时，成绩{y}分",
    mascot: "你好！我是点点小皮。一对数据，在图上就是一个点！",
    mascotBadge: "点点小皮",
    chartAria: "学习时间与测验成绩的交互式散点图。选择一个点即可查看数值。",
  },
  sections: [
    {
      title: "1. 双变量数据：一次观测，两个数值",
      summary: "双变量数据记录同一个观测对象的两个变量。例如，可以记录每位学习者的学习时间和测验成绩。这两个数值必须属于同一个人或对象。",
      keyIdeas: [
        "每一行数据代表一个观测对象。",
        "一对数值必须来自同一行。",
        "不要猜测缺失值，也不要随意配对。",
      ],
      examples: [
        {
          title: "从表格中找出数据对",
          question: "一个班级记录了每位学习者的学习时间和测验成绩。写出记录B对应的数据对。",
          steps: [
            "查看每位学习者对应的两列数据。",
            "记录B的学习时间是2小时，成绩是72分。",
            "把同一行的两个数值作为一对数据。",
          ],
          answer: "记录B由一个数据对表示。",
          math: "B=(2,72)",
          tip: "不要把一个人的学习时间和另一个人的成绩配在一起。",
        },
        {
          title: "改变顺序时保持配对",
          question: "三条观测记录没有按学习时间排序。写出记录A、B、C的数据对，不要混淆数值。",
          steps: [
            "排序前，先读取每一行的两个数值。",
            "记录A是3小时和25分；B是1小时和15分；C是2小时和21分。",
            "如果重新排序，要移动整行，保证配对不变。",
          ],
          answer: "行的顺序可以改变，但一对数据不能拆开。",
          math: "A=(3,25),\\quad B=(1,15),\\quad C=(2,21)",
          tip: "把每一行看作一个完整的信息包，不要单独排序各列。",
        },
        {
          title: "处理一个缺失值",
          question: "实验记录了温度和溶解时间。记录B缺少时间数值。可以使用多少对完整数据？",
          steps: [
            "检查每条记录是否都有两个变量的数值。",
            "记录B不完整，因此不能作为一个点绘制。",
            "只使用记录A、C、D，不要编造没有测量过的数值。",
          ],
          answer: "有三对完整数据可以绘制。",
          math: "A=(20,8),\\quad C=(24,6),\\quad D=(26,5)",
          tip: "缺失数据应标明缺失，不要用猜测代替。",
        },
      ],
    },
    {
      title: "2. 把数据对表示成点",
      summary: "散点图把每一对数据表示为坐标平面上的一个点。第一个变量读横轴，第二个变量读纵轴。",
      keyIdeas: [
        "先读横向坐标，再读纵向坐标。",
        "每一对完整数据对应一个点。",
        "相邻的点仍然代表不同的观测对象。",
      ],
      examples: [
        {
          title: "绘制一个点",
          question: "在学习时间和测验成绩图中，标出学习2小时、成绩70分的观测值。",
          steps: [
            "在横轴上找到2。",
            "从该位置向上移动，直到与纵轴的70对齐。",
            "在两个数值相交的位置画一个点。",
          ],
          answer: "这个点的坐标如下。",
          math: "(2,70)",
          tip: "坐标顺序与坐标轴一致：先横向，再纵向。",
        },
        {
          title: "把表格转换成多个点",
          question: "表格中有四对学习时间和成绩数据。写出记录D的坐标，并说明应绘制几个点。",
          steps: [
            "读取记录D对应的两个数值。",
            "记录D是4小时和88分，因此组成一个坐标。",
            "共有四条完整记录，所以每条记录绘制一个点。",
          ],
          answer: "记录D是图上四个点中的一个。",
          math: "D=(4,88)",
          tip: "点的数量等于完整数据对的数量，而不是列的数量。",
        },
        {
          title: "为什么坐标顺序很重要？",
          question: "一个点写作(4,3)。指出它在横轴和纵轴上的数值，并与(3,4)比较。",
          steps: [
            "第一个数在横轴上读取。",
            "第二个数在纵轴上读取。",
            "交换两个数会改变点的位置，因此这两个坐标并不相同。",
          ],
          answer: "交换后的坐标表示另一个位置。",
          math: "(4,3)\\ne(3,4)",
          tip: "记住：先横轴，后纵轴。",
        },
      ],
    },
    {
      title: "3. 绘制清晰易读的散点图",
      summary: "清晰的散点图会标明两个变量和单位，使用均匀刻度，并让点容易辨认。对于普通的成对数据，不要自动用线连接各点。",
      keyIdeas: [
        "把用于解释的变量放在横轴。",
        "保持刻度间隔一致，并在标签中写明单位。",
        "一个点代表一个观测；有明确理由时才连接点。",
      ],
      examples: [
        {
          title: "选择坐标轴标签和单位",
          question: "你要绘制学习时间（小时）和测验成绩（分）。请为两个坐标轴写上清楚的标签。",
          steps: [
            "确定作为比较依据的变量：学习时间。",
            "把学习时间放在横轴，并写出单位。",
            "把测验成绩放在纵轴，也写出单位。",
          ],
          answer: "横轴标注学习时间（小时），纵轴标注测验成绩（分）。",
          math: "",
          tip: "没有单位的标签会让数值难以解释。",
        },
        {
          title: "选择一致的刻度",
          question: "学习时间范围是0到8小时，成绩范围是40到100分。请选择清晰的刻度间隔。",
          steps: [
            "分别检查两个变量的最小值和最大值。",
            "学习时间轴每隔2小时标记一次，成绩轴每隔10分标记一次。",
            "每个坐标轴内部保持间隔相等，并确保所有数据都能放入图中。",
          ],
          answer: "均匀刻度可以让点的位置更容易比较。",
          math: "\\Delta x=2,\\quad \\Delta y=10",
          tip: "两个坐标轴的间隔可以不同，但各自的刻度必须一致。",
        },
        {
          title: "需要把点连接起来吗？",
          question: "四个点代表四位不同的学习者。应该把这些点连成一条线吗？",
          steps: [
            "每个点代表一位学习者，并不表示连续的时间顺序。",
            "连线可能让人误以为学习者之间存在一条实际路径。",
            "分别显示各个点；只有当情境和分析目的需要时才连线。",
          ],
          answer: "对于这组学习者数据，应显示四个不相连的点。",
          math: "4\\longrightarrow4",
          tip: "散点图可以显示关联，但不能证明一个变量导致另一个变量变化。",
        },
      ],
    },
  ],
};

const ru: LessonCopy = {
  title: "Знакомство с двумерными данными и диаграммой рассеяния",
  eyebrow: "Старшая школа · Анимационный учебник · Двумерная статистика",
  intro: "Совместное наблюдение двух показателей может рассказать интересную историю. Научимся правильно объединять данные в пары, изображать каждую пару точкой и строить понятную диаграмму рассеяния.",
  overallSummary: "Двумерные данные содержат два показателя для одного объекта наблюдения. На диаграмме рассеяния каждая пара изображается одной точкой.",
  pairLabel: "Пара координат",
  pairExplanation: "Сначала считайте первое значение по горизонтальной оси, затем второе — по вертикальной.",
  closingNote: "Одна полная пара соответствует одной точке. Перед чтением закономерностей проверьте пары, оси, шкалу и подписи.",
  objectiveTitle: "После занятия вы сможете",
  objectives: [
    "объяснить, что такое двумерные данные и парные наблюдения;",
    "изобразить пару данных одной точкой на координатной плоскости;",
    "строить диаграмму рассеяния с понятными осями, шкалами и подписями.",
  ],
  labels: {
    summary: "Главное",
    keyIdeas: "Запомните три вещи",
    example: "Пример",
    question: "Задача",
    data: "Данные наблюдений",
    record: "Запись",
    solution: "Решение по шагам",
    step: "Шаг",
    answer: "Вывод",
    tip: "Совет",
    easy: "Лёгкий",
    medium: "Средний",
    hard: "Сложный",
  },
  chart: {
    title: "Студия точек Numatik",
    description: "Нажмите на точку, чтобы увидеть пару данных. Вспомогательные линии помогают считывать значения по обеим осям.",
    xAxis: "Время занятий (часы)",
    yAxis: "Результат теста (баллы)",
    choosePoint: "Выберите точку на графике или нажмите кнопку ниже.",
    selectedPoint: "Выбранная точка",
    selectedHint: "Одна точка соответствует одной паре наблюдений.",
    showGuides: "Показать вспомогательные линии",
    hideGuides: "Скрыть вспомогательные линии",
    replay: "Повторить анимацию точек",
    challenge: "Быстрое задание",
    challengeStart: "Какая точка соответствует паре",
    challengeEnd: "? Выберите точку и проверьте ответ.",
    check: "Проверить ответ",
    correct: "Верно! Вы нашли нужную пару.",
    incorrect: "Пока нет. Считайте значения по горизонтальной и вертикальной осям и попробуйте ещё раз.",
    pointLabel: "Точка {name}: занятия {x} ч, результат {y} баллов",
    mascot: "Привет! Я Пико — точка. Одна пара данных — одна точка на графике!",
    mascotBadge: "Пико — точка",
    chartAria: "Интерактивная диаграмма рассеяния времени занятий и результатов теста. Выберите точку, чтобы увидеть значения.",
  },
  sections: [
    {
      title: "1. Двумерные данные: два показателя одного наблюдения",
      summary: "Двумерные данные содержат два значения для одного и того же объекта наблюдения. Например, для каждого ученика можно записать время занятий и результат теста. Эти значения должны относиться к одному человеку или объекту.",
      keyIdeas: [
        "Каждая строка данных соответствует одному объекту наблюдения.",
        "Значения пары берутся из одной и той же строки.",
        "Не угадывайте пропущенное значение и не объединяйте данные произвольно.",
      ],
      examples: [
        {
          title: "Найти пару в таблице",
          question: "В классе записали время занятий и результат теста каждого ученика. Найдите пару данных для записи B.",
          steps: [
            "Посмотрите на два столбца, заполненные для каждого ученика.",
            "В записи B указаны 2 часа занятий и 72 балла.",
            "Сохраните оба значения из одной строки как пару.",
          ],
          answer: "Запись B представлена одной парой данных.",
          math: "B=(2,72)",
          tip: "Не объединяйте время занятий одного ученика с результатом другого.",
        },
        {
          title: "Сохранять пары при изменении порядка",
          question: "Три наблюдения записаны не по времени занятий. Запишите пары для A, B и C, не смешивая значения.",
          steps: [
            "До сортировки возьмите оба значения из каждой строки.",
            "В записи A — 3 часа и 25 баллов; в B — 1 час и 15 баллов; в C — 2 часа и 21 балл.",
            "Если меняете порядок таблицы, перемещайте строку целиком, чтобы пара не распалась.",
          ],
          answer: "Порядок строк можно изменить, но значения внутри пары должны оставаться вместе.",
          math: "A=(3,25),\\quad B=(1,15),\\quad C=(2,21)",
          tip: "Считайте каждую строку единым набором данных и не сортируйте столбцы отдельно.",
        },
        {
          title: "Если одно значение отсутствует",
          question: "В опыте записывают температуру и время растворения. Для записи B время не указано. Сколько полных пар можно использовать?",
          steps: [
            "Проверьте, указаны ли обе переменные в каждой записи.",
            "Запись B неполная, поэтому её нельзя обозначить точкой.",
            "Используйте только записи A, C и D; не придумывайте неизмеренное значение.",
          ],
          answer: "Для построения доступны три полные пары.",
          math: "A=(20,8),\\quad C=(24,6),\\quad D=(26,5)",
          tip: "Отмечайте пропуск, а не заменяйте его догадкой.",
        },
      ],
    },
    {
      title: "2. Превращаем пару данных в точку",
      summary: "На диаграмме рассеяния каждая пара изображается точкой на координатной плоскости. Первую переменную считывают по горизонтальной оси, вторую — по вертикальной.",
      keyIdeas: [
        "Сначала считывайте горизонтальную координату, затем вертикальную.",
        "Каждая полная пара даёт одну точку.",
        "Близкие точки всё равно соответствуют разным наблюдениям.",
      ],
      examples: [
        {
          title: "Поставить одну точку",
          question: "На диаграмме времени занятий и результатов теста отметьте наблюдение: 2 часа занятий и 70 баллов.",
          steps: [
            "Найдите 2 на горизонтальной оси.",
            "От этой позиции двигайтесь вверх до уровня 70 на вертикальной оси.",
            "Поставьте точку в месте пересечения этих значений.",
          ],
          answer: "Координаты точки такие:",
          math: "(2,70)",
          tip: "Порядок координат совпадает с порядком осей: сначала горизонтальная, затем вертикальная.",
        },
        {
          title: "Преобразовать таблицу в несколько точек",
          question: "В таблице есть четыре пары времени занятий и результатов. Найдите координаты записи D и число точек для диаграммы.",
          steps: [
            "Считайте оба значения из записи D.",
            "В записи D указаны 4 часа и 88 баллов — это одна координата.",
            "Полных записей четыре, поэтому для каждой отметьте одну точку.",
          ],
          answer: "Запись D — одна из четырёх точек диаграммы.",
          math: "D=(4,88)",
          tip: "Число точек равно числу полных пар, а не числу столбцов.",
        },
        {
          title: "Почему важен порядок координат?",
          question: "Точка записана как (4,3). Определите её значения по горизонтальной и вертикальной осям и сравните с (3,4).",
          steps: [
            "Первое число считывается по горизонтальной оси.",
            "Второе число считывается по вертикальной оси.",
            "При перестановке чисел положение точки меняется: это уже другая точка.",
          ],
          answer: "Переставленные координаты обозначают другое положение.",
          math: "(4,3)\\ne(3,4)",
          tip: "Запомните: сначала горизонталь, затем вертикаль.",
        },
      ],
    },
    {
      title: "3. Как сделать диаграмму рассеяния понятной",
      summary: "На понятной диаграмме подписаны обе переменные и их единицы, шкала равномерна, а точки хорошо видны. В обычных парных данных точки не соединяют линиями автоматически.",
      keyIdeas: [
        "Поместите объясняющую переменную на горизонтальную ось.",
        "Соблюдайте равномерность делений и указывайте единицы.",
        "Одна точка — одно наблюдение; соединяйте точки только при наличии причины.",
      ],
      examples: [
        {
          title: "Выбрать подписи осей и единицы",
          question: "Нужно изобразить время занятий в часах и результат теста в баллах. Подпишите обе оси.",
          steps: [
            "Определите переменную для сравнения — время занятий.",
            "Поместите время занятий на горизонтальную ось и укажите единицу.",
            "Поместите результат теста на вертикальную ось и также укажите единицу.",
          ],
          answer: "Подпишите горизонтальную ось «Время занятий (часы)», а вертикальную — «Результат теста (баллы)».",
          math: "",
          tip: "Без единицы измерения число может быть трудно понять.",
        },
        {
          title: "Выбрать равномерную шкалу",
          question: "Время занятий — от 0 до 8 часов, результаты — от 40 до 100 баллов. Выберите удобный шаг шкалы.",
          steps: [
            "Найдите минимальное и максимальное значения каждой переменной.",
            "На оси времени делайте отметки через 2 часа, а на оси результатов — через 10 баллов.",
            "Сохраняйте одинаковые промежутки делений на каждой оси и разместите все данные.",
          ],
          answer: "Равномерная шкала упрощает сравнение положения точек.",
          math: "\\Delta x=2,\\quad \\Delta y=10",
          tip: "Шаги на осях могут различаться, но внутри каждой оси они должны быть постоянными.",
        },
        {
          title: "Нужно ли соединять точки?",
          question: "Четыре точки обозначают четырёх разных учеников. Следует ли соединить их одной линией?",
          steps: [
            "Каждая точка обозначает отдельного ученика, а не непрерывную последовательность во времени.",
            "Линия может создать впечатление несуществующего пути между учениками.",
            "Покажите отдельные точки; соединяйте их, только если это оправдано контекстом и целью.",
          ],
          answer: "Для этих данных покажите четыре несоединённые точки.",
          math: "4\\longrightarrow4",
          tip: "Диаграмма рассеяния показывает связь, но не доказывает причинно-следственную зависимость.",
        },
      ],
    },
  ],
};

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, LessonCopy>;

const exampleData: Array<Array<Array<[string, number | null, number | null]>>> = [
  [
    [["A", 1, 60], ["B", 2, 72], ["C", 3, 84]],
    [["A", 3, 25], ["B", 1, 15], ["C", 2, 21]],
    [["A", 20, 8], ["B", 22, null], ["C", 24, 6], ["D", 26, 5]],
  ],
  [
    [["A", 1, 50], ["B", 2, 70], ["C", 3, 74], ["D", 4, 82], ["E", 5, 92]],
    [["A", 1, 52], ["B", 2, 64], ["C", 3, 76], ["D", 4, 88]],
    [["A", 4, 3]],
  ],
  [
    [["A", 1, 60], ["B", 2, 72], ["C", 3, 84]],
    [["A", 0, 40], ["B", 2, 50], ["C", 4, 70], ["D", 6, 80], ["E", 8, 100]],
    [["A", 1, 18], ["B", 2, 20], ["C", 3, 17], ["D", 4, 23]],
  ],
];

const chartPoints = [
  { name: "A", x: 1, y: 50, color: "#2563eb" },
  { name: "B", x: 2, y: 70, color: "#ea580c" },
  { name: "C", x: 3, y: 74, color: "#9333ea" },
  { name: "D", x: 4, y: 82, color: "#059669" },
  { name: "E", x: 5, y: 92, color: "#db2777" },
];

const difficultyLabels = (copy: LessonCopy) => [copy.labels.easy, copy.labels.medium, copy.labels.hard];

const DataTable = ({ rows, copy }: {
  rows: Array<[string, number | null, number | null]>;
  copy: LessonCopy;
}) => (
  <div className="my-4 overflow-x-auto rounded-xl border border-slate-200 bg-white">
    <table className="w-full min-w-[250px] border-collapse text-left text-sm text-slate-800">
      <thead className="bg-slate-100 text-xs font-bold uppercase tracking-wide text-slate-600">
        <tr>
          <th className="px-3 py-2">{copy.labels.record}</th>
          <th className="px-3 py-2"><InlineMath math="x" /></th>
          <th className="px-3 py-2"><InlineMath math="y" /></th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([record, x, y]) => (
          <tr key={record} className="border-t border-slate-200">
            <th className="px-3 py-2 font-semibold">{record}</th>
            <td className="px-3 py-2">{x === null ? "—" : <InlineMath math={String(x)} />}</td>
            <td className="px-3 py-2">{y === null ? "—" : <InlineMath math={String(y)} />}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const ScatterStudio = ({ copy }: { copy: LessonCopy }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showGuides, setShowGuides] = useState(true);
  const [replayKey, setReplayKey] = useState(0);
  const [challengeResult, setChallengeResult] = useState<"correct" | "incorrect" | null>(null);
  const reduceMotion = useReducedMotion();
  const selected = chartPoints[selectedIndex];
  const bounds = { left: 86, right: 32, top: 28, bottom: 76 };
  const plotWidth = 760 - bounds.left - bounds.right;
  const plotHeight = 400 - bounds.top - bounds.bottom;
  const toX = (value: number) => bounds.left + (value / 6) * plotWidth;
  const toY = (value: number) => bounds.top + ((100 - value) / 60) * plotHeight;
  const selectedX = toX(selected.x);
  const selectedY = toY(selected.y);
  const challengeIndex = 2;
  const pointAriaLabel = (point: typeof chartPoints[number]) =>
    copy.chart.pointLabel
      .replace("{name}", point.name)
      .replace("{x}", String(point.x))
      .replace("{y}", String(point.y));

  const selectPoint = (index: number) => {
    setSelectedIndex(index);
    setChallengeResult(null);
  };

  return (
    <section className="rounded-2xl border border-cyan-300/25 bg-card/80 p-4 shadow-xl shadow-cyan-950/10 backdrop-blur sm:p-6">
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-cyan-200/30 bg-white shadow-sm">
          <motion.svg
            viewBox="0 0 80 80"
            className="h-12 w-12"
            role="img"
            aria-label={copy.chart.mascot}
            animate={reduceMotion ? undefined : { y: [0, -3, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <rect x="10" y="12" width="60" height="56" rx="18" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="3" />
            <circle cx="30" cy="36" r="5" fill="#1e3a8a" />
            <circle cx="50" cy="36" r="5" fill="#1e3a8a" />
            <path d="M29 51 Q40 60 51 51" fill="none" stroke="#ea580c" strokeWidth="4" strokeLinecap="round" />
            <circle cx="62" cy="17" r="7" fill="#f97316" />
            <path d="M40 12 V5" stroke="#1d4ed8" strokeWidth="3" strokeLinecap="round" />
            <circle cx="40" cy="4" r="3" fill="#9333ea" />
          </motion.svg>
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-lg font-bold text-primary">{copy.chart.title}</h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{copy.chart.description}</p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/30 bg-amber-400/10 px-3 py-1 text-xs font-bold text-amber-700 dark:text-amber-200">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          {copy.chart.mascotBadge}
        </span>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 sm:p-4">
        <svg
          viewBox="0 0 760 400"
          className="block h-auto w-full"
          role="img"
          aria-label={copy.chart.chartAria}
        >
          <rect x="0" y="0" width="760" height="400" rx="18" fill="#ffffff" />
          {[40, 50, 60, 70, 80, 90, 100].map((tick) => {
            const y = toY(tick);
            return (
              <g key={`y-${tick}`}>
                <line x1={bounds.left} y1={y} x2={760 - bounds.right} y2={y} stroke="#dbe4ef" strokeDasharray="4 5" />
                <text x={bounds.left - 13} y={y + 4} textAnchor="end" fill="#475569" fontSize="12">{tick}</text>
              </g>
            );
          })}
          {[0, 1, 2, 3, 4, 5, 6].map((tick) => {
            const x = toX(tick);
            return (
              <g key={`x-${tick}`}>
                <line x1={x} y1={bounds.top} x2={x} y2={400 - bounds.bottom} stroke="#eef2f7" />
                <text x={x} y={400 - bounds.bottom + 22} textAnchor="middle" fill="#475569" fontSize="12">{tick}</text>
              </g>
            );
          })}
          <line x1={bounds.left} y1={bounds.top} x2={bounds.left} y2={400 - bounds.bottom} stroke="#334155" strokeWidth="2" />
          <line x1={bounds.left} y1={400 - bounds.bottom} x2={760 - bounds.right} y2={400 - bounds.bottom} stroke="#334155" strokeWidth="2" />
          <text x={bounds.left + plotWidth / 2} y="386" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">
            {copy.chart.xAxis}
          </text>
          <text
            x="20"
            y={bounds.top + plotHeight / 2}
            textAnchor="middle"
            fill="#0f172a"
            fontSize="13"
            fontWeight="700"
            transform={`rotate(-90 20 ${bounds.top + plotHeight / 2})`}
          >
            {copy.chart.yAxis}
          </text>
          {showGuides && (
            <g aria-hidden="true">
              <line x1={selectedX} y1={selectedY} x2={selectedX} y2={400 - bounds.bottom} stroke="#7c3aed" strokeWidth="2" strokeDasharray="5 5" />
              <line x1={bounds.left} y1={selectedY} x2={selectedX} y2={selectedY} stroke="#7c3aed" strokeWidth="2" strokeDasharray="5 5" />
            </g>
          )}
          {chartPoints.map((point, index) => {
            const isSelected = index === selectedIndex;
            return (
              <g key={`${replayKey}-${point.name}`}>
                {isSelected && <circle cx={toX(point.x)} cy={toY(point.y)} r="15" fill={point.color} opacity=".16" />}
                <motion.circle
                  cx={toX(point.x)}
                  cy={toY(point.y)}
                  r={isSelected ? 9 : 7}
                  fill={point.color}
                  stroke="#ffffff"
                  strokeWidth="2"
                  className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  tabIndex={0}
                  role="button"
                  aria-label={pointAriaLabel(point)}
                  aria-pressed={isSelected}
                  onClick={() => selectPoint(index)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      selectPoint(index);
                    }
                  }}
                  initial={reduceMotion ? false : { scale: 0.2, opacity: 0.35 }}
                  animate={{ scale: 1, opacity: 1, r: isSelected ? 9 : 7 }}
                  transition={{ duration: 0.4, delay: reduceMotion ? 0 : index * 0.08 }}
                  style={{ transformBox: "fill-box", transformOrigin: "center", cursor: "pointer" }}
                />
                <text x={toX(point.x) + 10} y={toY(point.y) - 10} fill={point.color} fontSize="12" fontWeight="800">{point.name}</text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setShowGuides((value) => !value)}
          className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-sm font-semibold text-foreground transition hover:border-primary"
        >
          {showGuides ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
          {showGuides ? copy.chart.hideGuides : copy.chart.showGuides}
        </button>
        <button
          type="button"
          onClick={() => { setReplayKey((value) => value + 1); setSelectedIndex(0); setChallengeResult(null); }}
          className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-sm font-semibold text-foreground transition hover:border-primary"
        >
          <Play className="h-4 w-4" aria-hidden="true" />
          {copy.chart.replay}
        </button>
        <div className="ml-auto rounded-xl border border-violet-300/30 bg-violet-400/10 px-3 py-2 text-sm text-foreground" aria-live="polite">
          <span className="font-semibold">{copy.chart.selectedPoint}: </span>
          <InlineMath math={`${selected.name}=(${selected.x},${selected.y})`} />
          <span className="ml-2 hidden text-xs text-muted-foreground sm:inline">{copy.chart.selectedHint}</span>
        </div>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-5" role="group" aria-label={copy.chart.choosePoint}>
        {chartPoints.map((point, index) => (
          <button
            type="button"
            key={point.name}
            onClick={() => selectPoint(index)}
            aria-pressed={index === selectedIndex}
            className={`flex min-h-11 items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold transition ${
              index === selectedIndex ? "border-violet-500 bg-violet-100 text-violet-950" : "border-border bg-background text-foreground hover:border-primary"
            }`}
          >
            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: point.color }} aria-hidden="true" />
            <span>{point.name}</span>
            <InlineMath math={`(${point.x},${point.y})`} />
          </button>
        ))}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">{copy.chart.choosePoint}</p>

      <div className="mt-5 rounded-2xl border border-amber-300/30 bg-amber-400/10 p-4">
        <div className="flex items-start gap-3">
          <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-300" aria-hidden="true" />
          <div className="flex-1">
            <h3 className="font-display font-bold text-foreground">{copy.chart.challenge}</h3>
            <p className="mt-1 text-sm text-foreground">
              {copy.chart.challengeStart} <InlineMath math="(3,74)" />{copy.chart.challengeEnd}
            </p>
            <button
              type="button"
              onClick={() => setChallengeResult(selectedIndex === challengeIndex ? "correct" : "incorrect")}
              className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-xl bg-amber-500 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-amber-400"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              {copy.chart.check}
            </button>
            {challengeResult && (
              <p className={`mt-2 text-sm font-semibold ${challengeResult === "correct" ? "text-emerald-700 dark:text-emerald-300" : "text-rose-700 dark:text-rose-300"}`} aria-live="polite">
                {challengeResult === "correct" ? copy.chart.correct : copy.chart.incorrect}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const SmaStatistikaBivariatDiagramPencarPage = () => {
  const { language } = useLanguage();
  const copy = pickLang(translations, language);
  const difficulty = difficultyLabels(copy);

  return (
    <div className="animation-submaterial-route sma-statistika-route relative min-h-[100dvh] overflow-hidden bg-[#080f1e] text-slate-100">
      <Starfield />
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/statistika-data-bivariat" />
      <main className="relative z-10 mx-auto w-full max-w-3xl space-y-6 px-4 pb-24 pt-10 sm:px-6 sm:pt-14">
        <header className="overflow-hidden rounded-3xl border border-cyan-200/20 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 p-5 shadow-2xl shadow-cyan-950/20 sm:p-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-200/30 bg-cyan-300/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-cyan-100">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            {copy.eyebrow}
          </div>
          <h1 className="font-display text-3xl font-black leading-tight text-white sm:text-4xl">{copy.title}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">{copy.intro}</p>
          <div className="mt-6 rounded-2xl border border-emerald-200/20 bg-emerald-400/10 p-4">
            <h2 className="mb-2 flex items-center gap-2 font-display font-bold text-emerald-100">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              {copy.objectiveTitle}
            </h2>
            <ul className="space-y-1.5 text-sm leading-relaxed text-slate-100">
              {copy.objectives.map((objective) => <li key={objective}>• {objective}</li>)}
            </ul>
          </div>
        </header>

        <div className="rounded-2xl border border-violet-300/25 bg-violet-400/10 p-5">
          <div className="mb-2 flex items-center gap-2 text-violet-700 dark:text-violet-200">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
            <h2 className="font-display font-bold">{copy.labels.summary}</h2>
          </div>
          <p className="text-sm leading-relaxed text-foreground">{copy.overallSummary}</p>
          <p className="mt-2 text-sm leading-relaxed text-foreground">
            <strong>{copy.pairLabel}: </strong><InlineMath math="(x,y)" /> · {copy.pairExplanation}
          </p>
        </div>

        <ScatterStudio copy={copy} />

        {copy.sections.map((section, sectionIndex) => (
          <section key={section.title} className="rounded-2xl border border-border bg-card/80 p-5 shadow-lg backdrop-blur sm:p-6">
            <div className="mb-5 border-b border-border pb-4">
              <p className="mb-1 text-xs font-black uppercase tracking-[0.18em] text-primary">{copy.labels.summary}</p>
              <h2 className="font-display text-xl font-black text-foreground sm:text-2xl">{section.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{section.summary}</p>
              <div className="mt-4 rounded-xl border border-cyan-300/25 bg-cyan-400/10 p-4">
                <h3 className="mb-2 font-bold text-cyan-800 dark:text-cyan-100">{copy.labels.keyIdeas}</h3>
                <ul className="space-y-1.5 text-sm leading-relaxed text-foreground">
                  {section.keyIdeas.map((idea) => <li key={idea}>• {idea}</li>)}
                </ul>
              </div>
            </div>

            <div className="space-y-4">
              {section.examples.map((example, exampleIndex) => {
                const rows = exampleData[sectionIndex][exampleIndex];
                return (
                  <article key={example.title} className="overflow-hidden rounded-xl border border-border bg-background/70">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
                      <h3 className="font-display font-bold text-foreground">{copy.labels.example} {exampleIndex + 1}: {example.title}</h3>
                      <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                        {difficulty[exampleIndex]}
                      </span>
                    </div>
                    <div className="space-y-4 p-4">
                      <div className="rounded-xl border-l-4 border-cyan-500 bg-cyan-400/10 p-3">
                        <p className="mb-1 text-xs font-black uppercase tracking-wider text-cyan-800 dark:text-cyan-200">{copy.labels.question}</p>
                        <p className="text-sm leading-relaxed text-foreground">{example.question}</p>
                      </div>
                      <div>
                        <p className="mb-2 text-xs font-black uppercase tracking-wider text-muted-foreground">{copy.labels.data}</p>
                        <DataTable rows={rows} copy={copy} />
                      </div>
                      <div className="rounded-xl border border-violet-300/25 bg-violet-400/10 p-3">
                        <p className="mb-2 text-xs font-black uppercase tracking-wider text-violet-800 dark:text-violet-200">{copy.labels.solution}</p>
                        <ol className="space-y-2 text-sm leading-relaxed text-foreground">
                          {example.steps.map((step, stepIndex) => (
                            <li key={step} className="flex gap-2">
                              <span
                                aria-label={`${copy.labels.step} ${stepIndex + 1}`}
                                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-500 text-xs font-black text-white"
                              >
                                {stepIndex + 1}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                        <div className="mt-3 rounded-lg bg-white px-3 py-2 text-center text-slate-900">
                                          <span className="mr-2 text-xs font-black uppercase text-violet-700">{copy.labels.answer}:</span>
                                          <span className="text-sm">{example.answer} </span>
                                          {example.math && <InlineMath math={example.math} />}
                        </div>
                      </div>
                      <blockquote className="rounded-xl border border-amber-300/25 bg-amber-400/10 px-4 py-3 text-sm leading-relaxed text-foreground">
                        <strong className="text-amber-800 dark:text-amber-200">{copy.labels.tip}: </strong>{example.tip}
                      </blockquote>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}

        <footer className="rounded-2xl border border-emerald-300/25 bg-emerald-400/10 p-5 text-center">
          <p className="font-display text-lg font-bold text-emerald-800 dark:text-emerald-100">
            <CheckCircle2 className="mr-2 inline h-5 w-5" aria-hidden="true" />
            {copy.labels.answer}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-foreground">
            <InlineMath math="1\\longleftrightarrow1" /> · {copy.closingNote}
          </p>
        </footer>
      </main>
    </div>
  );
};

export default SmaStatistikaBivariatDiagramPencarPage;
