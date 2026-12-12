import { useEffect, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
} from "lucide-react";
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
  steps: string[];
  math: string[];
  answerMath: string;
  conclusion: string;
};

type ProjectIdea = {
  title: string;
  question: string;
  xLabel: string;
  yLabel: string;
};

type ProjectStage = {
  title: string;
  detail: string;
};

const id = {
  title: "Proyek Mini: Menyelidiki Hubungan Data di Sekitar Kita",
  eyebrow: "STATISTIKA BIVARIAT · BUKU ANIMASI SMA",
  intro:
    "Saatnya jadi penjelajah data! Pilih pertanyaan sederhana dari kehidupan sehari-hari, kumpulkan pasangan data dengan etis, lalu ceritakan pola yang kamu temukan—tanpa buru-buru mengklaim sebab-akibat.",
  back: "Kembali ke Statistika Bivariat",
  summaryTitle: "Ringkasan Intisari",
  summary:
    "Proyek data bivariabel menyelidiki hubungan antara dua variabel pada unit pengamatan yang sama. Proyek yang baik punya pertanyaan terukur, cara pengumpulan yang adil, visualisasi yang sesuai, analisis yang jujur, dan kesimpulan yang dibatasi oleh data.",
  formulaTitle: "Rumus inti",
  flowTitle: "Peta perjalanan proyek",
  projectFlow: [
    {
      title: "Tentukan pertanyaan",
      detail:
        "Pilih dua hal yang dapat diukur pada setiap objek atau peserta. Tulis pertanyaan yang tidak mengarahkan jawaban.",
    },
    {
      title: "Rancang pengumpulan",
      detail:
        "Tentukan populasi, cara memilih sampel, satuan, waktu pengamatan, dan aturan pencatatan sebelum mulai.",
    },
    {
      title: "Kumpulkan pasangan",
      detail:
        "Satu baris mewakili satu objek pengamatan. Catat nilai variabel pertama dan kedua untuk unit yang sama.",
    },
    {
      title: "Tampilkan dan analisis",
      detail:
        "Periksa data, buat diagram pencar, lalu baca arah, bentuk, kekuatan pola, dan titik yang tidak biasa.",
    },
    {
      title: "Simpulkan dan bagikan",
      detail:
        "Jawab pertanyaan dengan bukti, sebutkan keterbatasan, dan bedakan asosiasi dari sebab-akibat.",
    },
  ] satisfies [ProjectStage, ProjectStage, ProjectStage, ProjectStage, ProjectStage],
  ideaTitle: "Pilih ide penyelidikan",
  ideaIntro:
    "Pilih satu pemantik untuk memulai. Kamu boleh mengubah pertanyaannya agar cocok dengan lingkungan dan data yang aman dikumpulkan.",
  ideas: [
    {
      title: "Waktu latihan dan skor kuis",
      question:
        "Apakah durasi latihan mandiri dalam seminggu berasosiasi dengan skor kuis pada kelompok yang diamati?",
      xLabel: "Waktu latihan (jam)",
      yLabel: "Skor kuis (poin)",
    },
    {
      title: "Waktu layar dan durasi tidur",
      question:
        "Bagaimana pola antara waktu layar harian dan durasi tidur pada peserta yang bersedia berbagi data?",
      xLabel: "Waktu layar (jam)",
      yLabel: "Durasi tidur (jam)",
    },
    {
      title: "Jarak perjalanan dan waktu tempuh",
      question:
        "Apakah jarak perjalanan ke sekolah berhubungan dengan waktu tempuh pada rute yang dipilih?",
      xLabel: "Jarak (km)",
      yLabel: "Waktu tempuh (menit)",
    },
  ] satisfies [ProjectIdea, ProjectIdea, ProjectIdea],
  ethicsTitle: "Kesepakatan aman saat mengumpulkan data",
  ethics: [
    "Minta izin dan jelaskan tujuan sebelum mencatat jawaban orang lain.",
    "Ikut serta harus sukarela; siapa pun boleh melewati pertanyaan atau berhenti.",
    "Jangan catat nama, alamat, kontak, kata sandi, atau informasi pribadi yang tidak diperlukan.",
    "Hindari pertanyaan sensitif. Simpan data seperlunya dan bagikan hanya dalam bentuk rangkuman.",
    "Jangan mengubah atau mengarang angka agar hasil terlihat lebih menarik.",
  ],
  reportTitle: "Kerangka laporan singkat",
  reportParts: [
    "Pertanyaan dan alasan memilihnya",
    "Populasi, sampel, variabel, satuan, dan cara pengumpulan",
    "Tabel ringkas atau diagram pencar yang sudah diberi label",
    "Pola yang ditemukan beserta bukti angkanya",
    "Kesimpulan, keterbatasan, dan pertanyaan lanjutan",
  ],
  visualTitle: "Studio Diagram Pencar",
  visualInstructions:
    "Pilih pola contoh, edit nilai pasangan data, tambahkan atau hapus titik, dan amati nilai korelasi berubah. Tekan Putar untuk berganti pola. Data bawaan hanya simulasi, bukan hasil survei sungguhan.",
  chartAria:
    "Diagram pencar interaktif untuk pasangan data. Titik dapat diedit, ditambah, dan dihapus.",
  xAxis: "Variabel pertama",
  yAxis: "Variabel kedua",
  tableTitle: "Pasangan data",
  pointName: "Titik",
  xValue: "Nilai X",
  yValue: "Nilai Y",
  editPoint: "Ubah nilai titik",
  addPoint: "Tambah pasangan",
  removePoint: "Hapus titik",
  pointLimit: "Maksimal 20 pasangan pada studio ini.",
  patternTitle: "Pola latihan",
  positivePattern: "Pola positif",
  curvedPattern: "Pola melengkung",
  negativePattern: "Pola negatif",
  play: "Putar pola",
  pause: "Jeda pola",
  reset: "Atur ulang",
  correlationTitle: "Korelasi pada data latihan",
  correlationNote:
    "Nilai korelasi merangkum pola linear. Intip diagramnya juga: pola melengkung bisa saja memiliki korelasi dekat nol.",
  needMorePoints: "Tambahkan setidaknya tiga pasangan untuk menghitung korelasi latihan.",
  noVariation: "Korelasi tidak dapat dihitung jika salah satu variabel tidak bervariasi.",
  positiveResult:
    "Nilai positif: ketika X cenderung lebih besar, Y juga cenderung lebih besar pada pasangan data ini.",
  negativeResult:
    "Nilai negatif: ketika X cenderung lebih besar, Y cenderung lebih kecil pada pasangan data ini.",
  nearZeroResult:
    "Nilai dekat nol: pola linear tidak tampak jelas. Periksa diagram karena pola melengkung mungkin tetap ada.",
  noClearDirection: "Belum tampak arah linear yang jelas.",
  patternSign: "Arah pola linear",
  sampleCount: "Banyak pasangan",
  cautionTitle: "Ingat batas kesimpulan",
  caution:
    "Diagram pencar dan korelasi merangkum data yang dikumpulkan, bukan semua orang atau semua keadaan. Sampel sukarela dapat bias, pencilan dapat mengubah pola, dan asosiasi tidak otomatis berarti sebab-akibat.",
  examplesTitle: "Contoh Soal dan Pembahasan",
  easyLabel: "Mudah",
  mediumLabel: "Sedang",
  hardLabel: "Sulit",
  questionLabel: "Soal",
  discussionLabel: "Pembahasan langkah demi langkah",
  answerLabel: "Jawaban dan makna",
  examples: [
    {
      title: "Membaca arah dari pasangan data",
      prompt:
        "Sebuah kelompok mencatat jam latihan dan skor kuis untuk lima sesi belajar. Dari pasangan nilai berikut, arah pola apa yang tampak?",
      questionMath:
        "(1,2),\\ (2,3),\\ (3,4),\\ (4,6),\\ (5,7)",
      steps: [
        "Urutkan pasangan berdasarkan nilai variabel pertama.",
        "Amati perubahan nilai variabel kedua saat variabel pertama bertambah.",
        "Nilai kedua cenderung meningkat, meskipun kenaikannya tidak harus sama pada setiap pasangan.",
        "Laporkan arah asosiasi pada data, bukan klaim bahwa latihan pasti menyebabkan skor naik.",
      ],
      math: [
        "x_1<x_2<x_3<x_4<x_5",
        "y_1<y_2<y_3<y_4<y_5",
        "x\\uparrow,\\quad y\\uparrow",
        "r>0",
      ],
      answerMath: "r>0",
      conclusion:
        "Pasangan data menunjukkan asosiasi positif: sesi dengan jam latihan lebih lama cenderung memiliki skor lebih tinggi. Data kecil ini belum membuktikan bahwa latihan menyebabkan perubahan skor.",
    },
    {
      title: "Menghitung korelasi dari ringkasan",
      prompt:
        "Untuk data dua variabel, diketahui jumlah hasil kali simpangan dan jumlah kuadrat simpangan berikut. Hitung korelasi, lalu jelaskan artinya untuk laporan proyek.",
      questionMath:
        "S_{xy}=12,\\quad S_{xx}=20,\\quad S_{yy}=20",
      steps: [
        "Tuliskan rumus korelasi menggunakan tiga ringkasan yang diberikan.",
        "Hitung penyebut sebagai akar hasil kali jumlah kuadrat simpangan.",
        "Bagi pembilang dengan penyebut.",
        "Baca tanda untuk arah dan nilai mutlak untuk seberapa rapat pola linear; tetap periksa diagram pencar.",
      ],
      math: [
        "r=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}",
        "\\sqrt{20\\times20}=20",
        "r=\\frac{12}{20}=0.6",
        "-1\\le r\\le1",
      ],
      answerMath: "r=0.6",
      conclusion:
        "Korelasi bernilai positif, jadi pola linearnya bergerak searah. Nilai ini merangkum data sampel, bukan ukuran sebab-akibat atau jaminan pola yang sama pada semua orang.",
    },
    {
      title: "Menguji klaim dan memperbaiki rancangan",
      prompt:
        "Delapan teman yang menawarkan diri mengisi formulir tentang waktu belajar dan nilai. Korelasi sampelnya 0,92. Laporan menyatakan bahwa belajar lebih lama menyebabkan semua siswa di sekolah memperoleh nilai lebih tinggi. Temukan masalahnya dan usulkan perbaikan.",
      questionMath:
        "n=8,\\quad r=0.92",
      steps: [
        "Korelasi positif yang besar menggambarkan pola linear pada delapan jawaban tersebut saja.",
        "Sampel sukarela berukuran kecil mungkin tidak mewakili seluruh siswa; peserta yang memilih ikut bisa berbeda.",
        "Pengamatan tidak mengendalikan kemampuan awal, kualitas tidur, dukungan belajar, atau faktor lain.",
        "Ubah klaim menjadi asosiasi pada responden, perluas dan jelaskan cara memilih sampel, lalu ukur variabel dengan aturan yang konsisten.",
      ],
      math: [
        "r=0.92>0",
        "n=8",
        "r=0.92",
        "n=8",
      ],
      answerMath: "n=8,\\quad r=0.92",
      conclusion:
        "Kesimpulan awal terlalu luas dan kausal. Laporan yang lebih jujur menyatakan bahwa waktu belajar dan nilai berasosiasi positif pada delapan responden yang ikut, lalu mencantumkan bias sukarela, ukuran sampel, dan faktor yang belum diukur sebagai keterbatasan.",
    },
  ] satisfies [ExampleCopy, ExampleCopy, ExampleCopy],
  tipTitle: "Trik jitu",
  tip:
    "Simpan catatan cara data dikumpulkan sejak hari pertama. Nanti kamu tidak hanya punya angka, tetapi juga bisa menjelaskan siapa yang terwakili, apa yang belum terukur, dan seberapa jauh hasil boleh ditafsirkan.",
  outroTitle: "Giliran timmu menyelidiki!",
  outro:
    "Pilih satu pertanyaan, buat rencana pengumpulan yang aman, lalu cobalah memasukkan pasangan data ke Studio Diagram Pencar. Tutup proyek dengan satu kesimpulan yang didukung grafik dan satu keterbatasan yang kamu sadari.",
};

type LessonCopy = typeof id;

const en: LessonCopy = {
  title: "Mini Project: Investigating Data Relationships Around Us",
  eyebrow: "BIVARIATE STATISTICS · HIGH SCHOOL ANIMATED BOOK",
  intro:
    "Time to explore data! Choose a simple everyday question, collect paired observations ethically, and tell the story of the pattern you find—without rushing to claim cause and effect.",
  back: "Back to Bivariate Statistics",
  summaryTitle: "Key Takeaways",
  summary:
    "A bivariate data project investigates how two variables relate for the same observational units. A strong project has a measurable question, fair data collection, an appropriate visual, honest analysis, and conclusions limited by the data.",
  formulaTitle: "Core formula",
  flowTitle: "Project roadmap",
  projectFlow: [
    {
      title: "Choose a question",
      detail:
        "Pick two things that can be measured for each object or participant. Write a question that does not lead people toward an answer.",
    },
    {
      title: "Plan the collection",
      detail:
        "Decide on the population, sampling method, units, observation period, and recording rules before you begin.",
    },
    {
      title: "Collect pairs",
      detail:
        "Each row represents one observational unit. Record both variable values for the same unit.",
    },
    {
      title: "Display and analyze",
      detail:
        "Check the data, make a scatter plot, and look at direction, shape, strength, and unusual points.",
    },
    {
      title: "Conclude and share",
      detail:
        "Answer the question with evidence, state limitations, and distinguish association from cause and effect.",
    },
  ] satisfies [ProjectStage, ProjectStage, ProjectStage, ProjectStage, ProjectStage],
  ideaTitle: "Choose an investigation idea",
  ideaIntro:
    "Pick a prompt to get started. You can adapt the question to your setting and the data that can be collected safely.",
  ideas: [
    {
      title: "Practice time and quiz score",
      question:
        "Is weekly independent practice time associated with quiz scores in the group being studied?",
      xLabel: "Practice time (hours)",
      yLabel: "Quiz score (points)",
    },
    {
      title: "Screen time and sleep duration",
      question:
        "What pattern appears between daily screen time and sleep duration among participants willing to share their data?",
      xLabel: "Screen time (hours)",
      yLabel: "Sleep duration (hours)",
    },
    {
      title: "Travel distance and commute time",
      question:
        "Is travel distance to school related to travel time on the route being studied?",
      xLabel: "Distance (km)",
      yLabel: "Travel time (minutes)",
    },
  ] satisfies [ProjectIdea, ProjectIdea, ProjectIdea],
  ethicsTitle: "Safe data-collection agreement",
  ethics: [
    "Ask permission and explain the purpose before recording someone else's answers.",
    "Participation must be voluntary; anyone may skip a question or stop.",
    "Do not record names, addresses, contact details, passwords, or unnecessary personal information.",
    "Avoid sensitive questions. Keep only the data you need and share summaries rather than personal records.",
    "Do not change or invent numbers to make the results look more interesting.",
  ],
  reportTitle: "Short report outline",
  reportParts: [
    "Question and why it was chosen",
    "Population, sample, variables, units, and collection method",
    "A concise table or a clearly labeled scatter plot",
    "Observed pattern with supporting numbers",
    "Conclusion, limitations, and a follow-up question",
  ],
  visualTitle: "Scatter Plot Studio",
  visualInstructions:
    "Choose a sample pattern, edit paired values, add or remove a point, and watch the correlation change. Press Play to cycle through patterns. The built-in data are simulations, not real survey results.",
  chartAria:
    "Interactive scatter plot of paired data. Points can be edited, added, and removed.",
  xAxis: "First variable",
  yAxis: "Second variable",
  tableTitle: "Data pairs",
  pointName: "Point",
  xValue: "X value",
  yValue: "Y value",
  editPoint: "Edit point value",
  addPoint: "Add a pair",
  removePoint: "Remove point",
  pointLimit: "This studio allows up to 20 pairs.",
  patternTitle: "Practice patterns",
  positivePattern: "Positive pattern",
  curvedPattern: "Curved pattern",
  negativePattern: "Negative pattern",
  play: "Play patterns",
  pause: "Pause patterns",
  reset: "Reset",
  correlationTitle: "Correlation in the practice data",
  correlationNote:
    "Correlation summarizes a linear pattern. Inspect the plot too: a curved pattern can have a correlation near zero.",
  needMorePoints: "Add at least three pairs to calculate a practice correlation.",
  noVariation: "Correlation cannot be calculated when either variable has no variation.",
  positiveResult:
    "Positive value: larger X values tend to occur with larger Y values in these pairs.",
  negativeResult:
    "Negative value: larger X values tend to occur with smaller Y values in these pairs.",
  nearZeroResult:
    "Value near zero: a linear pattern is not clear. Check the plot because a curved pattern may still be present.",
  noClearDirection: "No clear linear direction is apparent.",
  patternSign: "Linear pattern direction",
  sampleCount: "Number of pairs",
  cautionTitle: "Remember the limits",
  caution:
    "A scatter plot and correlation summarize the collected data, not everyone or every situation. Volunteer samples may be biased, outliers can change the pattern, and association does not automatically mean cause and effect.",
  examplesTitle: "Worked Examples",
  easyLabel: "Easy",
  mediumLabel: "Medium",
  hardLabel: "Hard",
  questionLabel: "Question",
  discussionLabel: "Step-by-step discussion",
  answerLabel: "Answer and meaning",
  examples: [
    {
      title: "Reading direction from paired data",
      prompt:
        "A group records practice hours and quiz scores for five study sessions. What direction appears in the pairs below?",
      questionMath:
        "(1,2),\\ (2,3),\\ (3,4),\\ (4,6),\\ (5,7)",
      steps: [
        "Order the pairs by the first variable.",
        "Watch how the second variable changes as the first variable increases.",
        "The second values tend to rise, though they do not have to rise by the same amount each time.",
        "Report the association direction in the data, not a claim that practice definitely causes higher scores.",
      ],
      math: [
        "x_1<x_2<x_3<x_4<x_5",
        "y_1<y_2<y_3<y_4<y_5",
        "x\\uparrow,\\quad y\\uparrow",
        "r>0",
      ],
      answerMath: "r>0",
      conclusion:
        "The pairs show a positive association: sessions with more practice hours tend to have higher quiz scores. This small data set does not prove that practice caused the score changes.",
    },
    {
      title: "Calculating correlation from summaries",
      prompt:
        "For two variables, the sum of cross-deviations and the sums of squared deviations are given below. Calculate the correlation and explain what it means for a project report.",
      questionMath:
        "S_{xy}=12,\\quad S_{xx}=20,\\quad S_{yy}=20",
      steps: [
        "Write the correlation formula using the three given summaries.",
        "Calculate the denominator as the square root of the product of the sums of squared deviations.",
        "Divide the numerator by the denominator.",
        "Use the sign for direction and the absolute value for how closely the data follow a linear pattern; inspect the plot too.",
      ],
      math: [
        "r=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}",
        "\\sqrt{20\\times20}=20",
        "r=\\frac{12}{20}=0.6",
        "-1\\le r\\le1",
      ],
      answerMath: "r=0.6",
      conclusion:
        "The correlation is positive, so the linear pattern moves in the same direction. This value summarizes the sample; it is not a measure of cause and effect or a guarantee that every group follows the same pattern.",
    },
    {
      title: "Checking a claim and improving the design",
      prompt:
        "Eight friends volunteered to complete a form about study time and grades. Their sample correlation is 0.92. The report claims that studying longer causes every student at the school to get higher grades. Find the problems and suggest improvements.",
      questionMath:
        "n=8,\\quad r=0.92",
      steps: [
        "A large positive correlation describes a linear pattern in those eight responses only.",
        "A small volunteer sample may not represent all students; people who opt in may differ from others.",
        "The observational data do not control for prior knowledge, sleep quality, learning support, or other factors.",
        "Rewrite the claim as an association among respondents, broaden and explain the sampling method, and measure variables consistently.",
      ],
      math: [
        "r=0.92>0",
        "n=8",
        "r=0.92",
        "n=8",
      ],
      answerMath: "n=8,\\quad r=0.92",
      conclusion:
        "The original conclusion is too broad and causal. A more honest report says that study time and grades were positively associated among the eight volunteers, then notes volunteer bias, sample size, and unmeasured factors as limitations.",
    },
  ] satisfies [ExampleCopy, ExampleCopy, ExampleCopy],
  tipTitle: "Quick tip",
  tip:
    "Keep notes on how data were collected from day one. That way, you will have more than numbers: you can explain who is represented, what was not measured, and how far the results can be interpreted.",
  outroTitle: "Your team gets to investigate!",
  outro:
    "Choose a question, make a safe collection plan, and try entering paired values in the Scatter Plot Studio. Finish with one conclusion supported by the graph and one limitation you noticed.",
};

const msMY: LessonCopy = {
  title: "Projek Mini: Menyiasat Hubungan Data di Sekeliling Kita",
  eyebrow: "STATISTIK BIVARIAT · BUKU ANIMASI SEKOLAH MENENGAH",
  intro:
    "Masa untuk meneroka data! Pilih soalan mudah daripada kehidupan harian, kumpulkan pasangan data secara beretika, kemudian ceritakan corak yang ditemui—tanpa tergesa-gesa mendakwa sebab dan akibat.",
  back: "Kembali ke Statistik Bivariat",
  summaryTitle: "Inti Pati",
  summary:
    "Projek data bivariat menyiasat hubungan antara dua pemboleh ubah pada unit pemerhatian yang sama. Projek yang baik mempunyai soalan yang boleh diukur, pengumpulan data yang adil, visual yang sesuai, analisis yang jujur dan kesimpulan yang terbatas pada data.",
  formulaTitle: "Rumus utama",
  flowTitle: "Peta perjalanan projek",
  projectFlow: [
    {
      title: "Pilih soalan",
      detail:
        "Pilih dua perkara yang boleh diukur bagi setiap objek atau peserta. Tulis soalan yang tidak menggiring jawapan.",
    },
    {
      title: "Rancang pengumpulan",
      detail:
        "Tentukan populasi, kaedah persampelan, unit, tempoh pemerhatian dan peraturan catatan sebelum bermula.",
    },
    {
      title: "Kumpulkan pasangan",
      detail:
        "Setiap baris mewakili satu unit pemerhatian. Catat nilai kedua-dua pemboleh ubah bagi unit yang sama.",
    },
    {
      title: "Paparkan dan analisis",
      detail:
        "Semak data, bina plot taburan, kemudian teliti arah, bentuk, kekuatan corak dan titik luar biasa.",
    },
    {
      title: "Buat kesimpulan dan kongsi",
      detail:
        "Jawab soalan dengan bukti, nyatakan batasan dan bezakan asosiasi daripada sebab dan akibat.",
    },
  ] satisfies [ProjectStage, ProjectStage, ProjectStage, ProjectStage, ProjectStage],
  ideaTitle: "Pilih idea penyiasatan",
  ideaIntro:
    "Pilih satu pencetus untuk bermula. Kamu boleh mengubah suai soalan agar sesuai dengan persekitaran dan data yang selamat dikumpulkan.",
  ideas: [
    {
      title: "Masa latihan dan skor kuiz",
      question:
        "Adakah tempoh latihan kendiri mingguan berasosiasi dengan skor kuiz dalam kumpulan yang dikaji?",
      xLabel: "Masa latihan (jam)",
      yLabel: "Skor kuiz (mata)",
    },
    {
      title: "Masa skrin dan tempoh tidur",
      question:
        "Apakah corak antara masa skrin harian dengan tempoh tidur dalam kalangan peserta yang bersetuju berkongsi data?",
      xLabel: "Masa skrin (jam)",
      yLabel: "Tempoh tidur (jam)",
    },
    {
      title: "Jarak perjalanan dan masa perjalanan",
      question:
        "Adakah jarak perjalanan ke sekolah berkaitan dengan masa perjalanan bagi laluan yang dikaji?",
      xLabel: "Jarak (km)",
      yLabel: "Masa perjalanan (minit)",
    },
  ] satisfies [ProjectIdea, ProjectIdea, ProjectIdea],
  ethicsTitle: "Persetujuan pengumpulan data yang selamat",
  ethics: [
    "Minta izin dan terangkan tujuan sebelum mencatat jawapan orang lain.",
    "Penyertaan mestilah sukarela; sesiapa sahaja boleh melangkau soalan atau berhenti.",
    "Jangan catat nama, alamat, maklumat hubungan, kata laluan atau maklumat peribadi yang tidak diperlukan.",
    "Elakkan soalan sensitif. Simpan data yang diperlukan sahaja dan kongsi dalam bentuk ringkasan.",
    "Jangan ubah atau reka angka supaya hasil kelihatan lebih menarik.",
  ],
  reportTitle: "Rangka laporan ringkas",
  reportParts: [
    "Soalan dan sebab memilihnya",
    "Populasi, sampel, pemboleh ubah, unit dan kaedah pengumpulan",
    "Jadual ringkas atau plot taburan berlabel jelas",
    "Corak yang ditemui berserta angka sokongan",
    "Kesimpulan, batasan dan soalan susulan",
  ],
  visualTitle: "Studio Plot Taburan",
  visualInstructions:
    "Pilih corak contoh, ubah nilai pasangan, tambah atau buang titik, kemudian lihat korelasi berubah. Tekan Main untuk menukar corak. Data terbina dalam hanyalah simulasi, bukan hasil tinjauan sebenar.",
  chartAria:
    "Plot taburan interaktif bagi pasangan data. Titik boleh diubah, ditambah dan dibuang.",
  xAxis: "Pemboleh ubah pertama",
  yAxis: "Pemboleh ubah kedua",
  tableTitle: "Pasangan data",
  pointName: "Titik",
  xValue: "Nilai X",
  yValue: "Nilai Y",
  editPoint: "Ubah nilai titik",
  addPoint: "Tambah pasangan",
  removePoint: "Buang titik",
  pointLimit: "Maksimum 20 pasangan dalam studio ini.",
  patternTitle: "Corak latihan",
  positivePattern: "Corak positif",
  curvedPattern: "Corak melengkung",
  negativePattern: "Corak negatif",
  play: "Mainkan corak",
  pause: "Jeda corak",
  reset: "Tetapkan semula",
  correlationTitle: "Korelasi dalam data latihan",
  correlationNote:
    "Korelasi merumuskan corak linear. Lihat plot juga: corak melengkung boleh mempunyai korelasi hampir sifar.",
  needMorePoints: "Tambah sekurang-kurangnya tiga pasangan untuk mengira korelasi latihan.",
  noVariation: "Korelasi tidak dapat dikira jika salah satu pemboleh ubah tidak berubah.",
  positiveResult:
    "Nilai positif: apabila X cenderung lebih besar, Y juga cenderung lebih besar dalam pasangan data ini.",
  negativeResult:
    "Nilai negatif: apabila X cenderung lebih besar, Y cenderung lebih kecil dalam pasangan data ini.",
  nearZeroResult:
    "Nilai hampir sifar: corak linear tidak jelas. Semak plot kerana corak melengkung mungkin masih wujud.",
  noClearDirection: "Arah linear yang jelas belum kelihatan.",
  patternSign: "Arah corak linear",
  sampleCount: "Bilangan pasangan",
  cautionTitle: "Ingat batas kesimpulan",
  caution:
    "Plot taburan dan korelasi merumuskan data yang dikumpulkan, bukan semua orang atau keadaan. Sampel sukarela mungkin berat sebelah, titik luar biasa boleh mengubah corak dan asosiasi tidak semestinya sebab dan akibat.",
  examplesTitle: "Contoh dan Perbincangan",
  easyLabel: "Mudah",
  mediumLabel: "Sederhana",
  hardLabel: "Sukar",
  questionLabel: "Soalan",
  discussionLabel: "Perbincangan langkah demi langkah",
  answerLabel: "Jawapan dan makna",
  examples: [
    {
      title: "Membaca arah daripada pasangan data",
      prompt:
        "Satu kumpulan mencatat jam latihan dan skor kuiz bagi lima sesi belajar. Apakah arah corak yang kelihatan daripada pasangan berikut?",
      questionMath:
        "(1,2),\\ (2,3),\\ (3,4),\\ (4,6),\\ (5,7)",
      steps: [
        "Susun pasangan mengikut nilai pemboleh ubah pertama.",
        "Perhatikan perubahan pemboleh ubah kedua apabila pemboleh ubah pertama bertambah.",
        "Nilai kedua cenderung meningkat, walaupun peningkatannya tidak semestinya sama bagi setiap pasangan.",
        "Laporkan arah asosiasi dalam data, bukan dakwaan bahawa latihan pasti menyebabkan skor meningkat.",
      ],
      math: [
        "x_1<x_2<x_3<x_4<x_5",
        "y_1<y_2<y_3<y_4<y_5",
        "x\\uparrow,\\quad y\\uparrow",
        "r>0",
      ],
      answerMath: "r>0",
      conclusion:
        "Pasangan data menunjukkan asosiasi positif: sesi dengan lebih banyak jam latihan cenderung mempunyai skor kuiz yang lebih tinggi. Set data kecil ini belum membuktikan latihan menyebabkan perubahan skor.",
    },
    {
      title: "Mengira korelasi daripada ringkasan",
      prompt:
        "Bagi dua pemboleh ubah, jumlah hasil darab sisihan dan jumlah kuasa dua sisihan diberikan di bawah. Hitung korelasi, kemudian jelaskan maksudnya untuk laporan projek.",
      questionMath:
        "S_{xy}=12,\\quad S_{xx}=20,\\quad S_{yy}=20",
      steps: [
        "Tulis rumus korelasi menggunakan tiga ringkasan yang diberi.",
        "Kira penyebut sebagai punca kuasa dua hasil darab jumlah kuasa dua sisihan.",
        "Bahagikan pembilang dengan penyebut.",
        "Gunakan tanda untuk arah dan nilai mutlak untuk menilai sejauh mana data mengikuti corak linear; semak plot juga.",
      ],
      math: [
        "r=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}",
        "\\sqrt{20\\times20}=20",
        "r=\\frac{12}{20}=0.6",
        "-1\\le r\\le1",
      ],
      answerMath: "r=0.6",
      conclusion:
        "Korelasi bernilai positif, maka corak linearnya bergerak sehala. Nilai ini merumuskan sampel, bukan ukuran sebab dan akibat atau jaminan bahawa semua kumpulan menunjukkan corak sama.",
    },
    {
      title: "Menguji dakwaan dan menambah baik reka bentuk",
      prompt:
        "Lapan rakan secara sukarela mengisi borang tentang masa belajar dan markah. Korelasi sampel ialah 0.92. Laporan mendakwa belajar lebih lama menyebabkan semua pelajar di sekolah mendapat markah lebih tinggi. Cari masalah dan cadangkan penambahbaikan.",
      questionMath:
        "n=8,\\quad r=0.92",
      steps: [
        "Korelasi positif yang besar menggambarkan corak linear dalam lapan jawapan itu sahaja.",
        "Sampel sukarela yang kecil mungkin tidak mewakili semua pelajar; peserta yang memilih untuk menyertai mungkin berbeza.",
        "Data pemerhatian tidak mengawal pengetahuan awal, kualiti tidur, sokongan pembelajaran atau faktor lain.",
        "Ubah dakwaan menjadi asosiasi dalam kalangan responden, luaskan dan jelaskan kaedah pensampelan, kemudian ukur pemboleh ubah secara konsisten.",
      ],
      math: [
        "r=0.92>0",
        "n=8",
        "r=0.92",
        "n=8",
      ],
      answerMath: "n=8,\\quad r=0.92",
      conclusion:
        "Kesimpulan asal terlalu luas dan bersifat sebab-akibat. Laporan yang lebih jujur menyatakan masa belajar dan markah berasosiasi positif dalam kalangan lapan responden, kemudian menyebut bias sukarela, saiz sampel dan faktor yang belum diukur sebagai batasan.",
    },
  ] satisfies [ExampleCopy, ExampleCopy, ExampleCopy],
  tipTitle: "Petua pantas",
  tip:
    "Catat cara data dikumpulkan sejak hari pertama. Dengan itu, kamu bukan sekadar mempunyai angka, malah boleh menjelaskan siapa yang diwakili, perkara yang belum diukur dan sejauh mana hasil boleh ditafsirkan.",
  outroTitle: "Sekarang giliran pasukan kamu menyiasat!",
  outro:
    "Pilih satu soalan, sediakan rancangan pengumpulan yang selamat, kemudian cuba masukkan pasangan data ke Studio Plot Taburan. Akhiri projek dengan satu kesimpulan yang disokong graf dan satu batasan yang kamu sedari.",
};

const ja: LessonCopy = {
  title: "ミニプロジェクト：身近なデータの関係を調べよう",
  eyebrow: "2変量統計 · 高校アニメーション教材",
  intro:
    "データ探検の時間です！日常の小さな問いを選び、倫理的にペアデータを集め、見つけたパターンを伝えましょう。因果関係を急いで断定しないことも大切です。",
  back: "2変量統計に戻る",
  summaryTitle: "要点まとめ",
  summary:
    "2変量データのプロジェクトでは、同じ観測対象について2つの変数の関係を調べます。測定できる問い、公平なデータ収集、適切な図、誠実な分析、データの範囲に合った結論が大切です。",
  formulaTitle: "基本の式",
  flowTitle: "プロジェクトの道しるべ",
  projectFlow: [
    {
      title: "問いを決める",
      detail:
        "対象ごとに測れる2つの項目を選びます。答えを誘導しない問いを書きましょう。",
    },
    {
      title: "収集方法を計画する",
      detail:
        "母集団、標本の選び方、単位、観察期間、記録ルールを先に決めます。",
    },
    {
      title: "ペアデータを集める",
      detail:
        "1行を1つの観測単位とし、同じ単位について2つの変数の値を記録します。",
    },
    {
      title: "可視化して分析する",
      detail:
        "データを確認して散布図を作り、方向、形、強さ、特徴的な点を調べます。",
    },
    {
      title: "結論をまとめて共有する",
      detail:
        "証拠を使って問いに答え、限界を示し、関連と因果関係を区別します。",
    },
  ] satisfies [ProjectStage, ProjectStage, ProjectStage, ProjectStage, ProjectStage],
  ideaTitle: "調査テーマを選ぶ",
  ideaIntro:
    "きっかけになる問いを選びましょう。安全に集められるデータや身近な環境に合わせて変更できます。",
  ideas: [
    {
      title: "練習時間と小テストの点数",
      question:
        "調べたグループでは、1週間の自主練習時間と小テストの点数に関連がありますか。",
      xLabel: "練習時間（時間）",
      yLabel: "小テストの点数",
    },
    {
      title: "画面を見る時間と睡眠時間",
      question:
        "データ共有に同意した参加者では、1日の画面視聴時間と睡眠時間にどんなパターンがありますか。",
      xLabel: "画面視聴時間（時間）",
      yLabel: "睡眠時間（時間）",
    },
    {
      title: "通学距離と所要時間",
      question:
        "調べた通学経路では、学校までの距離と所要時間に関連がありますか。",
      xLabel: "距離（km）",
      yLabel: "所要時間（分）",
    },
  ] satisfies [ProjectIdea, ProjectIdea, ProjectIdea],
  ethicsTitle: "安全なデータ収集の約束",
  ethics: [
    "他の人の回答を記録する前に許可を得て、目的を説明します。",
    "参加は自由です。質問を飛ばしたり、途中でやめたりできます。",
    "名前、住所、連絡先、パスワード、不要な個人情報は記録しません。",
    "デリケートな質問は避けます。必要なデータだけを保管し、共有は集計結果にします。",
    "結果を面白く見せるために数字を変えたり作ったりしません。",
  ],
  reportTitle: "短いレポートの構成",
  reportParts: [
    "問いと選んだ理由",
    "母集団、標本、変数、単位、収集方法",
    "簡潔な表またはラベル付き散布図",
    "数値の根拠を添えた観察パターン",
    "結論、限界、次に調べたい問い",
  ],
  visualTitle: "散布図スタジオ",
  visualInstructions:
    "例のパターンを選び、ペアの値を編集し、点を追加・削除して相関の変化を見ましょう。「再生」でパターンを切り替えられます。初期データはシミュレーションで、実際の調査結果ではありません。",
  chartAria:
    "ペアデータのインタラクティブな散布図。点の編集、追加、削除ができます。",
  xAxis: "1つ目の変数",
  yAxis: "2つ目の変数",
  tableTitle: "データのペア",
  pointName: "点",
  xValue: "Xの値",
  yValue: "Yの値",
  editPoint: "点の値を編集",
  addPoint: "ペアを追加",
  removePoint: "点を削除",
  pointLimit: "このスタジオでは最大20ペアまでです。",
  patternTitle: "練習パターン",
  positivePattern: "正のパターン",
  curvedPattern: "曲線パターン",
  negativePattern: "負のパターン",
  play: "パターン再生",
  pause: "一時停止",
  reset: "リセット",
  correlationTitle: "練習データの相関",
  correlationNote:
    "相関は線形パターンを要約します。散布図も確認しましょう。曲線パターンでも相関が0に近くなることがあります。",
  needMorePoints: "練習用の相関を計算するには、ペアを3組以上追加してください。",
  noVariation: "どちらかの変数に変化がない場合、相関は計算できません。",
  positiveResult:
    "正の値です。このデータでは、Xが大きいほどYも大きい傾向があります。",
  negativeResult:
    "負の値です。このデータでは、Xが大きいほどYは小さい傾向があります。",
  nearZeroResult:
    "0に近い値です。線形パターンは明確ではありません。曲線パターンがないか図を確認しましょう。",
  noClearDirection: "明確な線形の方向は見られません。",
  patternSign: "線形パターンの方向",
  sampleCount: "ペア数",
  cautionTitle: "結論の限界を忘れずに",
  caution:
    "散布図と相関は集めたデータを要約するもので、すべての人や状況を表すわけではありません。任意参加の標本には偏りがあり得て、外れ値はパターンを変え、関連は因果関係を自動的に意味しません。",
  examplesTitle: "例題と解説",
  easyLabel: "基本",
  mediumLabel: "標準",
  hardLabel: "発展",
  questionLabel: "問題",
  discussionLabel: "段階ごとの解説",
  answerLabel: "答えと意味",
  examples: [
    {
      title: "ペアデータから方向を読む",
      prompt:
        "あるグループが5回の学習について練習時間と小テストの点数を記録しました。次のペアにはどの方向のパターンが見られますか。",
      questionMath:
        "(1,2),\\ (2,3),\\ (3,4),\\ (4,6),\\ (5,7)",
      steps: [
        "1つ目の変数の値でペアを並べます。",
        "1つ目の変数が大きくなるとき、2つ目の変数がどう変わるか見ます。",
        "毎回同じ幅で増えるとは限りませんが、2つ目の値は増える傾向があります。",
        "データの関連の方向を報告し、練習が必ず点数を上げるとは断定しません。",
      ],
      math: [
        "x_1<x_2<x_3<x_4<x_5",
        "y_1<y_2<y_3<y_4<y_5",
        "x\\uparrow,\\quad y\\uparrow",
        "r>0",
      ],
      answerMath: "r>0",
      conclusion:
        "ペアデータには正の関連が見られます。練習時間が長い回ほど点数が高い傾向です。ただし、この小さなデータだけでは練習が点数変化の原因だとは証明できません。",
    },
    {
      title: "要約値から相関を計算する",
      prompt:
        "2つの変数について、偏差積和と偏差平方和が次のように与えられています。相関を計算し、プロジェクト報告での意味を説明しましょう。",
      questionMath:
        "S_{xy}=12,\\quad S_{xx}=20,\\quad S_{yy}=20",
      steps: [
        "与えられた3つの要約値を使って相関の式を書きます。",
        "偏差平方和の積の平方根を分母として計算します。",
        "分子を分母で割ります。",
        "符号で方向、絶対値で線形パターンのまとまりを読み、散布図も確認します。",
      ],
      math: [
        "r=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}",
        "\\sqrt{20\\times20}=20",
        "r=\\frac{12}{20}=0.6",
        "-1\\le r\\le1",
      ],
      answerMath: "r=0.6",
      conclusion:
        "相関は正なので、線形パターンは同じ方向に動きます。この値は標本の要約であり、因果関係の尺度でも、すべての集団で同じパターンになる保証でもありません。",
    },
    {
      title: "主張を検討して調査方法を改善する",
      prompt:
        "8人の友人が自発的に学習時間と成績のフォームに回答し、標本相関は0.92でした。報告は「長く勉強すると学校の全員の成績が上がる」と主張しています。問題点を見つけ、改善案を出しましょう。",
      questionMath:
        "n=8,\\quad r=0.92",
      steps: [
        "大きな正の相関は、その8人の回答に見られる線形パターンだけを表します。",
        "少人数の任意参加標本は全生徒を代表しない可能性があり、参加者には偏りがあり得ます。",
        "観察データでは、元の学力、睡眠の質、学習支援などを統制していません。",
        "回答者の間の関連として書き直し、標本の選び方を広げて説明し、変数を一貫した方法で測ります。",
      ],
      math: [
        "r=0.92>0",
        "n=8",
        "r=0.92",
        "n=8",
      ],
      answerMath: "n=8,\\quad r=0.92",
      conclusion:
        "元の結論は対象範囲が広すぎ、因果も断定しています。より誠実な報告では、参加した8人の間で学習時間と成績に正の関連があったと述べ、任意参加の偏り、標本数、未測定要因を限界として示します。",
    },
  ] satisfies [ExampleCopy, ExampleCopy, ExampleCopy],
  tipTitle: "コツ",
  tip:
    "データ収集の方法を初日から記録しておきましょう。数字だけでなく、誰を代表しているか、何を測れていないか、結果をどこまで解釈できるかも説明できます。",
  outroTitle: "次はチームで調査しよう！",
  outro:
    "問いを選び、安全な収集方法を計画し、散布図スタジオにペアデータを入力してみましょう。グラフで支えられる結論を1つ、気づいた限界を1つ添えてプロジェクトをまとめます。",
};

const zhCN: LessonCopy = {
  title: "迷你项目：调查身边数据之间的关系",
  eyebrow: "双变量统计 · 高中动画教材",
  intro:
    "现在开始探索数据！从日常生活中选一个简单问题，以合乎伦理的方式收集成对数据，再讲述发现的模式——不要急着断言因果关系。",
  back: "返回双变量统计",
  summaryTitle: "核心要点",
  summary:
    "双变量数据项目研究同一观察对象的两个变量之间的关系。好的项目应有可测量的问题、公平的数据收集、合适的图示、诚实的分析，以及不超出数据范围的结论。",
  formulaTitle: "核心公式",
  flowTitle: "项目路线图",
  projectFlow: [
    {
      title: "确定问题",
      detail:
        "为每个对象或参与者选择两个可测量的项目，并写出不诱导答案的问题。",
    },
    {
      title: "规划收集方式",
      detail:
        "开始前确定总体、抽样方法、单位、观察时间和记录规则。",
    },
    {
      title: "收集成对数据",
      detail:
        "每行代表一个观察对象，并记录同一对象的两个变量值。",
    },
    {
      title: "展示并分析",
      detail:
        "检查数据、绘制散点图，再观察方向、形状、模式强度和异常点。",
    },
    {
      title: "总结并分享",
      detail:
        "用证据回答问题，说明局限，并区分关联与因果关系。",
    },
  ] satisfies [ProjectStage, ProjectStage, ProjectStage, ProjectStage, ProjectStage],
  ideaTitle: "选择调查主题",
  ideaIntro:
    "选择一个问题作为起点。你可以根据所在环境和能够安全收集的数据调整问题。",
  ideas: [
    {
      title: "练习时间与测验成绩",
      question:
        "在所研究的群体中，每周自主练习时长与测验成绩有关联吗？",
      xLabel: "练习时间（小时）",
      yLabel: "测验成绩（分）",
    },
    {
      title: "屏幕时间与睡眠时长",
      question:
        "在愿意分享数据的参与者中，每日屏幕时间和睡眠时长呈现什么模式？",
      xLabel: "屏幕时间（小时）",
      yLabel: "睡眠时长（小时）",
    },
    {
      title: "路程距离与通勤时间",
      question:
        "在所研究的路线中，到学校的路程距离与通勤时间有关联吗？",
      xLabel: "距离（千米）",
      yLabel: "通勤时间（分钟）",
    },
  ] satisfies [ProjectIdea, ProjectIdea, ProjectIdea],
  ethicsTitle: "安全收集数据约定",
  ethics: [
    "记录他人的回答前先征求同意，并说明收集目的。",
    "参与必须自愿；任何人都可以跳过问题或停止参与。",
    "不要记录姓名、地址、联系方式、密码或不必要的个人信息。",
    "避免敏感问题。只保留所需数据，并以汇总形式分享。",
    "不要为了让结果更有趣而修改或编造数字。",
  ],
  reportTitle: "简短报告提纲",
  reportParts: [
    "研究问题及选择原因",
    "总体、样本、变量、单位和收集方法",
    "简明表格或标注清晰的散点图",
    "观察到的模式及其数字证据",
    "结论、局限和后续问题",
  ],
  visualTitle: "散点图工作室",
  visualInstructions:
    "选择示例模式，编辑成对数值，添加或删除点，并观察相关系数变化。点击“播放”轮换模式。内置数据只是模拟，并非真实调查结果。",
  chartAria:
    "成对数据的交互式散点图，可以编辑、添加和删除数据点。",
  xAxis: "第一个变量",
  yAxis: "第二个变量",
  tableTitle: "数据对",
  pointName: "点",
  xValue: "X值",
  yValue: "Y值",
  editPoint: "修改点的数值",
  addPoint: "添加数据对",
  removePoint: "删除数据点",
  pointLimit: "此工作室最多支持20组数据对。",
  patternTitle: "练习模式",
  positivePattern: "正向模式",
  curvedPattern: "曲线模式",
  negativePattern: "负向模式",
  play: "播放模式",
  pause: "暂停模式",
  reset: "重置",
  correlationTitle: "练习数据的相关系数",
  correlationNote:
    "相关系数概括线性模式。也要查看散点图：曲线模式的相关系数也可能接近0。",
  needMorePoints: "至少添加三组数据对，才能计算练习相关系数。",
  noVariation: "如果某个变量没有变化，就无法计算相关系数。",
  positiveResult:
    "相关系数为正：在这些数据对中，X较大时Y通常也较大。",
  negativeResult:
    "相关系数为负：在这些数据对中，X较大时Y通常较小。",
  nearZeroResult:
    "相关系数接近0：线性模式不明显。请检查图形，因为仍可能存在曲线模式。",
  noClearDirection: "没有明显的线性方向。",
  patternSign: "线性模式方向",
  sampleCount: "数据对数量",
  cautionTitle: "记住结论的边界",
  caution:
    "散点图和相关系数概括的是收集到的数据，并不代表所有人或所有情况。自愿样本可能有偏差，异常值会改变模式，关联也不自动意味着因果关系。",
  examplesTitle: "例题与解析",
  easyLabel: "简单",
  mediumLabel: "中等",
  hardLabel: "困难",
  questionLabel: "题目",
  discussionLabel: "分步解析",
  answerLabel: "答案与含义",
  examples: [
    {
      title: "从成对数据读取方向",
      prompt:
        "一组学生记录了五次学习的练习时间和测验成绩。下面这些数据对呈现什么方向？",
      questionMath:
        "(1,2),\\ (2,3),\\ (3,4),\\ (4,6),\\ (5,7)",
      steps: [
        "按照第一个变量的数值排列数据对。",
        "观察第一个变量增大时第二个变量如何变化。",
        "第二个变量总体上趋于增加，但每次增加的幅度不一定相同。",
        "报告数据中的关联方向，不要断言练习一定导致成绩提高。",
      ],
      math: [
        "x_1<x_2<x_3<x_4<x_5",
        "y_1<y_2<y_3<y_4<y_5",
        "x\\uparrow,\\quad y\\uparrow",
        "r>0",
      ],
      answerMath: "r>0",
      conclusion:
        "这些数据对表现出正关联：练习时间较长的学习时段通常对应较高的测验成绩。这个小数据集不能证明练习导致了成绩变化。",
    },
    {
      title: "根据汇总值计算相关系数",
      prompt:
        "已知两个变量的离差乘积和以及离差平方和如下。计算相关系数，并说明它在项目报告中的含义。",
      questionMath:
        "S_{xy}=12,\\quad S_{xx}=20,\\quad S_{yy}=20",
      steps: [
        "用给出的三个汇总值写出相关系数公式。",
        "计算分母，即两个离差平方和乘积的平方根。",
        "用分子除以分母。",
        "用符号判断方向，用绝对值观察线性模式的紧密程度；同时检查散点图。",
      ],
      math: [
        "r=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}",
        "\\sqrt{20\\times20}=20",
        "r=\\frac{12}{20}=0.6",
        "-1\\le r\\le1",
      ],
      answerMath: "r=0.6",
      conclusion:
        "相关系数为正，说明线性模式方向一致。这个数值概括样本数据，不是因果关系的度量，也不保证所有群体都有相同模式。",
    },
    {
      title: "检查说法并改进研究设计",
      prompt:
        "8位朋友自愿填写学习时间和成绩的表单，样本相关系数为0.92。报告声称，学习时间更长会导致学校所有学生成绩提高。请找出问题并提出改进建议。",
      questionMath:
        "n=8,\\quad r=0.92",
      steps: [
        "较大的正相关只描述这8份回答中的线性模式。",
        "人数较少的自愿样本可能无法代表全体学生；主动参加的人可能与其他人不同。",
        "观察数据没有控制先前知识、睡眠质量、学习支持等因素。",
        "把结论改成受访者中的关联，扩大并说明抽样方法，并使用一致的规则测量变量。",
      ],
      math: [
        "r=0.92>0",
        "n=8",
        "r=0.92",
        "n=8",
      ],
      answerMath: "n=8,\\quad r=0.92",
      conclusion:
        "原结论的范围过广，还把关联说成因果。更严谨的报告应说，8位自愿参与者中学习时间与成绩呈正关联，并说明自愿偏差、样本量和未测量因素等局限。",
    },
  ] satisfies [ExampleCopy, ExampleCopy, ExampleCopy],
  tipTitle: "小窍门",
  tip:
    "从第一天起就记录数据收集方法。这样你不仅有数字，还能说明数据代表谁、哪些因素未测量，以及结果可以解释到什么程度。",
  outroTitle: "轮到你们小组调查啦！",
  outro:
    "选一个问题，制定安全的数据收集计划，再试着把成对数据填入散点图工作室。最后写出一个有图表支持的结论，并说明一个你注意到的局限。",
};

const ru: LessonCopy = {
  title: "Мини-проект: изучаем связи в данных вокруг нас",
  eyebrow: "ДВУМЕРНАЯ СТАТИСТИКА · АНИМИРОВАННЫЙ УЧЕБНИК ДЛЯ СТАРШЕЙ ШКОЛЫ",
  intro:
    "Пора исследовать данные! Выберите простой вопрос из повседневной жизни, этично соберите пары наблюдений и расскажите о найденной закономерности, не торопясь делать вывод о причинности.",
  back: "Назад к двумерной статистике",
  summaryTitle: "Главное",
  summary:
    "Проект с двумерными данными изучает связь двух переменных для одних и тех же объектов наблюдения. Хороший проект включает измеримый вопрос, справедливый сбор данных, подходящую визуализацию, честный анализ и выводы, ограниченные собранными данными.",
  formulaTitle: "Основная формула",
  flowTitle: "Маршрут проекта",
  projectFlow: [
    {
      title: "Сформулируйте вопрос",
      detail:
        "Выберите два измеряемых признака для каждого объекта или участника. Сформулируйте вопрос, не подталкивающий к ответу.",
    },
    {
      title: "Спланируйте сбор",
      detail:
        "До начала определите генеральную совокупность, способ отбора, единицы измерения, период наблюдения и правила записи.",
    },
    {
      title: "Соберите пары",
      detail:
        "Одна строка соответствует одному объекту наблюдения. Запишите оба значения переменных для одного и того же объекта.",
    },
    {
      title: "Покажите и проанализируйте",
      detail:
        "Проверьте данные, постройте диаграмму рассеяния и изучите направление, форму, выраженность и необычные точки.",
    },
    {
      title: "Сделайте вывод и поделитесь",
      detail:
        "Ответьте на вопрос с опорой на доказательства, укажите ограничения и отличайте связь от причинности.",
    },
  ] satisfies [ProjectStage, ProjectStage, ProjectStage, ProjectStage, ProjectStage],
  ideaTitle: "Выберите тему исследования",
  ideaIntro:
    "Выберите отправную идею. Вопрос можно изменить с учётом вашей среды и данных, которые безопасно собрать.",
  ideas: [
    {
      title: "Время занятий и результат теста",
      question:
        "Связано ли время самостоятельных занятий за неделю с результатами теста в изучаемой группе?",
      xLabel: "Время занятий (часы)",
      yLabel: "Результат теста (баллы)",
    },
    {
      title: "Время у экрана и продолжительность сна",
      question:
        "Как связаны ежедневное время у экрана и продолжительность сна у участников, согласившихся поделиться данными?",
      xLabel: "Время у экрана (часы)",
      yLabel: "Продолжительность сна (часы)",
    },
    {
      title: "Расстояние и время в пути",
      question:
        "Связано ли расстояние до школы со временем в пути по изучаемому маршруту?",
      xLabel: "Расстояние (км)",
      yLabel: "Время в пути (минуты)",
    },
  ] satisfies [ProjectIdea, ProjectIdea, ProjectIdea],
  ethicsTitle: "Правила безопасного сбора данных",
  ethics: [
    "Получите разрешение и объясните цель, прежде чем записывать ответы другого человека.",
    "Участие добровольное: любой может пропустить вопрос или остановиться.",
    "Не записывайте имена, адреса, контакты, пароли и ненужные личные сведения.",
    "Избегайте деликатных вопросов. Храните только необходимые данные и делитесь сводными результатами.",
    "Не меняйте и не выдумывайте числа ради более интересного результата.",
  ],
  reportTitle: "План краткого отчёта",
  reportParts: [
    "Вопрос и причина его выбора",
    "Совокупность, выборка, переменные, единицы и способ сбора",
    "Краткая таблица или подписанная диаграмма рассеяния",
    "Наблюдаемая закономерность с числовыми подтверждениями",
    "Вывод, ограничения и вопрос для продолжения",
  ],
  visualTitle: "Студия диаграмм рассеяния",
  visualInstructions:
    "Выберите пример, измените значения в парах, добавьте или удалите точку и наблюдайте за изменением корреляции. Нажмите «Пуск», чтобы переключать схемы. Встроенные данные — симуляция, а не результаты настоящего опроса.",
  chartAria:
    "Интерактивная диаграмма рассеяния пар данных. Точки можно менять, добавлять и удалять.",
  xAxis: "Первая переменная",
  yAxis: "Вторая переменная",
  tableTitle: "Пары данных",
  pointName: "Точка",
  xValue: "Значение X",
  yValue: "Значение Y",
  editPoint: "Изменить значение точки",
  addPoint: "Добавить пару",
  removePoint: "Удалить точку",
  pointLimit: "В этой студии можно использовать не более 20 пар.",
  patternTitle: "Учебные схемы",
  positivePattern: "Положительная связь",
  curvedPattern: "Кривая закономерность",
  negativePattern: "Отрицательная связь",
  play: "Запустить схемы",
  pause: "Приостановить",
  reset: "Сбросить",
  correlationTitle: "Корреляция в учебных данных",
  correlationNote:
    "Корреляция суммирует линейную закономерность. Посмотрите и на диаграмму: у кривой закономерности корреляция может быть близка к нулю.",
  needMorePoints: "Добавьте не менее трёх пар, чтобы вычислить учебную корреляцию.",
  noVariation: "Корреляцию нельзя вычислить, если одна из переменных не меняется.",
  positiveResult:
    "Положительное значение: в этих парах большим значениям X обычно соответствуют большие значения Y.",
  negativeResult:
    "Отрицательное значение: в этих парах большим значениям X обычно соответствуют меньшие значения Y.",
  nearZeroResult:
    "Значение близко к нулю: линейная закономерность неочевидна. Проверьте диаграмму — может присутствовать кривая зависимость.",
  noClearDirection: "Ясное линейное направление не просматривается.",
  patternSign: "Направление линейной закономерности",
  sampleCount: "Число пар",
  cautionTitle: "Помните об ограничениях вывода",
  caution:
    "Диаграмма рассеяния и корреляция суммируют собранные данные, а не описывают всех людей и ситуации. Добровольная выборка может быть смещена, выбросы меняют картину, а связь не означает причинность.",
  examplesTitle: "Примеры с решениями",
  easyLabel: "Лёгкий",
  mediumLabel: "Средний",
  hardLabel: "Сложный",
  questionLabel: "Задание",
  discussionLabel: "Решение по шагам",
  answerLabel: "Ответ и смысл",
  examples: [
    {
      title: "Определение направления по парам данных",
      prompt:
        "Группа записала время занятий и результаты теста для пяти учебных сессий. Какое направление видно в следующих парах?",
      questionMath:
        "(1,2),\\ (2,3),\\ (3,4),\\ (4,6),\\ (5,7)",
      steps: [
        "Расположите пары по значению первой переменной.",
        "Посмотрите, как меняется вторая переменная при увеличении первой.",
        "Вторые значения обычно растут, хотя не обязательно на одинаковую величину.",
        "Сообщите о направлении связи в данных, но не утверждайте, что занятия обязательно повышают результат.",
      ],
      math: [
        "x_1<x_2<x_3<x_4<x_5",
        "y_1<y_2<y_3<y_4<y_5",
        "x\\uparrow,\\quad y\\uparrow",
        "r>0",
      ],
      answerMath: "r>0",
      conclusion:
        "Пары данных показывают положительную связь: при большем времени занятий результаты теста обычно выше. Этот небольшой набор не доказывает, что занятия вызвали изменение результата.",
    },
    {
      title: "Вычисление корреляции по сводным значениям",
      prompt:
        "Для двух переменных известны сумма произведений отклонений и суммы квадратов отклонений. Вычислите корреляцию и объясните её смысл для отчёта.",
      questionMath:
        "S_{xy}=12,\\quad S_{xx}=20,\\quad S_{yy}=20",
      steps: [
        "Запишите формулу корреляции через три заданные сводные величины.",
        "Вычислите знаменатель — корень из произведения сумм квадратов отклонений.",
        "Разделите числитель на знаменатель.",
        "По знаку определите направление, по модулю оцените линейную закономерность; проверьте и диаграмму.",
      ],
      math: [
        "r=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}",
        "\\sqrt{20\\times20}=20",
        "r=\\frac{12}{20}=0.6",
        "-1\\le r\\le1",
      ],
      answerMath: "r=0.6",
      conclusion:
        "Корреляция положительная, поэтому линейная закономерность направлена в одну сторону. Значение суммирует выборку, но не измеряет причинность и не гарантирует такую же картину для всех групп.",
    },
    {
      title: "Проверка утверждения и улучшение дизайна",
      prompt:
        "Восемь друзей добровольно заполнили форму о времени занятий и оценках; выборочная корреляция равна 0.92. В отчёте утверждается, что более долгие занятия повышают оценки всех учащихся школы. Найдите проблемы и предложите улучшения.",
      questionMath:
        "n=8,\\quad r=0.92",
      steps: [
        "Большая положительная корреляция описывает линейную закономерность только в этих восьми ответах.",
        "Небольшая добровольная выборка может не представлять всех учащихся; участники могут отличаться от остальных.",
        "Наблюдательные данные не учитывают начальные знания, качество сна, учебную поддержку и другие факторы.",
        "Замените причинное утверждение описанием связи среди ответивших, расширьте и опишите отбор выборки, измеряйте переменные единообразно.",
      ],
      math: [
        "r=0.92>0",
        "n=8",
        "r=0.92",
        "n=8",
      ],
      answerMath: "n=8,\\quad r=0.92",
      conclusion:
        "Исходный вывод слишком широк и причинный. Более честный отчёт укажет на положительную связь времени занятий и оценок у восьми добровольцев, а также на добровольный отбор, малый размер выборки и неизмеренные факторы как ограничения.",
    },
  ] satisfies [ExampleCopy, ExampleCopy, ExampleCopy],
  tipTitle: "Полезный совет",
  tip:
    "С первого дня записывайте, как собирались данные. Тогда вы сможете объяснить не только числа, но и кого они представляют, что осталось неизмеренным и насколько широко можно толковать результаты.",
  outroTitle: "Теперь исследует ваша команда!",
  outro:
    "Выберите вопрос, составьте безопасный план сбора данных и попробуйте внести пары в студию диаграмм рассеяния. Завершите проект выводом, подтверждённым графиком, и одним замеченным ограничением.",
};

const translations = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, LessonCopy>;

const numberLocales: Record<Language, string> = {
  id: "id-ID",
  en: "en-US",
  "ms-MY": "ms-MY",
  ja: "ja-JP",
  "zh-CN": "zh-CN",
  ru: "ru-RU",
};

const localizeFormula = (formula: string, language: Language) =>
  language === "id" || language === "ru"
    ? formula.replace(/(\d)\.(\d)/g, "$1{,}")
    : formula;

const formatNumber = (value: number, language: Language) =>
  new Intl.NumberFormat(numberLocales[language], {
    maximumFractionDigits: 2,
  }).format(value);

type Point = { x: number; y: number };
type Pattern = "positive" | "curved" | "negative";

const PATTERN_ORDER: Pattern[] = ["positive", "curved", "negative"];
const PATTERN_POINTS: Record<Pattern, Point[]> = {
  positive: [
    { x: 1, y: 2 },
    { x: 2, y: 3 },
    { x: 3, y: 4 },
    { x: 4, y: 6 },
    { x: 5, y: 7 },
  ],
  curved: [
    { x: 1, y: 9 },
    { x: 2, y: 4 },
    { x: 3, y: 1 },
    { x: 4, y: 4 },
    { x: 5, y: 9 },
  ],
  negative: [
    { x: 1, y: 9 },
    { x: 2, y: 7 },
    { x: 3, y: 5 },
    { x: 4, y: 3 },
    { x: 5, y: 1 },
  ],
};

const copyPoints = (points: Point[]) => points.map((point) => ({ ...point }));

const calculateCorrelation = (points: Point[]) => {
  if (points.length < 3) return null;
  const meanX = points.reduce((sum, point) => sum + point.x, 0) / points.length;
  const meanY = points.reduce((sum, point) => sum + point.y, 0) / points.length;
  const sumXX = points.reduce((sum, point) => sum + (point.x - meanX) ** 2, 0);
  const sumYY = points.reduce((sum, point) => sum + (point.y - meanY) ** 2, 0);
  const sumXY = points.reduce(
    (sum, point) => sum + (point.x - meanX) * (point.y - meanY),
    0,
  );
  const denominator = Math.sqrt(sumXX * sumYY);
  return denominator === 0 ? null : sumXY / denominator;
};

const ScatterPlotStudio = ({
  copy,
  language,
  idea,
}: {
  copy: LessonCopy;
  language: Language;
  idea: ProjectIdea;
}) => {
  const [points, setPoints] = useState<Point[]>(() => copyPoints(PATTERN_POINTS.positive));
  const [activePattern, setActivePattern] = useState<Pattern | "custom">("positive");
  const [patternIndex, setPatternIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = window.setInterval(() => {
      setPatternIndex((current) => (current + 1) % PATTERN_ORDER.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying) return;
    const pattern = PATTERN_ORDER[patternIndex];
    setPoints(copyPoints(PATTERN_POINTS[pattern]));
    setActivePattern(pattern);
  }, [isPlaying, patternIndex]);

  const correlation = calculateCorrelation(points);
  const result =
    points.length < 3
      ? copy.needMorePoints
      : correlation === null
        ? copy.noVariation
        : Math.abs(correlation) < 0.005
          ? copy.nearZeroResult
          : correlation > 0
            ? copy.positiveResult
            : copy.negativeResult;

  const updatePoint = (index: number, key: keyof Point, value: number) => {
    setPoints((current) =>
      current.map((point, pointIndex) =>
        pointIndex === index ? { ...point, [key]: value } : point,
      ),
    );
    setActivePattern("custom");
    setIsPlaying(false);
  };

  const applyPattern = (pattern: Pattern) => {
    setPoints(copyPoints(PATTERN_POINTS[pattern]));
    setActivePattern(pattern);
    setPatternIndex(PATTERN_ORDER.indexOf(pattern));
    setIsPlaying(false);
  };

  const addPoint = () => {
    if (points.length >= 20) return;
    const last = points[points.length - 1] ?? { x: 0, y: 0 };
    setPoints([...points, { x: last.x + 1, y: last.y }]);
    setActivePattern("custom");
    setIsPlaying(false);
  };

  const removePoint = (index: number) => {
    if (points.length <= 2) return;
    setPoints(points.filter((_, pointIndex) => pointIndex !== index));
    setActivePattern("custom");
    setIsPlaying(false);
  };

  const reset = () => {
    setPoints(copyPoints(PATTERN_POINTS.positive));
    setActivePattern("positive");
    setPatternIndex(0);
    setIsPlaying(false);
  };

  const xValues = points.map((point) => point.x);
  const yValues = points.map((point) => point.y);
  const xMin = Math.min(...xValues);
  const xMax = Math.max(...xValues);
  const yMin = Math.min(...yValues);
  const yMax = Math.max(...yValues);
  const xPadding = (xMax - xMin) * 0.15 || Math.max(Math.abs(xMin) * 0.1, 1);
  const yPadding = (yMax - yMin) * 0.15 || Math.max(Math.abs(yMin) * 0.1, 1);
  const xDomainMin = xMin - xPadding;
  const xDomainMax = xMax + xPadding;
  const yDomainMin = yMin - yPadding;
  const yDomainMax = yMax + yPadding;
  const plot = { left: 62, right: 475, top: 36, bottom: 238 };
  const toSvgX = (value: number) =>
    plot.left + ((value - xDomainMin) / (xDomainMax - xDomainMin)) * (plot.right - plot.left);
  const toSvgY = (value: number) =>
    plot.bottom - ((value - yDomainMin) / (yDomainMax - yDomainMin)) * (plot.bottom - plot.top);
  const correlationText =
    correlation === null ? "—" : formatNumber(correlation, language);
  const directionLabel =
    correlation === null
      ? points.length < 3
        ? copy.needMorePoints
        : copy.noVariation
      : Math.abs(correlation) < 0.005
        ? copy.noClearDirection
      : correlation > 0
        ? copy.positivePattern
        : correlation < 0
          ? copy.negativePattern
          : copy.curvedPattern;
  const labels = {
    positive: copy.positivePattern,
    curved: copy.curvedPattern,
    negative: copy.negativePattern,
  };

  return (
    <section className="overflow-hidden rounded-3xl border border-cyan-300/20 bg-gradient-to-br from-slate-900 via-indigo-950/80 to-slate-900 shadow-xl">
      <div className="border-b border-white/10 p-5 sm:p-6">
        <div className="mb-2 flex items-center gap-2 text-cyan-100">
          <Sparkles className="h-5 w-5" aria-hidden="true" />
          <h2 className="font-display text-xl font-black sm:text-2xl">{copy.visualTitle}</h2>
        </div>
        <p className="max-w-3xl text-sm leading-6 text-slate-300">{copy.visualInstructions}</p>
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-cyan-100">
            {copy.xAxis}: {idea.xLabel}
          </span>
          <span className="rounded-full bg-violet-400/10 px-3 py-1 text-violet-100">
            {copy.yAxis}: {idea.yLabel}
          </span>
        </div>
      </div>

      <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#07101f] p-2 sm:p-4">
          <svg
            viewBox="0 0 500 300"
            role="img"
            aria-label={copy.chartAria}
            className="mx-auto w-full min-w-[380px] max-w-2xl"
          >
            <rect x="1" y="1" width="498" height="298" rx="18" fill="#0b1730" />
            {[0, 0.5, 1].map((fraction) => {
              const x = plot.left + fraction * (plot.right - plot.left);
              const y = plot.bottom - fraction * (plot.bottom - plot.top);
              const xValue = xDomainMin + fraction * (xDomainMax - xDomainMin);
              const yValue = yDomainMin + fraction * (yDomainMax - yDomainMin);
              return (
                <g key={fraction}>
                  <path d={`M${x} ${plot.top} L${x} ${plot.bottom}`} stroke="#26364f" strokeDasharray="4 6" />
                  <path d={`M${plot.left} ${y} L${plot.right} ${y}`} stroke="#26364f" strokeDasharray="4 6" />
                  <text x={x} y="262" textAnchor="middle" fill="#94a3b8" fontSize="11">
                    {formatNumber(xValue, language)}
                  </text>
                  <text x="52" y={y + 4} textAnchor="end" fill="#94a3b8" fontSize="11">
                    {formatNumber(yValue, language)}
                  </text>
                </g>
              );
            })}
            <path d={`M${plot.left} ${plot.top} L${plot.left} ${plot.bottom} L${plot.right} ${plot.bottom}`} fill="none" stroke="#64748b" strokeWidth="2" />
            <text x="268" y="289" textAnchor="middle" fill="#cffafe" fontSize="12" fontWeight="700">
              {idea.xLabel}
            </text>
            <text
              x="16"
              y="140"
              textAnchor="middle"
              fill="#ddd6fe"
              fontSize="12"
              fontWeight="700"
              transform="rotate(-90 16 140)"
            >
              {idea.yLabel}
            </text>
            {points.map((point, index) => (
              <g key={index} className={isPlaying ? "animate-pulse" : ""}>
                <circle
                  cx={toSvgX(point.x)}
                  cy={toSvgY(point.y)}
                  r="11"
                  fill={index % 2 === 0 ? "#22d3ee" : "#facc15"}
                  stroke="#082f49"
                  strokeWidth="2"
                />
                <circle cx={toSvgX(point.x) - 3} cy={toSvgY(point.y) - 2} r="1.4" fill="#0f172a" />
                <circle cx={toSvgX(point.x) + 3} cy={toSvgY(point.y) - 2} r="1.4" fill="#0f172a" />
                <path
                  d={`M${toSvgX(point.x) - 3} ${toSvgY(point.y) + 3} Q${toSvgX(point.x)} ${toSvgY(point.y) + 6} ${toSvgX(point.x) + 3} ${toSvgY(point.y) + 3}`}
                  fill="none"
                  stroke="#0f172a"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </g>
            ))}
          </svg>
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-fuchsia-300/20 bg-fuchsia-400/10 p-4">
            <h3 className="mb-2 font-bold text-fuchsia-100">{copy.correlationTitle}</h3>
            <div className="mb-2 flex items-baseline gap-2">
              <span className="font-display text-3xl font-black text-white">
                {correlation === null
                  ? correlationText
                  : <InlineMath math={`r=${correlationText}`} />}
              </span>
            </div>
            <p className="text-sm leading-6 text-slate-200">{copy.correlationNote}</p>
            <p className="mt-2 text-sm leading-6 text-fuchsia-50" aria-live="polite">{result}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-200">
              <span className="rounded-full bg-slate-950/40 px-3 py-1">
                {copy.sampleCount}: {points.length}
              </span>
              <span className="rounded-full bg-slate-950/40 px-3 py-1">
                {copy.patternSign}: {directionLabel}
              </span>
            </div>
          </div>
          <div className="rounded-2xl border border-indigo-300/20 bg-indigo-400/10 p-4">
            <p className="mb-2 text-xs font-black uppercase tracking-wider text-indigo-100">
              {copy.patternTitle}
            </p>
            <div className="grid gap-2">
              {PATTERN_ORDER.map((pattern) => (
                <button
                  key={pattern}
                  type="button"
                  aria-pressed={activePattern === pattern}
                  onClick={() => applyPattern(pattern)}
                  className={`rounded-xl border px-3 py-2 text-left text-sm font-bold transition ${
                    activePattern === pattern
                      ? "border-indigo-200/50 bg-indigo-300/20 text-white"
                      : "border-white/10 bg-slate-950/30 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  {labels[pattern]}
                </button>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                aria-label={isPlaying ? copy.pause : copy.play}
                aria-pressed={isPlaying}
                onClick={() => setIsPlaying((playing) => !playing)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-500/20 px-2 py-2.5 text-xs font-bold text-cyan-100 ring-1 ring-cyan-300/25 transition hover:bg-cyan-500/30 sm:text-sm"
              >
                {isPlaying ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
                {isPlaying ? copy.pause : copy.play}
              </button>
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 px-2 py-2.5 text-xs font-semibold text-slate-300 transition hover:bg-white/10 sm:text-sm"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                {copy.reset}
              </button>
            </div>
          </div>
        </aside>
      </div>

      <div className="border-t border-white/10 p-4 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-black text-white">{copy.tableTitle}</h3>
          <button
            type="button"
            onClick={addPoint}
            disabled={points.length >= 20}
            className="inline-flex items-center gap-2 rounded-xl border border-emerald-300/25 bg-emerald-400/10 px-3 py-2 text-sm font-bold text-emerald-100 transition hover:bg-emerald-400/20 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            {copy.addPoint}
          </button>
        </div>
        <p className="mb-3 text-xs text-slate-400">{copy.pointLimit}</p>
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full min-w-[520px] border-collapse text-sm">
            <thead className="bg-white/5 text-cyan-100">
              <tr>
                <th scope="col" className="p-3 text-left">{copy.pointName}</th>
                <th scope="col" className="p-3">{idea.xLabel}</th>
                <th scope="col" className="p-3">{idea.yLabel}</th>
                <th scope="col" className="p-3"><span className="sr-only">{copy.removePoint}</span></th>
              </tr>
            </thead>
            <tbody>
              {points.map((point, index) => (
                <tr key={index} className="border-t border-white/10 text-slate-200">
                  <th scope="row" className="p-3 text-left font-bold">{copy.pointName} {index + 1}</th>
                  {(["x", "y"] as const).map((key) => (
                    <td key={key} className="p-2 text-center">
                      <input
                        type="number"
                        step="any"
                        value={point[key]}
                        aria-label={`${copy.editPoint} ${index + 1}, ${key === "x" ? idea.xLabel : idea.yLabel}`}
                        onChange={(event) => {
                          const value = Number(event.currentTarget.value);
                          updatePoint(index, key, Number.isFinite(value) ? value : 0);
                        }}
                        className="w-32 rounded-lg border border-cyan-300/20 bg-slate-900 px-2 py-2 text-center font-bold text-white outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20"
                      />
                    </td>
                  ))}
                  <td className="p-2 text-center">
                    <button
                      type="button"
                      aria-label={`${copy.removePoint} ${index + 1}`}
                      onClick={() => removePoint(index)}
                      disabled={points.length <= 2}
                      className="rounded-lg border border-rose-300/20 p-2 text-rose-200 transition hover:bg-rose-400/10 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

const ExampleCard = ({
  copy,
  index,
  level,
  language,
}: {
  copy: LessonCopy;
  index: number;
  level: string;
  language: Language;
}) => {
  const example = copy.examples[index];
  return (
    <article className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/75 shadow-lg">
      <div className="border-b border-white/10 bg-gradient-to-r from-indigo-500/10 to-cyan-500/10 p-4 sm:p-5">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className={`rounded-full border px-3 py-1 text-xs font-black ${
            index === 0
              ? "border-emerald-300/25 bg-emerald-300/10 text-emerald-100"
              : index === 1
                ? "border-amber-300/25 bg-amber-300/10 text-amber-100"
                : "border-rose-300/25 bg-rose-300/10 text-rose-100"
          }`}>
            {level}
          </span>
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
            {copy.examplesTitle} {index + 1}
          </span>
        </div>
        <h3 className="text-lg font-black text-white sm:text-xl">{example.title}</h3>
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <div className="rounded-2xl border border-blue-300/15 bg-blue-400/5 p-4">
          <p className="mb-2 text-xs font-black uppercase tracking-wider text-blue-200">
            {copy.questionLabel}
          </p>
          <p className="text-sm leading-6 text-slate-200">{example.prompt}</p>
          <div className="mt-3 overflow-x-auto rounded-xl border border-blue-300/15 bg-blue-400/5 px-2 py-1 text-center text-blue-50">
            <BlockMath math={localizeFormula(example.questionMath, language)} />
          </div>
        </div>
        <div>
          <p className="mb-3 text-xs font-black uppercase tracking-wider text-cyan-200">
            {copy.discussionLabel}
          </p>
          <ol className="space-y-3">
            {example.steps.map((step, stepIndex) => (
              <li key={`${example.title}-${stepIndex}`} className="flex gap-3 text-sm leading-6 text-slate-300">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-cyan-300/15 text-xs font-black text-cyan-100">
                  {stepIndex + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p>{step}</p>
                  <div className="mt-2 overflow-x-auto rounded-xl border border-cyan-300/15 bg-cyan-300/5 px-2 py-1 text-center text-slate-100">
                    <BlockMath math={localizeFormula(example.math[stepIndex], language)} />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-2xl border border-emerald-300/20 bg-emerald-400/10 p-4">
          <p className="mb-1 text-xs font-black uppercase tracking-wider text-emerald-200">
            {copy.answerLabel}
          </p>
          <div className="mb-2 overflow-x-auto text-emerald-50">
            <BlockMath math={localizeFormula(example.answerMath, language)} />
          </div>
          <p className="text-sm leading-6 text-emerald-50">{example.conclusion}</p>
        </div>
      </div>
    </article>
  );
};

const SmaBivariatProyekMiniPage = () => {
  const { language } = useLanguage();
  const copy = pickLang(translations, language);
  const [selectedIdea, setSelectedIdea] = useState(0);
  const [activeStage, setActiveStage] = useState(0);
  const idea = copy.ideas[selectedIdea];
  const levels = [copy.easyLabel, copy.mediumLabel, copy.hardLabel];

  return (
    <div className="animation-submaterial-route sma-statistika-route relative min-h-[100dvh] overflow-hidden bg-[#080f1e] text-slate-100">
      <Starfield />
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/statistika-data-bivariat" />
      <main className="relative z-10 mx-auto w-full max-w-5xl space-y-6 px-4 pb-14 pt-20 sm:px-6">
        <header className="relative overflow-hidden rounded-3xl border border-indigo-300/20 bg-gradient-to-br from-indigo-950/90 via-slate-900/90 to-cyan-950/80 p-5 shadow-2xl shadow-indigo-950/30 sm:p-8">
          <div className="absolute -right-8 -top-10 opacity-20" aria-hidden="true">
            <svg viewBox="0 0 180 140" className="w-44">
              <path d="M15 120 L15 18 M15 120 L165 120" stroke="#67e8f9" strokeWidth="3" />
              <path d="M27 104 C53 82 73 97 91 68 S127 39 155 28" fill="none" stroke="#a78bfa" strokeWidth="4" strokeLinecap="round" />
              {[[28, 103], [54, 83], [78, 91], [102, 61], [130, 39], [155, 28]].map(([x, y]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="#facc15" />
              ))}
              <circle cx="148" cy="94" r="13" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
              <circle cx="144" cy="92" r="1.5" fill="#0f172a" />
              <circle cx="152" cy="92" r="1.5" fill="#0f172a" />
              <path d="M144 98 Q148 102 152 98" fill="none" stroke="#0f172a" strokeWidth="1.5" />
            </svg>
          </div>
          <div className="relative">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-cyan-300/10 px-3 py-1.5 text-[10px] font-black tracking-[0.16em] text-cyan-100 sm:text-xs">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              {copy.eyebrow}
            </div>
            <h1 className="max-w-3xl font-display text-2xl font-black leading-tight text-white sm:text-4xl">
              {copy.title}
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
              {copy.intro}
            </p>
          </div>
        </header>

        <section className="rounded-3xl border border-violet-300/20 bg-violet-500/10 p-5 sm:p-6">
          <div className="mb-3 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-violet-200" aria-hidden="true" />
            <h2 className="font-display text-xl font-black text-violet-100">{copy.summaryTitle}</h2>
          </div>
          <p className="text-sm leading-7 text-slate-200">{copy.summary}</p>
          <div className="mt-4 rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-4 text-center text-cyan-50">
            <p className="mb-2 text-xs font-black uppercase tracking-wider text-cyan-200">
              {copy.formulaTitle}
            </p>
            <BlockMath math="r=\\frac{\\sum_{i=1}^{n}(x_i-\\bar{x})(y_i-\\bar{y})}{\\sqrt{\\sum_{i=1}^{n}(x_i-\\bar{x})^2\\sum_{i=1}^{n}(y_i-\\bar{y})^2}}" />
          </div>
        </section>

        <section className="rounded-3xl border border-indigo-300/20 bg-slate-900/75 p-5 sm:p-6">
          <h2 className="mb-4 font-display text-xl font-black text-indigo-100">{copy.flowTitle}</h2>
          <div className="mb-5 overflow-hidden rounded-2xl border border-white/10 bg-[#07101f] p-3">
            <svg viewBox="0 0 600 90" role="img" aria-label={copy.flowTitle} className="w-full min-w-[420px]">
              <path d="M56 42 H544" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
              <path
                d={`M56 42 H${56 + (activeStage / (copy.projectFlow.length - 1)) * 488}`}
                stroke="#22d3ee"
                strokeWidth="5"
                strokeLinecap="round"
                className="transition-all duration-700"
              />
              {copy.projectFlow.map((step, index) => {
                const x = 56 + (index / (copy.projectFlow.length - 1)) * 488;
                return (
                  <g key={step.title}>
                    <circle cx={x} cy="42" r={index === activeStage ? 16 : 12} fill={index <= activeStage ? "#22d3ee" : "#475569"} className="transition-all duration-500" />
                    <text x={x} y="47" textAnchor="middle" fill="#07101f" fontSize="13" fontWeight="900">{index + 1}</text>
                    <text x={x} y="78" textAnchor="middle" fill={index === activeStage ? "#cffafe" : "#94a3b8"} fontSize="11">
                      {step.title.length > 12 ? `${step.title.slice(0, 11)}…` : step.title}
                    </text>
                  </g>
                );
              })}
              <circle cx={56 + (activeStage / (copy.projectFlow.length - 1)) * 488} cy="42" r="22" fill="none" stroke="#a5f3fc" strokeOpacity="0.55" strokeWidth="2" className="animate-ping" />
            </svg>
          </div>
          <div className="grid gap-4 md:grid-cols-[0.8fr_1.2fr]">
            <ol className="space-y-2">
              {copy.projectFlow.map((step, index) => (
                <li key={step.title}>
                  <button
                    type="button"
                    aria-current={activeStage === index ? "step" : undefined}
                    onClick={() => setActiveStage(index)}
                    className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2 text-left transition ${
                      activeStage === index
                        ? "border-cyan-300/30 bg-cyan-400/10 text-cyan-50"
                        : "border-white/5 bg-slate-950/20 text-slate-300 hover:bg-white/5"
                    }`}
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-950/50 text-xs font-black">
                      {index + 1}
                    </span>
                    <span className="text-sm font-bold">{step.title}</span>
                  </button>
                </li>
              ))}
            </ol>
            <article className="rounded-2xl border border-fuchsia-300/20 bg-fuchsia-400/10 p-4">
              <h3 className="mb-2 font-bold text-fuchsia-100">
                {activeStage + 1}. {copy.projectFlow[activeStage].title}
              </h3>
              <p className="text-sm leading-6 text-slate-200">{copy.projectFlow[activeStage].detail}</p>
            </article>
          </div>
        </section>

        <section className="rounded-3xl border border-emerald-300/20 bg-emerald-500/10 p-5 sm:p-6">
          <h2 className="font-display text-xl font-black text-emerald-100">{copy.ideaTitle}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">{copy.ideaIntro}</p>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {copy.ideas.map((item, index) => (
              <button
                key={item.title}
                type="button"
                aria-pressed={selectedIdea === index}
                onClick={() => setSelectedIdea(index)}
                className={`rounded-2xl border p-4 text-left transition ${
                  selectedIdea === index
                    ? "border-emerald-200/40 bg-emerald-300/15"
                    : "border-white/10 bg-slate-950/30 hover:bg-white/5"
                }`}
              >
                <span className="mb-2 block text-sm font-black text-emerald-50">{item.title}</span>
                <span className="block text-xs leading-5 text-slate-300">{item.question}</span>
              </button>
            ))}
          </div>
          <div className="mt-4 rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-4">
            <p className="text-xs font-black uppercase tracking-wider text-cyan-100">{copy.questionLabel}</p>
            <p className="mt-1 text-sm leading-6 text-slate-100">{idea.question}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full bg-slate-950/40 px-3 py-1 text-cyan-100">{idea.xLabel}</span>
              <span className="rounded-full bg-slate-950/40 px-3 py-1 text-violet-100">{idea.yLabel}</span>
            </div>
          </div>
        </section>

        <ScatterPlotStudio
          key={selectedIdea}
          copy={copy}
          language={language}
          idea={idea}
        />

        <section className="grid gap-4 md:grid-cols-2">
          <article className="rounded-3xl border border-amber-300/20 bg-amber-400/10 p-5">
            <h2 className="mb-3 font-display text-xl font-black text-amber-100">{copy.ethicsTitle}</h2>
            <ul className="space-y-2 text-sm leading-6 text-slate-200">
              {copy.ethics.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-amber-200" aria-hidden="true">✦</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
          <article className="rounded-3xl border border-indigo-300/20 bg-indigo-400/10 p-5">
            <h2 className="mb-3 font-display text-xl font-black text-indigo-100">{copy.reportTitle}</h2>
            <ol className="space-y-2 text-sm leading-6 text-slate-200">
              {copy.reportParts.map((item, index) => (
                <li key={item} className="flex gap-2">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-300/15 text-xs font-black text-indigo-100">
                    {index + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </article>
        </section>

        <section className="rounded-3xl border border-rose-300/20 bg-rose-400/10 p-5 sm:p-6">
          <h2 className="mb-2 font-display text-xl font-black text-rose-100">{copy.cautionTitle}</h2>
          <p className="text-sm leading-7 text-slate-200">{copy.caution}</p>
        </section>

        <section>
          <div className="mb-4">
            <h2 className="font-display text-2xl font-black text-white">{copy.examplesTitle}</h2>
          </div>
          <div className="grid gap-4">
            {levels.map((level, index) => (
              <ExampleCard
                key={`${level}-${index}`}
                copy={copy}
                index={index}
                level={level}
                language={language}
              />
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-fuchsia-300/20 bg-gradient-to-r from-fuchsia-500/10 to-indigo-500/10 p-5 sm:p-6">
          <h2 className="mb-2 font-display text-xl font-black text-fuchsia-100">{copy.outroTitle}</h2>
          <p className="text-sm leading-7 text-slate-200">{copy.outro}</p>
        </section>
      </main>
      <div className="pointer-events-none fixed bottom-5 left-5 z-20 hidden md:block">
        <a
          href="/ruang-untuk-guru/sma/buku-animasi/statistika-data-bivariat"
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/80 px-4 py-2 text-sm font-bold text-slate-200 shadow-lg backdrop-blur transition hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {copy.back}
        </a>
      </div>
    </div>
  );
};

export default SmaBivariatProyekMiniPage;
