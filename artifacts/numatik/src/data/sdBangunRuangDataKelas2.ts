import type { Language } from "@/contexts/LanguageContext";

export type Grade2SolidDataLessonId =
  | "k2-solid-shapes"
  | "k2-solid-features"
  | "k2-collect-display-data"
  | "k2-read-data";

export type SolidShapeKey = "cube" | "cuboid" | "cylinder" | "sphere" | "cone";

type Difficulty = "easy" | "medium" | "hard";

type Model =
  | { kind: "solid"; shape: SolidShapeKey }
  | { kind: "chart"; title: string; labels: string[]; values: number[]; symbol: string; keyDescription?: string };

type Example = {
  difficulty: Difficulty;
  title: string;
  question: string;
  explanation: string;
  answer: string;
  choices: string[];
  model: Model;
};

type Playground =
  | { kind: "solid"; title: string; description: string }
  | { kind: "collect"; title: string; description: string }
  | { kind: "chart"; title: string; description: string; labels: string[]; values: number[]; symbol: string };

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
  playground: Playground;
  examples: Example[];
};

type Content = {
  common: {
    gradeLabel: string;
    summaryTitle: string;
    tipLabel: string;
    exampleTitle: string;
    questionLabel: string;
    explanationLabel: string;
    answerLabel: string;
    retry: string;
    nextChallenge: string;
    correct: string;
    incorrect: string;
    progressLabel: string;
    difficulty: { easy: string; medium: string; hard: string };
    shapeNames: Record<SolidShapeKey, string>;
    items: { label: string; emoji: string }[];
    flatFaces: string;
    curvedSurfaces: string;
    straightEdges: string;
    curvedEdges: string;
    corners: string;
    canRoll: string;
    canSlide: string;
    addVote: string;
    removeVote: string;
    reset: string;
    voteCount: string;
    eachSymbol: string;
    chartIncrease: string;
    chartDecrease: string;
    categoryLabel: string;
    countLabel: string;
    pictogramLabel: string;
    rotateLabel: string;
  };
  lessons: Record<Grade2SolidDataLessonId, Lesson>;
};

const id: Content = {
  common: {
    gradeLabel: "KELAS 2 · BANGUN RUANG DAN DATA",
    summaryTitle: "Rangkuman Lengkap",
    tipLabel: "Ingat:",
    exampleTitle: "Contoh soal dan pembahasan",
    questionLabel: "Soal",
    explanationLabel: "Pembahasan langkah demi langkah",
    answerLabel: "Jawaban",
    retry: "Coba lagi",
    nextChallenge: "Tantangan berikutnya",
    correct: "Hebat! Jawabanmu tepat.",
    incorrect: "Belum tepat. Amati bentuk atau datanya, lalu coba lagi.",
    progressLabel: "Jawaban benar",
    difficulty: { easy: "Mudah", medium: "Sedang", hard: "Sulit" },
    shapeNames: { cube: "Kubus", cuboid: "Balok", cylinder: "Tabung", sphere: "Bola", cone: "Kerucut" },
    items: [
      { label: "Apel", emoji: "🍎" },
      { label: "Pisang", emoji: "🍌" },
      { label: "Jeruk", emoji: "🍊" },
      { label: "Anggur", emoji: "🍇" },
    ],
    flatFaces: "Sisi datar",
    curvedSurfaces: "Permukaan lengkung",
    straightEdges: "Rusuk lurus",
    curvedEdges: "Tepi lengkung",
    corners: "Titik sudut",
    canRoll: "Dapat menggelinding",
    canSlide: "Dapat bergeser",
    addVote: "Tambahkan satu suara",
    removeVote: "Kurangi satu suara",
    reset: "Mulai ulang",
    voteCount: "Jumlah suara",
    eachSymbol: "Satu gambar bintang mewakili satu suara.",
    chartIncrease: "Tambah satu",
    chartDecrease: "Kurangi satu",
    categoryLabel: "Kategori",
    countLabel: "Jumlah",
    pictogramLabel: "Piktogram",
    rotateLabel: "Putar bentuk",
  },
  lessons: {
    "k2-solid-shapes": {
      title: "Mengenal Bangun Ruang",
      subtitle: "Ayo mencari bentuk tiga dimensi yang tersembunyi di antara benda-benda sekitar kita.",
      highlightTerm: "Bangun ruang",
      summary: "adalah bentuk tiga dimensi yang memiliki panjang, lebar, dan tinggi. Bangun ruang menempati tempat sehingga dapat kita pegang atau lihat dari beberapa arah. Kubus memiliki sisi-sisi berbentuk persegi, sedangkan balok memiliki sisi berbentuk persegi panjang. Tabung mempunyai dua sisi datar berbentuk lingkaran dan satu permukaan lengkung. Bola seluruhnya melengkung, sementara kerucut memiliki satu alas lingkaran dan satu titik puncak. Benda sehari-hari membantu kita membayangkan bentuk-bentuk ini: dadu seperti kubus, kotak sepatu seperti balok, kaleng seperti tabung, bola mainan seperti bola, dan topi pesta seperti kerucut.",
      stepsTitle: "Cara mengenali bangun ruang",
      steps: [
        "Pegang atau amati bendanya dari beberapa arah; bangun ruang mempunyai panjang, lebar, dan tinggi.",
        "Periksa bagian datar dan bagian lengkungnya.",
        "Lihat apakah ada sudut atau puncak, seperti pada kubus, balok, dan kerucut.",
        "Amati alasnya: tabung memiliki dua lingkaran, sedangkan kerucut memiliki satu lingkaran.",
        "Cocokkan ciri itu dengan benda sehari-hari yang bentuknya mirip.",
      ],
      quote: "Nama bangun ruang dikenali dari bentuk sisi dan permukaannya, bukan dari warna bendanya.",
      visualLabel: "Lima bangun ruang berwarna berputar seperti parade bentuk",
      activityTitle: "Permainan: Jelajah Bangun Ruang",
      activityDescription: "Pilih bentuk, putar modelnya, lalu cocokkan dengan benda yang kamu kenal.",
      activityPrompt: "Pilih jawaban yang paling tepat.",
      playground: {
        kind: "solid",
        title: "Studio Bentuk 3D",
        description: "Ketuk salah satu bentuk untuk melihat modelnya. Tekan tombol putar untuk mengamati dari arah lain.",
      },
      examples: [
        { difficulty: "easy", title: "Dadu warna-warni", question: "Dadu memiliki enam sisi berbentuk persegi dan tampak sama besar. Bangun ruang apakah yang menyerupai dadu?", explanation: "Kubus mempunyai enam sisi datar yang semuanya berbentuk persegi. Karena itu, dadu menyerupai kubus.", answer: "Kubus", choices: ["Kubus", "Balok", "Bola"], model: { kind: "solid", shape: "cube" } },
        { difficulty: "easy", title: "Kotak sepatu", question: "Kotak sepatu memiliki sisi-sisi berbentuk persegi panjang. Bentuk bangun ruang yang paling mirip adalah ....", explanation: "Balok mempunyai sisi datar berbentuk persegi panjang. Kotak sepatu biasanya menyerupai balok.", answer: "Balok", choices: ["Tabung", "Balok", "Kerucut"], model: { kind: "solid", shape: "cuboid" } },
        { difficulty: "medium", title: "Kaleng biskuit", question: "Kaleng mempunyai dua alas berbentuk lingkaran dan satu permukaan yang melengkung. Bangun ruang apakah itu?", explanation: "Tabung memiliki dua sisi datar berbentuk lingkaran yang sejajar serta satu permukaan lengkung yang menghubungkannya.", answer: "Tabung", choices: ["Bola", "Tabung", "Kubus"], model: { kind: "solid", shape: "cylinder" } },
        { difficulty: "medium", title: "Topi pesta", question: "Topi pesta memiliki satu alas bundar dan satu ujung runcing. Bentuk bangun ruangnya adalah ....", explanation: "Kerucut mempunyai alas berbentuk lingkaran dan satu titik puncak. Itulah sebabnya topi pesta menyerupai kerucut.", answer: "Kerucut", choices: ["Kerucut", "Tabung", "Balok"], model: { kind: "solid", shape: "cone" } },
        { difficulty: "hard", title: "Benda tanpa sudut", question: "Bola mainan dapat menggelinding ke berbagai arah dan tidak mempunyai sudut. Bangun ruang apakah yang cocok?", explanation: "Bola mempunyai permukaan lengkung seluruhnya. Bola tidak memiliki sisi datar, rusuk, atau titik sudut.", answer: "Bola", choices: ["Bola", "Kerucut", "Kubus"], model: { kind: "solid", shape: "sphere" } },
      ],
    },
    "k2-solid-features": {
      title: "Ciri-Ciri Bangun Ruang",
      subtitle: "Hitung sisi, rusuk, dan titik sudut untuk membandingkan bentuk-bentuk 3D.",
      highlightTerm: "Ciri bangun ruang",
      summary: "dapat dikenali dengan mengamati sisi, rusuk, titik sudut, dan permukaan lengkung. Sisi adalah bagian permukaan bangun. Rusuk merupakan garis pertemuan dua sisi, sedangkan titik sudut adalah tempat beberapa rusuk bertemu. Kubus dan balok masing-masing mempunyai enam sisi, dua belas rusuk, dan delapan titik sudut. Tabung mempunyai dua sisi datar dan satu permukaan lengkung; dua tepi lengkungnya bertemu dengan alas dan tutup. Kerucut mempunyai satu alas datar, satu permukaan lengkung, satu tepi lengkung, serta satu titik puncak. Bola hanya memiliki permukaan lengkung dan tidak mempunyai rusuk atau titik sudut. Mengamati sambil menunjuk bagian satu per satu membuat hitungan lebih teliti.",
      stepsTitle: "Langkah mengamati ciri-ciri",
      steps: [
        "Telusuri permukaan bangun dan bedakan sisi datar dengan permukaan lengkung.",
        "Cari garis tempat dua sisi bertemu; garis itu disebut rusuk atau tepi.",
        "Cari pojok tempat beberapa rusuk bertemu; itulah titik sudut.",
        "Hitung secara berurutan agar tidak ada bagian yang terlewat atau dihitung dua kali.",
        "Bandingkan hasil hitungan untuk melihat persamaan dan perbedaan bentuk.",
      ],
      quote: "Sisi adalah permukaan, rusuk adalah pertemuan sisi, dan titik sudut adalah tempat rusuk bertemu.",
      visualLabel: "Amati bagian datar, tepi, dan sudut pada model yang bergerak",
      activityTitle: "Permainan: Detektif Ciri Bentuk",
      activityDescription: "Pilih bentuk dan amati cirinya. Cari petunjuk berupa sisi datar, tepi melengkung, atau titik sudut.",
      activityPrompt: "Bentuk mana yang sesuai dengan petunjuk?",
      playground: {
        kind: "solid",
        title: "Laboratorium Sisi dan Rusuk",
        description: "Pilih model lalu amati jumlah sisi datar, permukaan lengkung, rusuk, dan titik sudutnya.",
      },
      examples: [
        { difficulty: "easy", title: "Banyak sudut pada kubus", question: "Berapa titik sudut yang dimiliki kubus?", explanation: "Kubus memiliki empat titik sudut pada bagian atas dan empat pada bagian bawah. Jumlahnya delapan titik sudut.", answer: "8 titik sudut", choices: ["6 titik sudut", "8 titik sudut", "12 titik sudut"], model: { kind: "solid", shape: "cube" } },
        { difficulty: "easy", title: "Sisi yang sama pada balok", question: "Berapa banyak sisi yang dimiliki balok?", explanation: "Balok mempunyai sisi atas, bawah, depan, belakang, kiri, dan kanan. Jadi, ada enam sisi.", answer: "6 sisi", choices: ["4 sisi", "6 sisi", "8 sisi"], model: { kind: "solid", shape: "cuboid" } },
        { difficulty: "medium", title: "Permukaan bola", question: "Apakah bola mempunyai sisi datar dan titik sudut?", explanation: "Permukaan bola melengkung seluruhnya. Bola tidak memiliki sisi datar dan tidak memiliki titik sudut.", answer: "Tidak, permukaannya lengkung dan tidak punya titik sudut", choices: ["Ya, 6 sisi datar", "Tidak, permukaannya lengkung dan tidak punya titik sudut", "Ya, 1 sisi datar dan 1 titik sudut"], model: { kind: "solid", shape: "sphere" } },
        { difficulty: "medium", title: "Tepi tabung", question: "Tabung memiliki berapa tepi lengkung tempat sisi datar bertemu dengan permukaan lengkung?", explanation: "Tabung memiliki satu lingkaran di bagian atas dan satu di bagian bawah. Keduanya menjadi dua tepi lengkung.", answer: "2 tepi lengkung", choices: ["1 tepi lengkung", "2 tepi lengkung", "3 tepi lengkung"], model: { kind: "solid", shape: "cylinder" } },
        { difficulty: "hard", title: "Puncak kerucut", question: "Kerucut mempunyai satu alas lingkaran. Berapa titik puncak yang dimilikinya?", explanation: "Sisi miring kerucut bertemu di satu ujung. Ujung itu adalah satu titik puncak.", answer: "1 titik puncak", choices: ["0 titik puncak", "1 titik puncak", "2 titik puncak"], model: { kind: "solid", shape: "cone" } },
      ],
    },
    "k2-collect-display-data": {
      title: "Mengumpulkan dan Menyajikan Data",
      subtitle: "Buat jajak pendapat kelas, hitung jawabannya, lalu ubah hasilnya menjadi tabel dan piktogram.",
      highlightTerm: "Data",
      summary: "adalah kumpulan informasi yang diperoleh dari pengamatan atau pertanyaan. Untuk mengumpulkan data sederhana, tentukan satu pertanyaan, pilih jawaban yang jelas, lalu catat setiap pilihan satu kali. Tanda turus membantu menghitung dengan rapi; setiap kali ada jawaban baru, tambahkan satu turus pada kelompok yang sesuai. Setelah semua jawaban terkumpul, hitung turus untuk mendapatkan jumlah. Tabel menyusun nama kelompok dan jumlahnya dalam baris dan kolom. Piktogram menyajikan jumlah dengan gambar atau simbol, sehingga data mudah dibaca. Jangan lupa memberi judul dan menjelaskan arti setiap gambar.",
      stepsTitle: "Cara mengumpulkan dan menyajikan data",
      steps: [
        "Tentukan pertanyaan yang akan dijawab, misalnya buah yang paling disukai.",
        "Siapkan pilihan jawaban yang jelas dan tidak membingungkan.",
        "Catat setiap jawaban dengan satu turus pada kelompok yang sesuai.",
        "Hitung turus, lalu tulis jumlah setiap kelompok dalam tabel.",
        "Buat piktogram dan jelaskan arti satu gambar yang digunakan.",
      ],
      quote: "Catat setiap jawaban tepat satu kali, lalu periksa kembali jumlah seluruh data.",
      visualLabel: "Tabel dan piktogram hasil pilihan buah teman-teman",
      activityTitle: "Permainan: Jajak Pendapat Buah",
      activityDescription: "Pilih buah kesukaanmu untuk menambah satu suara. Lihat turus, tabel, dan piktogram berubah bersama-sama.",
      activityPrompt: "Pilih satu buah untuk menambahkan jawaban ke jajak pendapat.",
      playground: {
        kind: "collect",
        title: "Kumpulkan Suara Kelas",
        description: "Tekan pilihan buah. Setiap ketukan menambahkan satu jawaban ke tabel dan piktogram.",
      },
      examples: [
        { difficulty: "easy", title: "Satu jawaban, satu turus", question: "Tiga anak memilih apel dan dua anak memilih pisang. Berapa anak yang memilih pisang?", explanation: "Lihat baris pisang pada data. Jumlahnya dua anak, jadi ada dua turus pada pilihan pisang.", answer: "2 anak", choices: ["2 anak", "3 anak", "5 anak"], model: { kind: "chart", title: "Buah kesukaan", labels: ["Apel", "Pisang"], values: [3, 2], symbol: "⭐" } },
        { difficulty: "easy", title: "Menambahkan pilihan", question: "Ada 4 suara untuk jeruk. Seorang teman baru memilih jeruk. Berapa suara jeruk sekarang?", explanation: "Tambahkan satu suara baru ke empat suara yang sudah ada: 4 lalu 5. Sekarang ada lima suara.", answer: "5 suara", choices: ["3 suara", "4 suara", "5 suara"], model: { kind: "chart", title: "Pilihan buah", labels: ["Jeruk", "Apel"], values: [4, 2], symbol: "⭐" } },
        { difficulty: "medium", title: "Jumlah seluruh jawaban", question: "Data menunjukkan 2 anak memilih apel, 3 memilih pisang, dan 1 memilih jeruk. Berapa jumlah jawaban seluruhnya?", explanation: "Gabungkan semua kelompok: 2 + 3 + 1 = 6. Jadi ada enam jawaban yang terkumpul.", answer: "6 jawaban", choices: ["5 jawaban", "6 jawaban", "7 jawaban"], model: { kind: "chart", title: "Pilihan buah", labels: ["Apel", "Pisang", "Jeruk"], values: [2, 3, 1], symbol: "⭐" } },
        { difficulty: "hard", title: "Turus dan tabel", question: "Mengapa setiap jawaban hanya dicatat satu kali pada turus?", explanation: "Jika jawaban yang sama dicatat dua kali, jumlah menjadi lebih besar daripada data sebenarnya. Satu jawaban harus memiliki tepat satu turus.", answer: "Agar jumlah data tepat", choices: ["Agar jumlah data tepat", "Agar semua kelompok sama banyak", "Agar tabel tidak perlu judul"], model: { kind: "chart", title: "Jajak pendapat kelas", labels: ["Apel", "Pisang", "Anggur"], values: [3, 2, 4], symbol: "⭐" } },
      ],
    },
    "k2-read-data": {
      title: "Membaca Data dan Latihan",
      subtitle: "Gunakan tabel dan piktogram untuk mencari jumlah terbanyak, tersedikit, dan selisih.",
      highlightTerm: "Membaca data",
      summary: "berarti mencari informasi dari judul, nama kelompok, dan jumlah yang tercatat. Mulailah dengan membaca judul agar tahu hal yang sedang dibandingkan. Kemudian cocokkan nama kelompok dengan angka pada tabel atau banyak gambar pada piktogram. Kelompok dengan jumlah paling besar adalah yang terbanyak; jumlah paling kecil adalah yang tersedikit. Untuk mencari selisih, bandingkan dua jumlah dan hitung jaraknya. Jika satu gambar mewakili satu benda atau satu suara, hitung semua gambar satu per satu. Selalu periksa keterangan simbol sebelum menjawab, karena satu simbol kadang dapat mewakili lebih dari satu.",
      stepsTitle: "Langkah membaca tabel dan piktogram",
      steps: [
        "Baca judul untuk mengetahui topik data.",
        "Periksa nama kelompok dan angka pada setiap baris atau kolom.",
        "Pada piktogram, baca keterangan untuk mengetahui arti satu simbol.",
        "Bandingkan jumlah untuk menentukan kelompok terbanyak atau tersedikit.",
        "Untuk mencari selisih, hitung jarak antara dua jumlah.",
      ],
      quote: "Baca judul dan keterangan simbol terlebih dahulu agar tidak salah memahami data.",
      visualLabel: "Piktogram kegiatan kesukaan dengan jumlah yang mudah dibandingkan",
      activityTitle: "Permainan: Pembaca Data Cilik",
      activityDescription: "Ubah tinggi setiap batang, lalu amati bagaimana jumlah pada piktogram berubah.",
      activityPrompt: "Jawab pertanyaan dengan membaca data pada gambar.",
      playground: {
        kind: "chart",
        title: "Bangun Piktogrammu",
        description: "Gunakan tombol tambah dan kurangi untuk mengubah banyak simbol pada setiap pilihan.",
        labels: ["Membaca", "Menggambar", "Bermain"],
        values: [3, 2, 4],
        symbol: "⭐",
      },
      examples: [
        { difficulty: "easy", title: "Mencari pilihan terbanyak", question: "Pada data buah, apel mendapat 3 suara, pisang 5 suara, dan jeruk 2 suara. Buah apa yang paling banyak dipilih?", explanation: "Bandingkan 3, 5, dan 2. Jumlah terbesar adalah 5, yaitu suara untuk pisang.", answer: "Pisang", choices: ["Apel", "Pisang", "Jeruk"], model: { kind: "chart", title: "Buah kesukaan", labels: ["Apel", "Pisang", "Jeruk"], values: [3, 5, 2], symbol: "⭐" } },
        { difficulty: "easy", title: "Mencari pilihan tersedikit", question: "Ada 4 anak memilih membaca, 2 memilih menggambar, dan 3 memilih bermain. Pilihan mana yang paling sedikit?", explanation: "Jumlah paling kecil dari 4, 2, dan 3 adalah 2. Jadi, menggambar menjadi pilihan tersedikit.", answer: "Menggambar", choices: ["Membaca", "Menggambar", "Bermain"], model: { kind: "chart", title: "Kegiatan setelah sekolah", labels: ["Membaca", "Menggambar", "Bermain"], values: [4, 2, 3], symbol: "⭐" } },
        { difficulty: "medium", title: "Menghitung selisih", question: "Apel mendapat 6 suara dan jeruk mendapat 4 suara. Berapa selisih suara keduanya?", explanation: "Kurangi jumlah yang lebih kecil dari yang lebih besar: 6 - 4 = 2. Selisihnya dua suara.", answer: "2 suara", choices: ["1 suara", "2 suara", "10 suara"], model: { kind: "chart", title: "Suara pilihan buah", labels: ["Apel", "Jeruk"], values: [6, 4], symbol: "⭐" } },
        { difficulty: "medium", title: "Jumlah semua data", question: "Piktogram menunjukkan 2 bintang untuk membaca, 3 untuk menggambar, dan 2 untuk bermain. Jika satu bintang mewakili satu anak, berapa jumlah anak seluruhnya?", explanation: "Hitung semua bintang: 2 + 3 + 2 = 7. Jadi ada tujuh anak.", answer: "7 anak", choices: ["5 anak", "7 anak", "8 anak"], model: { kind: "chart", title: "Kegiatan kesukaan", labels: ["Membaca", "Menggambar", "Bermain"], values: [2, 3, 2], symbol: "⭐" } },
        { difficulty: "hard", title: "Memahami keterangan simbol", question: "Sebuah piktogram memiliki 4 gambar bintang. Keterangannya: satu bintang mewakili 2 anak. Berapa anak yang diwakili?", explanation: "Setiap bintang mewakili dua anak. Jadi, 4 kelompok yang masing-masing berisi 2 anak sama dengan 8 anak.", answer: "8 anak", choices: ["4 anak", "6 anak", "8 anak"], model: { kind: "chart", title: "Jumlah anggota klub", labels: ["Klub sains"], values: [4], symbol: "⭐", keyDescription: "Satu bintang mewakili 2 anak." } },
      ],
    },
  },
};

type Translation = typeof id;

const en: Translation = {
  common: {
    gradeLabel: "GRADE 2 · SOLID SHAPES AND DATA",
    summaryTitle: "Complete Summary",
    tipLabel: "Remember:",
    exampleTitle: "Worked examples",
    questionLabel: "Question",
    explanationLabel: "Step-by-step explanation",
    answerLabel: "Answer",
    retry: "Try again",
    nextChallenge: "Next challenge",
    correct: "Great! That is correct.",
    incorrect: "Not quite. Study the shape or data, then try again.",
    progressLabel: "Correct answers",
    difficulty: { easy: "Easy", medium: "Medium", hard: "Hard" },
    shapeNames: { cube: "Cube", cuboid: "Rectangular prism", cylinder: "Cylinder", sphere: "Sphere", cone: "Cone" },
    items: [
      { label: "Apple", emoji: "🍎" },
      { label: "Banana", emoji: "🍌" },
      { label: "Orange", emoji: "🍊" },
      { label: "Grapes", emoji: "🍇" },
    ],
    flatFaces: "Flat faces",
    curvedSurfaces: "Curved surfaces",
    straightEdges: "Straight edges",
    curvedEdges: "Curved edges",
    corners: "Corners",
    canRoll: "Can roll",
    canSlide: "Can slide",
    addVote: "Add one vote",
    removeVote: "Remove one vote",
    reset: "Start over",
    voteCount: "Number of votes",
    eachSymbol: "Each star picture represents one vote.",
    chartIncrease: "Add one",
    chartDecrease: "Take away one",
    categoryLabel: "Category",
    countLabel: "Count",
    pictogramLabel: "Pictogram",
    rotateLabel: "Turn the shape",
  },
  lessons: {
    "k2-solid-shapes": {
      title: "Getting to Know Solid Shapes",
      subtitle: "Let’s find three-dimensional shapes hiding among the objects around us.",
      highlightTerm: "A solid shape",
      summary: "is three-dimensional: it has length, width, and height. It takes up space, so we can hold it or look at it from different directions. A cube has square faces, while a cuboid has rectangular faces. A cylinder has two flat circular faces and one curved surface. A sphere is curved all over, while a cone has one circular base and one point at the top. Everyday objects help us picture these shapes: a die looks like a cube, a shoe box like a cuboid, a can like a cylinder, a toy ball like a sphere, and a party hat like a cone.",
      stepsTitle: "How to recognize solid shapes",
      steps: ["Look at the object from different directions; a solid shape has length, width, and height.", "Check for flat and curved surfaces.", "Look for corners or a point at the top, as on a cube, cuboid, or cone.", "Inspect the base: a cylinder has two circles, while a cone has one.", "Match those features to a familiar real-world object."],
      quote: "A solid shape is named by its faces and surfaces, not by the color of an object.",
      visualLabel: "Five colorful solid shapes turning in a shape parade",
      activityTitle: "Game: Solid Shape Explorer",
      activityDescription: "Choose a shape, turn its model, and match it to an object you know.",
      activityPrompt: "Choose the best answer.",
      playground: { kind: "solid", title: "3D Shape Studio", description: "Tap a shape to see its model. Press the turn button to explore it from another direction." },
      examples: [
        { difficulty: "easy", title: "A colorful die", question: "A die has six square faces that are all the same size. Which solid shape looks like a die?", explanation: "A cube has six flat faces, and every face is a square. That is why a die looks like a cube.", answer: "Cube", choices: ["Cube", "Cuboid", "Sphere"], model: { kind: "solid", shape: "cube" } },
        { difficulty: "easy", title: "A shoe box", question: "A shoe box has rectangular faces. Which solid shape is most like it?", explanation: "A cuboid has rectangular flat faces. A shoe box usually looks like a cuboid.", answer: "Rectangular prism", choices: ["Cylinder", "Rectangular prism", "Cone"], model: { kind: "solid", shape: "cuboid" } },
        { difficulty: "medium", title: "A biscuit tin", question: "A tin has two circular bases and one curved surface. Which solid shape is it?", explanation: "A cylinder has two parallel circular flat faces and one curved surface joining them.", answer: "Cylinder", choices: ["Sphere", "Cylinder", "Cube"], model: { kind: "solid", shape: "cylinder" } },
        { difficulty: "medium", title: "A party hat", question: "A party hat has one round base and one pointed tip. Which solid shape is it?", explanation: "A cone has a circular base and one point at the top, so a party hat looks like a cone.", answer: "Cone", choices: ["Cone", "Cylinder", "Cuboid"], model: { kind: "solid", shape: "cone" } },
        { difficulty: "hard", title: "A shape without corners", question: "A toy ball can roll in different directions and has no corners. Which solid shape matches it?", explanation: "A sphere has a curved surface all over. It has no flat faces, edges, or corners.", answer: "Sphere", choices: ["Sphere", "Cone", "Cube"], model: { kind: "solid", shape: "sphere" } },
      ],
    },
    "k2-solid-features": {
      title: "Features of Solid Shapes",
      subtitle: "Count faces, edges, and corners to compare three-dimensional shapes.",
      highlightTerm: "Features of solid shapes",
      summary: "can be identified by looking at faces, edges, corners, and curved surfaces. A face is a surface of a shape. An edge is where two faces meet, and a corner is where several edges meet. A cube and a cuboid each have six faces, twelve edges, and eight corners. A cylinder has two flat faces and one curved surface; its two curved edges meet the circular bases and the curved surface. A cone has one flat base, one curved surface, one curved edge, and one point at its top. A sphere only has a curved surface and has no edges or corners. Pointing to each part as you count helps you be accurate.",
      stepsTitle: "How to inspect shape features",
      steps: ["Trace the surface and tell flat faces apart from curved surfaces.", "Find the line where two faces meet; it is called an edge.", "Find a corner where several edges meet.", "Count in order so you do not miss or count a part twice.", "Compare the counts to find similarities and differences."],
      quote: "A face is a surface, an edge is where faces meet, and a corner is where edges meet.",
      visualLabel: "Watch the flat faces, edges, and corners on each moving model",
      activityTitle: "Game: Shape Feature Detectives",
      activityDescription: "Choose a shape and explore its features. Look for flat faces, curved edges, or corners.",
      activityPrompt: "Which shape matches the clue?",
      playground: { kind: "solid", title: "Face-and-Edge Lab", description: "Choose a model and inspect its flat faces, curved surfaces, edges, and corners." },
      examples: [
        { difficulty: "easy", title: "Corners on a cube", question: "How many corners does a cube have?", explanation: "A cube has four corners on top and four on the bottom. That makes eight corners.", answer: "8 corners", choices: ["6 corners", "8 corners", "12 corners"], model: { kind: "solid", shape: "cube" } },
        { difficulty: "easy", title: "Faces on a cuboid", question: "How many faces does a cuboid have?", explanation: "A cuboid has a top, bottom, front, back, left, and right face. That is six faces.", answer: "6 faces", choices: ["4 faces", "6 faces", "8 faces"], model: { kind: "solid", shape: "cuboid" } },
        { difficulty: "medium", title: "A sphere’s surface", question: "Does a sphere have flat faces and corners?", explanation: "A sphere’s surface is curved all over. It has no flat faces and no corners.", answer: "No; it is curved and has no corners", choices: ["Yes, 6 flat faces", "No; it is curved and has no corners", "Yes, 1 flat face and 1 corner"], model: { kind: "solid", shape: "sphere" } },
        { difficulty: "medium", title: "A cylinder’s edges", question: "How many curved edges are there where a cylinder’s flat faces meet its curved surface?", explanation: "A cylinder has one circle at the top and one at the bottom. These make two curved edges.", answer: "2 curved edges", choices: ["1 curved edge", "2 curved edges", "3 curved edges"], model: { kind: "solid", shape: "cylinder" } },
        { difficulty: "hard", title: "A cone’s point", question: "A cone has one circular base. How many points at the top does it have?", explanation: "The sloping sides of a cone meet at one end. That end is one point at the top.", answer: "1 point", choices: ["0 points", "1 point", "2 points"], model: { kind: "solid", shape: "cone" } },
      ],
    },
    "k2-collect-display-data": {
      title: "Collecting and Displaying Data",
      subtitle: "Make a class poll, count the answers, and turn the results into a table and pictogram.",
      highlightTerm: "Data",
      summary: "is a collection of information gathered by observing or asking a question. To collect simple data, decide on one question, make clear answer choices, and record each choice once. Tally marks help us count neatly: whenever a new answer comes in, add one mark to the matching group. When all answers are collected, count the marks to find each total. A table organizes group names and amounts into rows and columns. A pictogram uses pictures or symbols to show amounts, making the data easy to read. Remember to add a title and explain what each picture means.",
      stepsTitle: "How to collect and display data",
      steps: ["Choose a question, such as which fruit people like best.", "Prepare clear answer choices that are easy to understand.", "Record each answer with one tally mark in the matching group.", "Count the marks and write each total in a table.", "Make a pictogram and explain what one picture represents."],
      quote: "Record each answer exactly once, then check the total number of responses.",
      visualLabel: "A table and pictogram of everyone’s favorite fruit",
      activityTitle: "Game: Fruit Poll",
      activityDescription: "Choose your favorite fruit to add one vote. Watch the tallies, table, and pictogram change together.",
      activityPrompt: "Choose one fruit to add an answer to the poll.",
      playground: { kind: "collect", title: "Collect Class Votes", description: "Tap a fruit. Each tap adds one answer to the table and pictogram." },
      examples: [
        { difficulty: "easy", title: "One answer, one tally", question: "Three children choose apples and two choose bananas. How many children choose bananas?", explanation: "Look at the banana row in the data. Its total is two children, so it has two tally marks.", answer: "2 children", choices: ["2 children", "3 children", "5 children"], model: { kind: "chart", title: "Favorite fruit", labels: ["Apples", "Bananas"], values: [3, 2], symbol: "⭐" } },
        { difficulty: "easy", title: "Adding a vote", question: "There are 4 votes for oranges. A new friend chooses oranges. How many votes are there now?", explanation: "Add one new vote to the four already counted: 4 and then 5. There are now five votes.", answer: "5 votes", choices: ["3 votes", "4 votes", "5 votes"], model: { kind: "chart", title: "Fruit choices", labels: ["Oranges", "Apples"], values: [4, 2], symbol: "⭐" } },
        { difficulty: "medium", title: "Total responses", question: "Two children choose apples, three choose bananas, and one chooses an orange. How many responses are there altogether?", explanation: "Combine the groups: 2 + 3 + 1 = 6. There are six responses altogether.", answer: "6 responses", choices: ["5 responses", "6 responses", "7 responses"], model: { kind: "chart", title: "Fruit choices", labels: ["Apples", "Bananas", "Oranges"], values: [2, 3, 1], symbol: "⭐" } },
        { difficulty: "hard", title: "Tallies and tables", question: "Why should each answer be recorded only once with a tally mark?", explanation: "If the same answer is recorded twice, the total will be larger than the real data. One answer should have exactly one tally mark.", answer: "So the data total is accurate", choices: ["So the data total is accurate", "So every group is equal", "So the table needs no title"], model: { kind: "chart", title: "Class poll", labels: ["Apples", "Bananas", "Grapes"], values: [3, 2, 4], symbol: "⭐" } },
      ],
    },
    "k2-read-data": {
      title: "Reading Data and Practice",
      subtitle: "Use tables and pictograms to find the most, the fewest, and the difference.",
      highlightTerm: "Reading data",
      summary: "means finding information in a title, group names, and recorded amounts. Start by reading the title so you know what is being compared. Then match each group name with its number in the table or count its pictures in a pictogram. The group with the largest amount has the most; the smallest amount has the fewest. To find a difference, compare two amounts and count the gap between them. If one picture represents one object or vote, count the pictures one by one. Always check the symbol key before answering, because one symbol may represent more than one.",
      stepsTitle: "How to read a table and pictogram",
      steps: ["Read the title to learn the topic of the data.", "Check the group names and the number in each row or column.", "For a pictogram, read the key to learn what one symbol means.", "Compare the amounts to find the most or the fewest.", "To find a difference, work out the gap between two amounts."],
      quote: "Read the title and symbol key first so you understand the data correctly.",
      visualLabel: "A pictogram of favorite activities with easy-to-compare totals",
      activityTitle: "Game: Little Data Reader",
      activityDescription: "Change the height of each bar and watch the pictogram amounts change.",
      activityPrompt: "Answer by reading the data in the picture.",
      playground: { kind: "chart", title: "Build a Pictogram", description: "Use the plus and minus buttons to change the number of symbols for each choice.", labels: ["Reading", "Drawing", "Playing"], values: [3, 2, 4], symbol: "⭐" },
      examples: [
        { difficulty: "easy", title: "Finding the most popular choice", question: "Apples have 3 votes, bananas 5, and oranges 2. Which fruit was chosen the most?", explanation: "Compare 3, 5, and 2. The largest amount is 5, which is the number of votes for bananas.", answer: "Bananas", choices: ["Apples", "Bananas", "Oranges"], model: { kind: "chart", title: "Favorite fruit", labels: ["Apples", "Bananas", "Oranges"], values: [3, 5, 2], symbol: "⭐" } },
        { difficulty: "easy", title: "Finding the fewest", question: "Four children choose reading, 2 choose drawing, and 3 choose playing. Which choice has the fewest?", explanation: "The smallest amount among 4, 2, and 3 is 2. Drawing is the least popular choice.", answer: "Drawing", choices: ["Reading", "Drawing", "Playing"], model: { kind: "chart", title: "After-school activities", labels: ["Reading", "Drawing", "Playing"], values: [4, 2, 3], symbol: "⭐" } },
        { difficulty: "medium", title: "Finding the difference", question: "Apples have 6 votes and oranges have 4 votes. What is the difference?", explanation: "Subtract the smaller amount from the larger amount: 6 - 4 = 2. The difference is two votes.", answer: "2 votes", choices: ["1 vote", "2 votes", "10 votes"], model: { kind: "chart", title: "Fruit votes", labels: ["Apples", "Oranges"], values: [6, 4], symbol: "⭐" } },
        { difficulty: "medium", title: "Adding all the data", question: "A pictogram shows 2 stars for reading, 3 for drawing, and 2 for playing. If one star represents one child, how many children are there altogether?", explanation: "Count all the stars: 2 + 3 + 2 = 7. There are seven children altogether.", answer: "7 children", choices: ["5 children", "7 children", "8 children"], model: { kind: "chart", title: "Favorite activities", labels: ["Reading", "Drawing", "Playing"], values: [2, 3, 2], symbol: "⭐" } },
        { difficulty: "hard", title: "Understanding the symbol key", question: "A pictogram has 4 star pictures. The key says one star represents 2 children. How many children are represented?", explanation: "Each star represents two children. Four groups of two make 8 children.", answer: "8 children", choices: ["4 children", "6 children", "8 children"], model: { kind: "chart", title: "Club members", labels: ["Science club"], values: [4], symbol: "⭐" } },
      ],
    },
  },
};

const msMY: Translation = {
  common: {
    gradeLabel: "TAHUN 2 · BENTUK 3D DAN DATA",
    summaryTitle: "Rumusan Lengkap",
    tipLabel: "Ingat:",
    exampleTitle: "Contoh soalan dan huraian",
    questionLabel: "Soalan",
    explanationLabel: "Huraian langkah demi langkah",
    answerLabel: "Jawapan",
    retry: "Cuba lagi",
    nextChallenge: "Cabaran seterusnya",
    correct: "Bagus! Jawapan kamu betul.",
    incorrect: "Belum tepat. Perhatikan bentuk atau data, kemudian cuba lagi.",
    progressLabel: "Jawapan betul",
    difficulty: { easy: "Mudah", medium: "Sederhana", hard: "Sukar" },
    shapeNames: { cube: "Kubus", cuboid: "Kuboid", cylinder: "Silinder", sphere: "Sfera", cone: "Kon" },
    items: [
      { label: "Epal", emoji: "🍎" },
      { label: "Pisang", emoji: "🍌" },
      { label: "Oren", emoji: "🍊" },
      { label: "Anggur", emoji: "🍇" },
    ],
    flatFaces: "Muka rata",
    curvedSurfaces: "Permukaan melengkung",
    straightEdges: "Rusuk lurus",
    curvedEdges: "Tepi melengkung",
    corners: "Bucu",
    canRoll: "Boleh bergolek",
    canSlide: "Boleh meluncur",
    addVote: "Tambah satu undi",
    removeVote: "Kurangkan satu undi",
    reset: "Mula semula",
    voteCount: "Bilangan undi",
    eachSymbol: "Setiap gambar bintang mewakili satu undi.",
    chartIncrease: "Tambah satu",
    chartDecrease: "Kurangkan satu",
    categoryLabel: "Kategori",
    countLabel: "Bilangan",
    pictogramLabel: "Piktogram",
    rotateLabel: "Putarkan bentuk",
  },
  lessons: {
    "k2-solid-shapes": {
      title: "Mengenal Bentuk 3D",
      subtitle: "Mari mencari bentuk tiga dimensi yang tersembunyi dalam objek di sekeliling kita.",
      highlightTerm: "Bentuk 3D",
      summary: "mempunyai panjang, lebar dan tinggi. Bentuk ini memenuhi ruang, jadi kita boleh memegangnya atau melihatnya dari beberapa arah. Kubus mempunyai muka berbentuk segi empat sama, manakala kuboid mempunyai muka berbentuk segi empat tepat. Silinder mempunyai dua muka rata berbentuk bulatan dan satu permukaan melengkung. Sfera melengkung sepenuhnya, sementara kon mempunyai satu tapak bulat dan satu puncak. Objek harian membantu kita membayangkan bentuk ini: dadu menyerupai kubus, kotak kasut menyerupai kuboid, tin menyerupai silinder, bola mainan menyerupai sfera dan topi parti menyerupai kon.",
      stepsTitle: "Cara mengenal bentuk 3D",
      steps: ["Perhatikan objek dari beberapa arah; bentuk 3D mempunyai panjang, lebar dan tinggi.", "Periksa bahagian yang rata dan melengkung.", "Cari bucu atau puncak seperti pada kubus, kuboid dan kon.", "Perhatikan tapaknya: silinder mempunyai dua bulatan, manakala kon mempunyai satu.", "Padankan ciri itu dengan objek harian yang bentuknya serupa."],
      quote: "Nama bentuk 3D ditentukan oleh muka dan permukaannya, bukan warna objek.",
      visualLabel: "Lima bentuk 3D berwarna berpusing dalam perarakan bentuk",
      activityTitle: "Permainan: Jelajah Bentuk 3D",
      activityDescription: "Pilih bentuk, putarkan modelnya, kemudian padankan dengan objek yang kamu kenali.",
      activityPrompt: "Pilih jawapan yang paling tepat.",
      playground: { kind: "solid", title: "Studio Bentuk 3D", description: "Tekan satu bentuk untuk melihat modelnya. Tekan butang putar untuk melihat dari arah lain." },
      examples: [
        { difficulty: "easy", title: "Dadu berwarna-warni", question: "Dadu mempunyai enam muka segi empat sama yang sama besar. Bentuk 3D apakah yang menyerupai dadu?", explanation: "Kubus mempunyai enam muka rata dan setiap mukanya berbentuk segi empat sama. Oleh itu, dadu menyerupai kubus.", answer: "Kubus", choices: ["Kubus", "Kuboid", "Sfera"], model: { kind: "solid", shape: "cube" } },
        { difficulty: "easy", title: "Kotak kasut", question: "Kotak kasut mempunyai muka berbentuk segi empat tepat. Bentuk 3D manakah yang paling serupa?", explanation: "Kuboid mempunyai muka rata berbentuk segi empat tepat. Kotak kasut biasanya menyerupai kuboid.", answer: "Kuboid", choices: ["Silinder", "Kuboid", "Kon"], model: { kind: "solid", shape: "cuboid" } },
        { difficulty: "medium", title: "Tin biskut", question: "Tin mempunyai dua tapak bulat dan satu permukaan melengkung. Apakah bentuk 3D itu?", explanation: "Silinder mempunyai dua muka rata bulat yang selari serta satu permukaan melengkung yang menyambungkannya.", answer: "Silinder", choices: ["Sfera", "Silinder", "Kubus"], model: { kind: "solid", shape: "cylinder" } },
        { difficulty: "medium", title: "Topi parti", question: "Topi parti mempunyai satu tapak bulat dan satu hujung runcing. Apakah bentuk 3D itu?", explanation: "Kon mempunyai tapak berbentuk bulatan dan satu puncak. Oleh itu, topi parti menyerupai kon.", answer: "Kon", choices: ["Kon", "Silinder", "Kuboid"], model: { kind: "solid", shape: "cone" } },
        { difficulty: "hard", title: "Bentuk tanpa bucu", question: "Bola mainan boleh bergolek ke pelbagai arah dan tidak mempunyai bucu. Bentuk 3D manakah yang sesuai?", explanation: "Sfera mempunyai permukaan yang melengkung sepenuhnya. Sfera tidak mempunyai muka rata, tepi atau bucu.", answer: "Sfera", choices: ["Sfera", "Kon", "Kubus"], model: { kind: "solid", shape: "sphere" } },
      ],
    },
    "k2-solid-features": {
      title: "Ciri-Ciri Bentuk 3D",
      subtitle: "Kira muka, tepi dan bucu untuk membandingkan bentuk tiga dimensi.",
      highlightTerm: "Ciri bentuk 3D",
      summary: "boleh dikenal pasti dengan memerhatikan muka, tepi, bucu dan permukaan melengkung. Muka ialah permukaan bentuk. Tepi ialah tempat dua muka bertemu, manakala bucu ialah tempat beberapa tepi bertemu. Kubus dan kuboid masing-masing mempunyai enam muka, dua belas tepi dan lapan bucu. Silinder mempunyai dua muka rata dan satu permukaan melengkung; dua tepi melengkungnya bertemu dengan tapak dan penutup bulat. Kon mempunyai satu tapak rata, satu permukaan melengkung, satu tepi melengkung dan satu puncak. Sfera hanya mempunyai permukaan melengkung serta tidak mempunyai tepi atau bucu. Menunjuk setiap bahagian semasa mengira membantu kita mengira dengan tepat.",
      stepsTitle: "Cara memerhatikan ciri bentuk",
      steps: ["Jejaki permukaan dan bezakan muka rata daripada permukaan melengkung.", "Cari garisan tempat dua muka bertemu; garisan itu ialah tepi.", "Cari bucu tempat beberapa tepi bertemu.", "Kira mengikut urutan supaya tiada bahagian tertinggal atau dikira dua kali.", "Bandingkan kiraan untuk melihat persamaan dan perbezaan."],
      quote: "Muka ialah permukaan, tepi ialah pertemuan muka, dan bucu ialah tempat tepi bertemu.",
      visualLabel: "Perhatikan muka rata, tepi dan bucu pada model yang bergerak",
      activityTitle: "Permainan: Detektif Ciri Bentuk",
      activityDescription: "Pilih bentuk dan perhatikan cirinya. Cari petunjuk muka rata, tepi melengkung atau bucu.",
      activityPrompt: "Bentuk manakah yang sepadan dengan petunjuk?",
      playground: { kind: "solid", title: "Makmal Muka dan Tepi", description: "Pilih model dan perhatikan muka rata, permukaan melengkung, tepi dan bucunya." },
      examples: [
        { difficulty: "easy", title: "Bucu pada kubus", question: "Berapakah bilangan bucu pada kubus?", explanation: "Kubus mempunyai empat bucu di bahagian atas dan empat di bahagian bawah. Jumlahnya lapan bucu.", answer: "8 bucu", choices: ["6 bucu", "8 bucu", "12 bucu"], model: { kind: "solid", shape: "cube" } },
        { difficulty: "easy", title: "Muka pada kuboid", question: "Berapakah bilangan muka pada kuboid?", explanation: "Kuboid mempunyai muka atas, bawah, depan, belakang, kiri dan kanan. Jumlahnya enam muka.", answer: "6 muka", choices: ["4 muka", "6 muka", "8 muka"], model: { kind: "solid", shape: "cuboid" } },
        { difficulty: "medium", title: "Permukaan sfera", question: "Adakah sfera mempunyai muka rata dan bucu?", explanation: "Permukaan sfera melengkung sepenuhnya. Sfera tidak mempunyai muka rata dan tidak mempunyai bucu.", answer: "Tidak; permukaannya melengkung dan tiada bucu", choices: ["Ya, 6 muka rata", "Tidak; permukaannya melengkung dan tiada bucu", "Ya, 1 muka rata dan 1 bucu"], model: { kind: "solid", shape: "sphere" } },
        { difficulty: "medium", title: "Tepi silinder", question: "Berapakah tepi melengkung pada tempat muka rata silinder bertemu permukaan melengkung?", explanation: "Silinder mempunyai satu bulatan di bahagian atas dan satu di bahagian bawah. Kedua-duanya membentuk dua tepi melengkung.", answer: "2 tepi melengkung", choices: ["1 tepi melengkung", "2 tepi melengkung", "3 tepi melengkung"], model: { kind: "solid", shape: "cylinder" } },
        { difficulty: "hard", title: "Puncak kon", question: "Kon mempunyai satu tapak bulat. Berapakah puncak yang dimilikinya?", explanation: "Sisi condong kon bertemu pada satu hujung. Hujung itu ialah satu puncak.", answer: "1 puncak", choices: ["0 puncak", "1 puncak", "2 puncak"], model: { kind: "solid", shape: "cone" } },
      ],
    },
    "k2-collect-display-data": {
      title: "Mengumpul dan Mempersembahkan Data",
      subtitle: "Jalankan tinjauan kelas, kira jawapan, kemudian susun hasilnya dalam jadual dan piktogram.",
      highlightTerm: "Data",
      summary: "ialah kumpulan maklumat yang dikumpulkan melalui pemerhatian atau soalan. Untuk mengumpulkan data mudah, tentukan satu soalan, sediakan pilihan jawapan yang jelas dan catat setiap pilihan sekali sahaja. Tanda turus membantu kita mengira dengan teratur; apabila jawapan baharu diterima, tambah satu tanda pada kumpulan yang sesuai. Selepas semua jawapan dikumpulkan, kira tanda untuk mendapatkan jumlah. Jadual menyusun nama kumpulan dan jumlahnya dalam baris serta lajur. Piktogram menggunakan gambar atau simbol untuk menunjukkan jumlah supaya data mudah dibaca. Jangan lupa meletakkan tajuk dan menerangkan maksud setiap gambar.",
      stepsTitle: "Cara mengumpul dan mempersembahkan data",
      steps: ["Tentukan soalan, contohnya buah yang paling digemari.", "Sediakan pilihan jawapan yang jelas dan mudah difahami.", "Catat setiap jawapan dengan satu tanda turus pada kumpulan yang sesuai.", "Kira tanda dan tulis jumlah setiap kumpulan dalam jadual.", "Bina piktogram dan terangkan maksud satu gambar."],
      quote: "Catat setiap jawapan tepat sekali, kemudian semak jumlah semua jawapan.",
      visualLabel: "Jadual dan piktogram buah kegemaran rakan-rakan",
      activityTitle: "Permainan: Tinjauan Buah",
      activityDescription: "Pilih buah kegemaran untuk menambah satu undi. Lihat tanda turus, jadual dan piktogram berubah bersama-sama.",
      activityPrompt: "Pilih satu buah untuk menambah jawapan dalam tinjauan.",
      playground: { kind: "collect", title: "Kumpulkan Undi Kelas", description: "Tekan pilihan buah. Setiap tekanan menambah satu jawapan pada jadual dan piktogram." },
      examples: [
        { difficulty: "easy", title: "Satu jawapan, satu turus", question: "Tiga orang memilih epal dan dua orang memilih pisang. Berapa orang memilih pisang?", explanation: "Lihat baris pisang dalam data. Jumlahnya dua orang, jadi terdapat dua tanda turus.", answer: "2 orang", choices: ["2 orang", "3 orang", "5 orang"], model: { kind: "chart", title: "Buah kegemaran", labels: ["Epal", "Pisang"], values: [3, 2], symbol: "⭐" } },
        { difficulty: "easy", title: "Menambah satu undi", question: "Terdapat 4 undi untuk oren. Seorang rakan baharu memilih oren. Berapakah undi sekarang?", explanation: "Tambah satu undi baharu kepada empat undi yang sedia ada: 4 kemudian 5. Kini ada lima undi.", answer: "5 undi", choices: ["3 undi", "4 undi", "5 undi"], model: { kind: "chart", title: "Pilihan buah", labels: ["Oren", "Epal"], values: [4, 2], symbol: "⭐" } },
        { difficulty: "medium", title: "Jumlah semua jawapan", question: "Dua orang memilih epal, tiga memilih pisang dan seorang memilih oren. Berapakah jumlah jawapan?", explanation: "Gabungkan semua kumpulan: 2 + 3 + 1 = 6. Jadi terdapat enam jawapan.", answer: "6 jawapan", choices: ["5 jawapan", "6 jawapan", "7 jawapan"], model: { kind: "chart", title: "Pilihan buah", labels: ["Epal", "Pisang", "Oren"], values: [2, 3, 1], symbol: "⭐" } },
        { difficulty: "hard", title: "Turus dan jadual", question: "Mengapakah setiap jawapan perlu dicatat sekali sahaja dengan tanda turus?", explanation: "Jika jawapan yang sama dicatat dua kali, jumlahnya lebih besar daripada data sebenar. Satu jawapan sepatutnya mempunyai satu tanda turus.", answer: "Supaya jumlah data tepat", choices: ["Supaya jumlah data tepat", "Supaya setiap kumpulan sama banyak", "Supaya jadual tidak perlu tajuk"], model: { kind: "chart", title: "Tinjauan kelas", labels: ["Epal", "Pisang", "Anggur"], values: [3, 2, 4], symbol: "⭐" } },
      ],
    },
    "k2-read-data": {
      title: "Membaca Data dan Latihan",
      subtitle: "Gunakan jadual dan piktogram untuk mencari jumlah terbanyak, tersedikit dan beza.",
      highlightTerm: "Membaca data",
      summary: "bermaksud mencari maklumat daripada tajuk, nama kumpulan dan jumlah yang dicatat. Mula-mula baca tajuk supaya kita tahu perkara yang dibandingkan. Kemudian padankan nama kumpulan dengan nombor pada jadual atau kira gambarnya dalam piktogram. Kumpulan dengan jumlah terbesar ialah yang terbanyak; jumlah paling kecil ialah yang tersedikit. Untuk mencari beza, bandingkan dua jumlah dan kira jarak antaranya. Jika satu gambar mewakili satu objek atau satu undi, kira gambar satu demi satu. Sentiasa semak petunjuk simbol sebelum menjawab kerana satu simbol mungkin mewakili lebih daripada satu.",
      stepsTitle: "Cara membaca jadual dan piktogram",
      steps: ["Baca tajuk untuk mengetahui topik data.", "Semak nama kumpulan dan nombor pada setiap baris atau lajur.", "Bagi piktogram, baca petunjuk untuk mengetahui maksud satu simbol.", "Bandingkan jumlah untuk menentukan yang terbanyak atau tersedikit.", "Untuk mencari beza, hitung jarak antara dua jumlah."],
      quote: "Baca tajuk dan petunjuk simbol dahulu supaya data difahami dengan betul.",
      visualLabel: "Piktogram aktiviti kegemaran dengan jumlah yang mudah dibandingkan",
      activityTitle: "Permainan: Pembaca Data Cilik",
      activityDescription: "Ubah ketinggian setiap bar dan perhatikan jumlah simbol dalam piktogram berubah.",
      activityPrompt: "Jawab soalan dengan membaca data dalam gambar.",
      playground: { kind: "chart", title: "Bina Piktogram", description: "Gunakan butang tambah dan tolak untuk mengubah bilangan simbol bagi setiap pilihan.", labels: ["Membaca", "Melukis", "Bermain"], values: [3, 2, 4], symbol: "⭐" },
      examples: [
        { difficulty: "easy", title: "Mencari pilihan terbanyak", question: "Epal mendapat 3 undi, pisang 5 undi dan oren 2 undi. Buah manakah paling banyak dipilih?", explanation: "Bandingkan 3, 5 dan 2. Jumlah terbesar ialah 5, iaitu undi untuk pisang.", answer: "Pisang", choices: ["Epal", "Pisang", "Oren"], model: { kind: "chart", title: "Buah kegemaran", labels: ["Epal", "Pisang", "Oren"], values: [3, 5, 2], symbol: "⭐" } },
        { difficulty: "easy", title: "Mencari pilihan tersedikit", question: "Empat orang memilih membaca, 2 memilih melukis dan 3 memilih bermain. Pilihan manakah paling sedikit?", explanation: "Jumlah paling kecil antara 4, 2 dan 3 ialah 2. Melukis merupakan pilihan paling sedikit.", answer: "Melukis", choices: ["Membaca", "Melukis", "Bermain"], model: { kind: "chart", title: "Aktiviti selepas sekolah", labels: ["Membaca", "Melukis", "Bermain"], values: [4, 2, 3], symbol: "⭐" } },
        { difficulty: "medium", title: "Mencari beza", question: "Epal mendapat 6 undi dan oren mendapat 4 undi. Berapakah beza undi?", explanation: "Tolak jumlah yang lebih kecil daripada jumlah yang lebih besar: 6 - 4 = 2. Beza ialah dua undi.", answer: "2 undi", choices: ["1 undi", "2 undi", "10 undi"], model: { kind: "chart", title: "Undi buah", labels: ["Epal", "Oren"], values: [6, 4], symbol: "⭐" } },
        { difficulty: "medium", title: "Menjumlahkan semua data", question: "Piktogram menunjukkan 2 bintang untuk membaca, 3 untuk melukis dan 2 untuk bermain. Jika satu bintang mewakili seorang kanak-kanak, berapakah jumlah semuanya?", explanation: "Kira semua bintang: 2 + 3 + 2 = 7. Jumlahnya tujuh orang kanak-kanak.", answer: "7 orang", choices: ["5 orang", "7 orang", "8 orang"], model: { kind: "chart", title: "Aktiviti kegemaran", labels: ["Membaca", "Melukis", "Bermain"], values: [2, 3, 2], symbol: "⭐" } },
        { difficulty: "hard", title: "Memahami petunjuk simbol", question: "Piktogram mempunyai 4 gambar bintang. Petunjuknya: satu bintang mewakili 2 orang. Berapa orang yang diwakili?", explanation: "Setiap bintang mewakili dua orang. Empat kumpulan dua orang bersamaan 8 orang.", answer: "8 orang", choices: ["4 orang", "6 orang", "8 orang"], model: { kind: "chart", title: "Ahli kelab", labels: ["Kelab sains"], values: [4], symbol: "⭐", keyDescription: "Satu bintang mewakili 2 orang." } },
      ],
    },
  },
};

const ja: Translation = {
  common: {
    gradeLabel: "小学2年 · 立体図形とデータ",
    summaryTitle: "くわしいまとめ",
    tipLabel: "ポイント:",
    exampleTitle: "例題と解き方",
    questionLabel: "問題",
    explanationLabel: "順を追った説明",
    answerLabel: "答え",
    retry: "もう一度",
    nextChallenge: "次のチャレンジ",
    correct: "すごい！正解です。",
    incorrect: "おしいです。形やデータをよく見て、もう一度挑戦しましょう。",
    progressLabel: "正解数",
    difficulty: { easy: "基本", medium: "標準", hard: "発展" },
    shapeNames: { cube: "立方体", cuboid: "直方体", cylinder: "円柱", sphere: "球", cone: "円すい" },
    items: [
      { label: "りんご", emoji: "🍎" },
      { label: "バナナ", emoji: "🍌" },
      { label: "オレンジ", emoji: "🍊" },
      { label: "ぶどう", emoji: "🍇" },
    ],
    flatFaces: "平らな面",
    curvedSurfaces: "曲面",
    straightEdges: "まっすぐな辺",
    curvedEdges: "曲線のふち",
    corners: "頂点",
    canRoll: "転がる",
    canSlide: "すべる",
    addVote: "1票追加",
    removeVote: "1票減らす",
    reset: "やり直す",
    voteCount: "票の数",
    eachSymbol: "星1つは1票を表します。",
    chartIncrease: "1つ増やす",
    chartDecrease: "1つ減らす",
    categoryLabel: "項目",
    countLabel: "数",
    pictogramLabel: "絵グラフ",
    rotateLabel: "形を回す",
  },
  lessons: {
    "k2-solid-shapes": {
      title: "立体図形を知ろう",
      subtitle: "身の回りの物にかくれている、立体の形を見つけましょう。",
      highlightTerm: "立体図形",
      summary: "は、長さ・幅・高さのある三次元の形です。場所をとるので、手に持ったり、いろいろな向きから見たりできます。立方体の面は正方形で、直方体の面は長方形です。円柱には円の平らな面が2つと曲面が1つあります。球は全体が曲面で、円すいには円の底面と1つの頂点があります。身近な物に置きかえると、さいころは立方体、くつ箱は直方体、缶は円柱、おもちゃのボールは球、パーティーハットは円すいに似ています。",
      stepsTitle: "立体図形の見分け方",
      steps: ["物をいろいろな向きから見ます。立体には長さ・幅・高さがあります。", "平らな部分と曲がった部分を調べます。", "立方体や直方体の角、円すいの先のような点があるか見ます。", "底面を見ます。円柱には円が2つ、円すいには円が1つあります。", "特徴を、形の似た身近な物と比べます。"],
      quote: "立体の名前は、色ではなく面や表面の形で決まります。",
      visualLabel: "5つの立体が楽しく回る形のパレード",
      activityTitle: "ゲーム: 立体探検",
      activityDescription: "形を選んで模型を回し、知っている物と比べてみましょう。",
      activityPrompt: "いちばん合う答えを選びましょう。",
      playground: { kind: "solid", title: "立体スタジオ", description: "形をタップすると模型が見られます。回転ボタンで別の向きから観察しましょう。" },
      examples: [
        { difficulty: "easy", title: "カラフルなさいころ", question: "さいころには同じ大きさの正方形の面が6つあります。さいころに似た立体はどれですか。", explanation: "立方体には平らな面が6つあり、どの面も正方形です。そのため、さいころは立方体に似ています。", answer: "立方体", choices: ["立方体", "直方体", "球"], model: { kind: "solid", shape: "cube" } },
        { difficulty: "easy", title: "くつ箱", question: "くつ箱の面は長方形です。いちばん似ている立体はどれですか。", explanation: "直方体の平らな面は長方形です。くつ箱はふつう直方体に似ています。", answer: "直方体", choices: ["円柱", "直方体", "円すい"], model: { kind: "solid", shape: "cuboid" } },
        { difficulty: "medium", title: "おかしの缶", question: "缶には円の底面が2つあり、曲面が1つあります。どの立体ですか。", explanation: "円柱には平らな円の面が2つあり、その間を1つの曲面がつないでいます。", answer: "円柱", choices: ["球", "円柱", "立方体"], model: { kind: "solid", shape: "cylinder" } },
        { difficulty: "medium", title: "パーティーハット", question: "パーティーハットには丸い底面が1つと、とがった先が1つあります。どの立体ですか。", explanation: "円すいには円の底面と1つの頂点があります。パーティーハットは円すいに似ています。", answer: "円すい", choices: ["円すい", "円柱", "直方体"], model: { kind: "solid", shape: "cone" } },
        { difficulty: "hard", title: "角のない形", question: "おもちゃのボールはどの向きにも転がり、角がありません。どの立体にあてはまりますか。", explanation: "球の表面はすべて曲面です。平らな面、辺、頂点はありません。", answer: "球", choices: ["球", "円すい", "立方体"], model: { kind: "solid", shape: "sphere" } },
      ],
    },
    "k2-solid-features": {
      title: "立体図形の特徴",
      subtitle: "面・辺・頂点を数えて、立体の形を比べましょう。",
      highlightTerm: "立体図形の特徴",
      summary: "は、面・辺・頂点・曲面を調べると見分けられます。面は形の表面、辺は2つの面が交わるところ、頂点は辺が集まるところです。立方体と直方体は、それぞれ面が6つ、辺が12本、頂点が8つあります。円柱には平らな面が2つと曲面が1つあり、円の面と曲面が接する曲線のふちが2つあります。円すいには平らな底面が1つ、曲面が1つ、曲線のふちが1つ、先の頂点が1つあります。球は曲面だけで、辺や頂点はありません。指で一つずつ確かめると、正しく数えられます。",
      stepsTitle: "特徴を調べる手順",
      steps: ["表面をたどり、平らな面と曲面を見分けます。", "2つの面が交わる線を探します。これが辺です。", "いくつかの辺が集まる角を探します。これが頂点です。", "同じ部分を二度数えたり、数え忘れたりしないよう順に数えます。", "数を比べて、形の共通点と違いを見つけます。"],
      quote: "面は表面、辺は面が交わるところ、頂点は辺が集まるところです。",
      visualLabel: "動く模型で平らな面・辺・頂点を観察しよう",
      activityTitle: "ゲーム: 形の特徴を見つけよう",
      activityDescription: "形を選んで特徴を観察します。平らな面、曲線のふち、頂点を探しましょう。",
      activityPrompt: "ヒントに合う形はどれですか。",
      playground: { kind: "solid", title: "面と辺のラボ", description: "模型を選び、平らな面、曲面、辺、頂点を観察しましょう。" },
      examples: [
        { difficulty: "easy", title: "立方体の頂点", question: "立方体には頂点がいくつありますか。", explanation: "立方体には上に4つ、下に4つの頂点があります。合わせて8つです。", answer: "頂点が8つ", choices: ["頂点が6つ", "頂点が8つ", "頂点が12個"], model: { kind: "solid", shape: "cube" } },
        { difficulty: "easy", title: "直方体の面", question: "直方体には面がいくつありますか。", explanation: "上・下・前・後ろ・左・右に面があります。合わせて6つです。", answer: "面が6つ", choices: ["面が4つ", "面が6つ", "面が8つ"], model: { kind: "solid", shape: "cuboid" } },
        { difficulty: "medium", title: "球の表面", question: "球には平らな面や頂点がありますか。", explanation: "球の表面はすべて曲面です。平らな面も頂点もありません。", answer: "曲面だけで、頂点はない", choices: ["平らな面が6つ", "曲面だけで、頂点はない", "平らな面と頂点が1つずつ"], model: { kind: "solid", shape: "sphere" } },
        { difficulty: "medium", title: "円柱のふち", question: "円柱の平らな面と曲面が接する曲線のふちはいくつありますか。", explanation: "円柱には上に円が1つ、下に円が1つあります。曲線のふちは2つです。", answer: "曲線のふちが2つ", choices: ["曲線のふちが1つ", "曲線のふちが2つ", "曲線のふちが3つ"], model: { kind: "solid", shape: "cylinder" } },
        { difficulty: "hard", title: "円すいの頂点", question: "円すいには円の底面が1つあります。頂点はいくつありますか。", explanation: "円すいの斜めの面は1つの先に集まります。その先が頂点です。", answer: "頂点が1つ", choices: ["頂点が0個", "頂点が1つ", "頂点が2つ"], model: { kind: "solid", shape: "cone" } },
      ],
    },
    "k2-collect-display-data": {
      title: "データを集めて表そう",
      subtitle: "クラスでアンケートをして、答えを数え、表や絵グラフにまとめましょう。",
      highlightTerm: "データ",
      summary: "とは、観察したり質問したりして集めた情報です。簡単なデータを集めるには、質問を1つ決め、わかりやすい答えを用意し、それぞれの答えを1回ずつ記録します。正の字などの記録用の印を使うと、答えが来るたびに合うグループへ1つ記録できます。すべての答えを集めたら、印を数えて合計を出します。表はグループ名と数を行や列に整理します。絵グラフは絵や記号で数を表すので、データが読みやすくなります。タイトルをつけ、絵が何を表すかも説明しましょう。",
      stepsTitle: "データを集めて表す方法",
      steps: ["好きな果物など、調べる質問を決めます。", "わかりやすく、迷わない答えの選択肢を用意します。", "答えを1つ受け取るたびに、合うグループへ印を1つつけます。", "印を数え、各グループの合計を表に書きます。", "絵グラフを作り、絵1つが何を表すか説明します。"],
      quote: "答えは必ず1回だけ記録し、最後に全体の数を確かめましょう。",
      visualLabel: "みんなの好きな果物を表す表と絵グラフ",
      activityTitle: "ゲーム: 果物アンケート",
      activityDescription: "好きな果物を選ぶと1票追加されます。記録・表・絵グラフが一緒に変わります。",
      activityPrompt: "アンケートに答える果物を1つ選びましょう。",
      playground: { kind: "collect", title: "クラスの票を集めよう", description: "果物をタップすると、表と絵グラフに答えが1つ追加されます。" },
      examples: [
        { difficulty: "easy", title: "答え1つに印1つ", question: "りんごを選んだ子は3人、バナナを選んだ子は2人です。バナナを選んだ子は何人ですか。", explanation: "データのバナナの行を見ると、合計は2人です。バナナには印が2つあります。", answer: "2人", choices: ["2人", "3人", "5人"], model: { kind: "chart", title: "好きな果物", labels: ["りんご", "バナナ"], values: [3, 2], symbol: "⭐" } },
        { difficulty: "easy", title: "票を1つ追加", question: "オレンジには4票あります。新しい友だちもオレンジを選びました。今は何票ですか。", explanation: "すでにある4票に1票を追加します。4の次は5なので、今は5票です。", answer: "5票", choices: ["3票", "4票", "5票"], model: { kind: "chart", title: "果物の選択", labels: ["オレンジ", "りんご"], values: [4, 2], symbol: "⭐" } },
        { difficulty: "medium", title: "答えの合計", question: "りんごを選んだ子は2人、バナナは3人、オレンジは1人です。答えは全部でいくつですか。", explanation: "グループを合わせます。2 + 3 + 1 = 6なので、答えは全部で6つです。", answer: "答えは6つ", choices: ["答えは5つ", "答えは6つ", "答えは7つ"], model: { kind: "chart", title: "果物の選択", labels: ["りんご", "バナナ", "オレンジ"], values: [2, 3, 1], symbol: "⭐" } },
        { difficulty: "hard", title: "記録と表", question: "答え1つを印1つで記録するのはなぜですか。", explanation: "同じ答えを2回記録すると、本当のデータより合計が大きくなります。答え1つには印1つだけをつけます。", answer: "データの合計を正しくするため", choices: ["データの合計を正しくするため", "どのグループも同じ数にするため", "表のタイトルをなくすため"], model: { kind: "chart", title: "クラスアンケート", labels: ["りんご", "バナナ", "ぶどう"], values: [3, 2, 4], symbol: "⭐" } },
      ],
    },
    "k2-read-data": {
      title: "データを読んで練習しよう",
      subtitle: "表や絵グラフから、一番多い数・少ない数・差を見つけましょう。",
      highlightTerm: "データを読む",
      summary: "ときは、タイトル・グループ名・記録された数から情報を探します。まずタイトルを読んで、何を比べるデータなのかを確かめます。次に、表のグループ名と数字を合わせたり、絵グラフの絵を数えたりします。数が一番大きいグループが最も多く、一番小さいグループが最も少ないです。差を求めるときは、2つの数を比べて間の数を調べます。絵1つが物1つや1票を表す場合は、絵を1つずつ数えます。記号1つが複数を表すこともあるので、答える前に必ず凡例を確認しましょう。",
      stepsTitle: "表と絵グラフの読み方",
      steps: ["タイトルを読んでデータのテーマを知ります。", "各行や列のグループ名と数を確認します。", "絵グラフでは、記号1つの意味を凡例で確かめます。", "数を比べて、一番多いものや少ないものを見つけます。", "差を求めるときは、2つの数の間を数えます。"],
      quote: "データを正しく理解するため、最初にタイトルと凡例を読みましょう。",
      visualLabel: "数を比べやすい、好きな活動の絵グラフ",
      activityTitle: "ゲーム: データ読みとり名人",
      activityDescription: "棒の高さを変えて、絵グラフの記号の数が変わる様子を見ましょう。",
      activityPrompt: "絵のデータを読んで答えましょう。",
      playground: { kind: "chart", title: "絵グラフを作ろう", description: "プラスとマイナスのボタンで、それぞれの選択肢の記号の数を変えましょう。", labels: ["読書", "お絵かき", "遊び"], values: [3, 2, 4], symbol: "⭐" },
      examples: [
        { difficulty: "easy", title: "一番多い選択", question: "りんごは3票、バナナは5票、オレンジは2票です。一番多く選ばれた果物はどれですか。", explanation: "3、5、2を比べます。一番大きい数は5なので、バナナが一番多く選ばれています。", answer: "バナナ", choices: ["りんご", "バナナ", "オレンジ"], model: { kind: "chart", title: "好きな果物", labels: ["りんご", "バナナ", "オレンジ"], values: [3, 5, 2], symbol: "⭐" } },
        { difficulty: "easy", title: "一番少ない選択", question: "読書を選んだ子は4人、絵を描く子は2人、遊ぶ子は3人です。一番少ないのはどれですか。", explanation: "4、2、3の中で一番小さい数は2です。絵を描くことが一番少ない選択です。", answer: "絵を描く", choices: ["読書", "絵を描く", "遊ぶ"], model: { kind: "chart", title: "放課後の活動", labels: ["読書", "絵を描く", "遊ぶ"], values: [4, 2, 3], symbol: "⭐" } },
        { difficulty: "medium", title: "差を求める", question: "りんごは6票、オレンジは4票です。票の差はいくつですか。", explanation: "大きい数から小さい数を引きます。6 - 4 = 2なので、差は2票です。", answer: "2票", choices: ["1票", "2票", "10票"], model: { kind: "chart", title: "果物の票", labels: ["りんご", "オレンジ"], values: [6, 4], symbol: "⭐" } },
        { difficulty: "medium", title: "データの合計", question: "絵グラフでは、読書に星2つ、お絵かきに星3つ、遊びに星2つがあります。星1つが子ども1人を表すとき、全部で何人ですか。", explanation: "星を全部数えます。2 + 3 + 2 = 7なので、全部で7人です。", answer: "7人", choices: ["5人", "7人", "8人"], model: { kind: "chart", title: "好きな活動", labels: ["読書", "お絵かき", "遊び"], values: [2, 3, 2], symbol: "⭐" } },
        { difficulty: "hard", title: "凡例を理解する", question: "絵グラフには星が4つあります。凡例では星1つが子ども2人を表します。何人を表しますか。", explanation: "星1つは子ども2人です。2人ずつのグループが4つなので、8人です。", answer: "8人", choices: ["4人", "6人", "8人"], model: { kind: "chart", title: "クラブのメンバー", labels: ["科学クラブ"], values: [4], symbol: "⭐" } },
      ],
    },
  },
};

const zhCN: Translation = {
  common: {
    gradeLabel: "二年级 · 立体图形与数据",
    summaryTitle: "完整总结",
    tipLabel: "记住：",
    exampleTitle: "例题与讲解",
    questionLabel: "题目",
    explanationLabel: "分步讲解",
    answerLabel: "答案",
    retry: "再试一次",
    nextChallenge: "下一题",
    correct: "太棒了！答对了。",
    incorrect: "还不对。仔细观察图形或数据，再试一次。",
    progressLabel: "答对题数",
    difficulty: { easy: "简单", medium: "中等", hard: "困难" },
    shapeNames: { cube: "正方体", cuboid: "长方体", cylinder: "圆柱", sphere: "球体", cone: "圆锥" },
    items: [
      { label: "苹果", emoji: "🍎" },
      { label: "香蕉", emoji: "🍌" },
      { label: "橙子", emoji: "🍊" },
      { label: "葡萄", emoji: "🍇" },
    ],
    flatFaces: "平面",
    curvedSurfaces: "曲面",
    straightEdges: "直边",
    curvedEdges: "曲边",
    corners: "顶点",
    canRoll: "可以滚动",
    canSlide: "可以滑动",
    addVote: "增加一票",
    removeVote: "减少一票",
    reset: "重新开始",
    voteCount: "票数",
    eachSymbol: "每颗星星代表一票。",
    chartIncrease: "加一",
    chartDecrease: "减一",
    categoryLabel: "类别",
    countLabel: "数量",
    pictogramLabel: "象形图",
    rotateLabel: "旋转图形",
  },
  lessons: {
    "k2-solid-shapes": {
      title: "认识立体图形",
      subtitle: "一起寻找藏在身边物品中的三维形状吧。",
      highlightTerm: "立体图形",
      summary: "有长、宽、高三个方向的大小，会占据空间，因此可以拿在手里或从不同方向观察。正方体的面是正方形，长方体的面是长方形。圆柱有两个圆形平面和一个曲面。球体表面全是曲面，圆锥有一个圆形底面和一个顶点。生活中的物品可以帮助我们认识它们：骰子像正方体，鞋盒像长方体，罐子像圆柱，玩具球像球体，派对帽像圆锥。",
      stepsTitle: "认识立体图形的方法",
      steps: ["从不同方向观察物品；立体图形有长、宽、高。", "找一找平面和曲面。", "观察有没有角或尖尖的顶点，例如正方体、长方体和圆锥。", "观察底面：圆柱有两个圆形底面，圆锥有一个。", "把这些特点和形状相似的日常物品进行比较。"],
      quote: "立体图形的名称由它的面和表面特点决定，而不是由颜色决定。",
      visualLabel: "五种彩色立体图形正在旋转巡游",
      activityTitle: "游戏：立体图形探险",
      activityDescription: "选择一种形状，旋转模型，再想想它像哪种熟悉的物品。",
      activityPrompt: "选择最合适的答案。",
      playground: { kind: "solid", title: "3D形状工作室", description: "点击一种形状来观察模型。按旋转按钮，从另一个方向观察它。" },
      examples: [
        { difficulty: "easy", title: "彩色骰子", question: "骰子有六个大小相同的正方形面。哪种立体图形和骰子相似？", explanation: "正方体有六个平面，每个面都是正方形，所以骰子像正方体。", answer: "正方体", choices: ["正方体", "长方体", "球体"], model: { kind: "solid", shape: "cube" } },
        { difficulty: "easy", title: "鞋盒", question: "鞋盒的面是长方形。它最像哪种立体图形？", explanation: "长方体的平面是长方形，鞋盒通常像长方体。", answer: "长方体", choices: ["圆柱", "长方体", "圆锥"], model: { kind: "solid", shape: "cuboid" } },
        { difficulty: "medium", title: "饼干罐", question: "罐子有两个圆形底面和一个曲面。它是什么立体图形？", explanation: "圆柱有两个互相平行的圆形平面，还有一个连接它们的曲面。", answer: "圆柱", choices: ["球体", "圆柱", "正方体"], model: { kind: "solid", shape: "cylinder" } },
        { difficulty: "medium", title: "派对帽", question: "派对帽有一个圆形底面和一个尖尖的顶端。它是什么立体图形？", explanation: "圆锥有一个圆形底面和一个顶点，因此派对帽像圆锥。", answer: "圆锥", choices: ["圆锥", "圆柱", "长方体"], model: { kind: "solid", shape: "cone" } },
        { difficulty: "hard", title: "没有角的形状", question: "玩具球可以向各个方向滚动，而且没有角。它对应哪种立体图形？", explanation: "球体的表面全是曲面，没有平面、棱和顶点。", answer: "球体", choices: ["球体", "圆锥", "正方体"], model: { kind: "solid", shape: "sphere" } },
      ],
    },
    "k2-solid-features": {
      title: "立体图形的特征",
      subtitle: "数一数面、棱和顶点，比较不同的三维图形。",
      highlightTerm: "立体图形的特征",
      summary: "可以通过观察面、棱、顶点和曲面来辨认。面是图形的表面；棱是两个面相交的地方；顶点是几条棱相交的地方。正方体和长方体都有6个面、12条棱和8个顶点。圆柱有两个平面和一个曲面；平面与曲面相接的圆形边缘有两条。圆锥有一个平面底面、一个曲面、一条弯曲的边缘和一个顶点。球体只有曲面，没有棱和顶点。边指边数边点出来，可以数得更准确。",
      stepsTitle: "观察图形特征的方法",
      steps: ["沿着表面观察，区分平面和曲面。", "找两个面相交的线，这条线叫棱。", "找几条棱相交的角，这个位置是顶点。", "按照顺序数，避免漏数或重复数。", "比较数量，找出图形的相同点和不同点。"],
      quote: "面是表面，棱是面相交的地方，顶点是棱相交的地方。",
      visualLabel: "观察运动模型上的平面、棱和顶点",
      activityTitle: "游戏：图形特征侦探",
      activityDescription: "选择一种图形并观察它的特征，找出平面、曲边或顶点。",
      activityPrompt: "哪种图形符合提示？",
      playground: { kind: "solid", title: "面与棱实验室", description: "选择模型，观察它的平面、曲面、棱和顶点。" },
      examples: [
        { difficulty: "easy", title: "正方体的顶点", question: "正方体有多少个顶点？", explanation: "正方体上面有4个顶点，下面有4个顶点，一共有8个。", answer: "8个顶点", choices: ["6个顶点", "8个顶点", "12个顶点"], model: { kind: "solid", shape: "cube" } },
        { difficulty: "easy", title: "长方体的面", question: "长方体有多少个面？", explanation: "长方体有上、下、前、后、左、右六个面。", answer: "6个面", choices: ["4个面", "6个面", "8个面"], model: { kind: "solid", shape: "cuboid" } },
        { difficulty: "medium", title: "球体的表面", question: "球体有平面和顶点吗？", explanation: "球体的表面全是曲面，没有平面，也没有顶点。", answer: "没有平面和顶点，只有曲面", choices: ["有6个平面", "没有平面和顶点，只有曲面", "有1个平面和1个顶点"], model: { kind: "solid", shape: "sphere" } },
        { difficulty: "medium", title: "圆柱的曲边", question: "圆柱的平面与曲面相接，有几条圆形边缘？", explanation: "圆柱上面有一个圆，下面也有一个圆，因此有两条圆形边缘。", answer: "2条曲边", choices: ["1条曲边", "2条曲边", "3条曲边"], model: { kind: "solid", shape: "cylinder" } },
        { difficulty: "hard", title: "圆锥的顶点", question: "圆锥有一个圆形底面。它有几个顶点？", explanation: "圆锥的侧面在一个尖端相交，这个尖端就是一个顶点。", answer: "1个顶点", choices: ["0个顶点", "1个顶点", "2个顶点"], model: { kind: "solid", shape: "cone" } },
      ],
    },
    "k2-collect-display-data": {
      title: "收集和表示数据",
      subtitle: "做一次班级小调查，数一数答案，再用表格和象形图整理结果。",
      highlightTerm: "数据",
      summary: "是通过观察或提问收集到的信息。收集简单的数据时，先确定一个问题，准备清楚的选项，并且每个答案只记录一次。用划记可以帮助我们整齐地计数：每收到一个新答案，就在对应的小组中加一个记号。收集完所有答案后，数一数记号，得到每组的数量。表格把组名和数量整理到行和列中。象形图用图片或符号表示数量，让数据更容易读懂。别忘了写标题，并说明每个图代表什么。",
      stepsTitle: "收集和表示数据的方法",
      steps: ["确定调查的问题，例如大家最喜欢哪种水果。", "准备清楚、容易理解的答案选项。", "每收到一个答案，就在对应的小组记一个符号。", "数一数符号，把每组的总数写进表格。", "画象形图，并说明一个图表示什么。"],
      quote: "每个答案只记录一次，最后再检查所有数据的总数。",
      visualLabel: "同学们最喜欢的水果表格和象形图",
      activityTitle: "游戏：水果小调查",
      activityDescription: "选择喜欢的水果来增加一票，看看记号、表格和象形图一起变化。",
      activityPrompt: "选择一种水果，为调查增加一个答案。",
      playground: { kind: "collect", title: "收集班级投票", description: "点击水果。每点击一次，表格和象形图就增加一个答案。" },
      examples: [
        { difficulty: "easy", title: "一个答案，一个记号", question: "3个孩子选择苹果，2个孩子选择香蕉。选择香蕉的有多少人？", explanation: "看数据中的香蕉一行，数量是2个孩子，所以有两个记号。", answer: "2人", choices: ["2人", "3人", "5人"], model: { kind: "chart", title: "喜欢的水果", labels: ["苹果", "香蕉"], values: [3, 2], symbol: "⭐" } },
        { difficulty: "easy", title: "增加一票", question: "橙子有4票。新来的朋友也选择橙子，现在有多少票？", explanation: "在已有的4票上增加1票：4再数一个是5。现在有5票。", answer: "5票", choices: ["3票", "4票", "5票"], model: { kind: "chart", title: "水果选择", labels: ["橙子", "苹果"], values: [4, 2], symbol: "⭐" } },
        { difficulty: "medium", title: "答案总数", question: "2个孩子选择苹果，3个选择香蕉，1个选择橙子。一共有多少个答案？", explanation: "把各组数量加起来：2 + 3 + 1 = 6。一共有6个答案。", answer: "6个答案", choices: ["5个答案", "6个答案", "7个答案"], model: { kind: "chart", title: "水果选择", labels: ["苹果", "香蕉", "橙子"], values: [2, 3, 1], symbol: "⭐" } },
        { difficulty: "hard", title: "划记和表格", question: "为什么每个答案只能用一个划记记录一次？", explanation: "如果同一个答案被记录两次，总数就会比真实数据多。一个答案只能对应一个划记。", answer: "让数据总数准确", choices: ["让数据总数准确", "让每组数量相同", "让表格不需要标题"], model: { kind: "chart", title: "班级调查", labels: ["苹果", "香蕉", "葡萄"], values: [3, 2, 4], symbol: "⭐" } },
      ],
    },
    "k2-read-data": {
      title: "读数据和练习",
      subtitle: "从表格和象形图中找出最多、最少和数量差。",
      highlightTerm: "读数据",
      summary: "就是从标题、组名和记录的数量中寻找信息。先读标题，了解正在比较什么。然后把组名和表格中的数字对应起来，或者数一数象形图中的图片。数量最大的组是最多的，数量最小的组是最少的。求数量差时，比较两个数之间相差多少。如果一个图表示一个物品或一票，就一个一个地数。回答之前一定要查看符号说明，因为一个符号有时代表不止一个。",
      stepsTitle: "阅读表格和象形图的方法",
      steps: ["读标题，了解数据的主题。", "查看每行或每列的组名和数字。", "读象形图时，先看一个符号代表什么。", "比较数量，找出最多或最少的一组。", "求差时，计算两个数量之间相差多少。"],
      quote: "先读标题和符号说明，才能正确理解数据。",
      visualLabel: "容易比较数量的活动喜好象形图",
      activityTitle: "游戏：小小数据阅读员",
      activityDescription: "改变每根柱子的高度，看看象形图中的符号数量如何变化。",
      activityPrompt: "观察图中的数据并回答问题。",
      playground: { kind: "chart", title: "制作象形图", description: "使用加号和减号按钮，改变每个选项的符号数量。", labels: ["阅读", "画画", "玩耍"], values: [3, 2, 4], symbol: "⭐" },
      examples: [
        { difficulty: "easy", title: "找出最多的选择", question: "苹果有3票，香蕉有5票，橙子有2票。哪种水果被选得最多？", explanation: "比较3、5和2。最大的数量是5，所以香蕉的票数最多。", answer: "香蕉", choices: ["苹果", "香蕉", "橙子"], model: { kind: "chart", title: "喜欢的水果", labels: ["苹果", "香蕉", "橙子"], values: [3, 5, 2], symbol: "⭐" } },
        { difficulty: "easy", title: "找出最少的选择", question: "4个孩子选择阅读，2个选择画画，3个选择玩耍。哪项最少？", explanation: "4、2、3中最小的是2，所以画画是最少的选择。", answer: "画画", choices: ["阅读", "画画", "玩耍"], model: { kind: "chart", title: "放学后的活动", labels: ["阅读", "画画", "玩耍"], values: [4, 2, 3], symbol: "⭐" } },
        { difficulty: "medium", title: "求数量差", question: "苹果有6票，橙子有4票。两者相差多少票？", explanation: "用大数减去小数：6 - 4 = 2。相差2票。", answer: "2票", choices: ["1票", "2票", "10票"], model: { kind: "chart", title: "水果投票", labels: ["苹果", "橙子"], values: [6, 4], symbol: "⭐" } },
        { difficulty: "medium", title: "计算所有数据", question: "象形图中阅读有2颗星，画画有3颗星，玩耍有2颗星。如果一颗星代表一个孩子，一共有多少个孩子？", explanation: "把所有星星加起来：2 + 3 + 2 = 7。一共有7个孩子。", answer: "7人", choices: ["5人", "7人", "8人"], model: { kind: "chart", title: "喜欢的活动", labels: ["阅读", "画画", "玩耍"], values: [2, 3, 2], symbol: "⭐" } },
        { difficulty: "hard", title: "理解符号说明", question: "象形图有4颗星。说明写着：一颗星代表2个孩子。它代表多少个孩子？", explanation: "每颗星代表2个孩子。4组2个孩子一共是8个孩子。", answer: "8人", choices: ["4人", "6人", "8人"], model: { kind: "chart", title: "社团成员", labels: ["科学社团"], values: [4], symbol: "⭐", keyDescription: "一颗星代表2个孩子。" } },
      ],
    },
  },
};

const ru: Translation = {
  common: {
    gradeLabel: "2 КЛАСС · ОБЪЁМНЫЕ ФИГУРЫ И ДАННЫЕ",
    summaryTitle: "Подробный конспект",
    tipLabel: "Помни:",
    exampleTitle: "Примеры с решениями",
    questionLabel: "Задание",
    explanationLabel: "Решение по шагам",
    answerLabel: "Ответ",
    retry: "Попробовать ещё раз",
    nextChallenge: "Следующее задание",
    correct: "Отлично! Это правильный ответ.",
    incorrect: "Пока неверно. Рассмотри фигуру или данные и попробуй ещё раз.",
    progressLabel: "Правильных ответов",
    difficulty: { easy: "Лёгкий", medium: "Средний", hard: "Сложный" },
    shapeNames: { cube: "Куб", cuboid: "Прямоугольный параллелепипед", cylinder: "Цилиндр", sphere: "Шар", cone: "Конус" },
    items: [
      { label: "Яблоко", emoji: "🍎" },
      { label: "Банан", emoji: "🍌" },
      { label: "Апельсин", emoji: "🍊" },
      { label: "Виноград", emoji: "🍇" },
    ],
    flatFaces: "Плоские грани",
    curvedSurfaces: "Изогнутые поверхности",
    straightEdges: "Прямые рёбра",
    curvedEdges: "Изогнутые края",
    corners: "Вершины",
    canRoll: "Может катиться",
    canSlide: "Может скользить",
    addVote: "Добавить один голос",
    removeVote: "Убрать один голос",
    reset: "Начать заново",
    voteCount: "Количество голосов",
    eachSymbol: "Каждая звёздочка означает один голос.",
    chartIncrease: "Добавить один",
    chartDecrease: "Убрать один",
    categoryLabel: "Категория",
    countLabel: "Количество",
    pictogramLabel: "Пиктограмма",
    rotateLabel: "Повернуть фигуру",
  },
  lessons: {
    "k2-solid-shapes": {
      title: "Знакомство с объёмными фигурами",
      subtitle: "Найдём трёхмерные формы, которые прячутся среди окружающих нас предметов.",
      highlightTerm: "Объёмная фигура",
      summary: "имеет длину, ширину и высоту. Она занимает место, поэтому её можно взять в руки и рассмотреть с разных сторон. У куба грани квадратные, а у прямоугольного параллелепипеда — прямоугольные. У цилиндра две плоские круглые грани и одна изогнутая поверхность. Шар весь изогнутый, а у конуса есть круглое основание и одна вершина. Предметы вокруг помогают представить эти формы: игральная кость похожа на куб, коробка для обуви — на прямоугольный параллелепипед, банка — на цилиндр, игрушечный мяч — на шар, а праздничный колпак — на конус.",
      stepsTitle: "Как распознавать объёмные фигуры",
      steps: ["Рассмотри предмет с разных сторон: у объёмной фигуры есть длина, ширина и высота.", "Найди плоские и изогнутые части.", "Проверь, есть ли углы или острая вершина, как у куба или конуса.", "Посмотри на основание: у цилиндра два круга, а у конуса один.", "Сравни эти признаки со знакомыми предметами."],
      quote: "Название объёмной фигуры зависит от её граней и поверхности, а не от цвета предмета.",
      visualLabel: "Пять ярких объёмных фигур кружатся в весёлом параде",
      activityTitle: "Игра: исследуем объёмные фигуры",
      activityDescription: "Выбери фигуру, поверни модель и сравни её со знакомым предметом.",
      activityPrompt: "Выбери самый подходящий ответ.",
      playground: { kind: "solid", title: "Студия 3D-фигур", description: "Нажми на фигуру, чтобы увидеть модель. Поверни её и рассмотри с другой стороны." },
      examples: [
        { difficulty: "easy", title: "Цветной кубик", question: "У игрального кубика шесть одинаковых квадратных граней. На какую объёмную фигуру он похож?", explanation: "У куба шесть плоских граней, и каждая из них — квадрат. Поэтому игральная кость похожа на куб.", answer: "Куб", choices: ["Куб", "Прямоугольный параллелепипед", "Шар"], model: { kind: "solid", shape: "cube" } },
        { difficulty: "easy", title: "Коробка для обуви", question: "У коробки для обуви грани прямоугольные. На какую объёмную фигуру она больше всего похожа?", explanation: "У прямоугольного параллелепипеда плоские грани имеют форму прямоугольников. Коробка для обуви обычно похожа на него.", answer: "Прямоугольный параллелепипед", choices: ["Цилиндр", "Прямоугольный параллелепипед", "Конус"], model: { kind: "solid", shape: "cuboid" } },
        { difficulty: "medium", title: "Банка с печеньем", question: "У банки два круглых основания и одна изогнутая поверхность. Какая это фигура?", explanation: "У цилиндра две параллельные плоские круглые грани и одна изогнутая поверхность между ними.", answer: "Цилиндр", choices: ["Шар", "Цилиндр", "Куб"], model: { kind: "solid", shape: "cylinder" } },
        { difficulty: "medium", title: "Праздничный колпак", question: "У праздничного колпака одно круглое основание и один острый конец. Какая это фигура?", explanation: "У конуса круглое основание и одна вершина. Поэтому колпак похож на конус.", answer: "Конус", choices: ["Конус", "Цилиндр", "Прямоугольный параллелепипед"], model: { kind: "solid", shape: "cone" } },
        { difficulty: "hard", title: "Фигура без углов", question: "Игрушечный мяч катится в разные стороны и не имеет углов. Какая фигура ему соответствует?", explanation: "Поверхность шара изогнута целиком. У него нет плоских граней, рёбер и вершин.", answer: "Шар", choices: ["Шар", "Конус", "Куб"], model: { kind: "solid", shape: "sphere" } },
      ],
    },
    "k2-solid-features": {
      title: "Признаки объёмных фигур",
      subtitle: "Посчитай грани, рёбра и вершины, чтобы сравнить трёхмерные фигуры.",
      highlightTerm: "Признаки объёмных фигур",
      summary: "можно распознать по граням, рёбрам, вершинам и изогнутым поверхностям. Грань — это поверхность фигуры. Ребро — место, где встречаются две грани, а вершина — место, где встречаются несколько рёбер. У куба и прямоугольного параллелепипеда по шесть граней, двенадцать рёбер и восемь вершин. У цилиндра две плоские грани и одна изогнутая поверхность; две изогнутые границы соединяют круглые основания с поверхностью. У конуса одно плоское основание, одна изогнутая поверхность, одна изогнутая граница и одна вершина. У шара только изогнутая поверхность, без рёбер и вершин. Если указывать на части по очереди, считать будет проще.",
      stepsTitle: "Как изучать признаки фигуры",
      steps: ["Проследи за поверхностью и отличи плоские грани от изогнутых.", "Найди линию, где встречаются две грани: это ребро.", "Найди угол, где сходятся несколько рёбер: это вершина.", "Считай по порядку, не пропуская части и не считая их дважды.", "Сравни результаты и найди сходства и различия."],
      quote: "Грань — поверхность, ребро — место встречи граней, а вершина — место встречи рёбер.",
      visualLabel: "Рассмотри плоские грани, рёбра и вершины на движущихся моделях",
      activityTitle: "Игра: детектив признаков",
      activityDescription: "Выбери фигуру и рассмотри её признаки. Найди плоские грани, изогнутые края или вершины.",
      activityPrompt: "Какая фигура подходит под подсказку?",
      playground: { kind: "solid", title: "Лаборатория граней и рёбер", description: "Выбери модель и рассмотри её плоские грани, изогнутые поверхности, рёбра и вершины." },
      examples: [
        { difficulty: "easy", title: "Вершины куба", question: "Сколько вершин у куба?", explanation: "У куба четыре вершины сверху и четыре снизу. Всего восемь вершин.", answer: "8 вершин", choices: ["6 вершин", "8 вершин", "12 вершин"], model: { kind: "solid", shape: "cube" } },
        { difficulty: "easy", title: "Грани параллелепипеда", question: "Сколько граней у прямоугольного параллелепипеда?", explanation: "У него есть верхняя, нижняя, передняя, задняя, левая и правая грани. Всего шесть.", answer: "6 граней", choices: ["4 грани", "6 граней", "8 граней"], model: { kind: "solid", shape: "cuboid" } },
        { difficulty: "medium", title: "Поверхность шара", question: "Есть ли у шара плоские грани и вершины?", explanation: "Поверхность шара изогнута целиком. У него нет плоских граней и вершин.", answer: "Нет, поверхность изогнута и вершин нет", choices: ["Да, 6 плоских граней", "Нет, поверхность изогнута и вершин нет", "Да, 1 грань и 1 вершина"], model: { kind: "solid", shape: "sphere" } },
        { difficulty: "medium", title: "Края цилиндра", question: "Сколько изогнутых границ находится там, где плоские грани цилиндра встречаются с изогнутой поверхностью?", explanation: "У цилиндра один круг сверху и один снизу. Это две изогнутые границы.", answer: "2 изогнутые границы", choices: ["1 изогнутая граница", "2 изогнутые границы", "3 изогнутые границы"], model: { kind: "solid", shape: "cylinder" } },
        { difficulty: "hard", title: "Вершина конуса", question: "У конуса одно круглое основание. Сколько у него вершин?", explanation: "Наклонные стороны конуса сходятся в одном конце. Это одна вершина.", answer: "1 вершина", choices: ["0 вершин", "1 вершина", "2 вершины"], model: { kind: "solid", shape: "cone" } },
      ],
    },
    "k2-collect-display-data": {
      title: "Собираем и представляем данные",
      subtitle: "Проведи опрос в классе, посчитай ответы и оформи результаты в таблице и пиктограмме.",
      highlightTerm: "Данные",
      summary: "— это сведения, полученные при наблюдении или с помощью вопроса. Чтобы собрать простые данные, задай один вопрос, подготовь понятные варианты и запиши каждый ответ только один раз. Для подсчёта удобно ставить отметки: с каждым новым ответом добавляй одну отметку в нужную группу. Когда все ответы собраны, посчитай отметки и найди количество в каждой группе. Таблица размещает названия групп и числа по строкам и столбцам. В пиктограмме количество показывают рисунки или символы, поэтому данные легко читать. Не забудь написать заголовок и объяснить, что означает каждый рисунок.",
      stepsTitle: "Как собирать и представлять данные",
      steps: ["Выбери вопрос, например о любимом фрукте.", "Подготовь понятные варианты ответа.", "Записывай каждый ответ одной отметкой в подходящей группе.", "Посчитай отметки и занеси количество в таблицу.", "Составь пиктограмму и объясни значение одного рисунка."],
      quote: "Записывай каждый ответ ровно один раз, а затем проверь общее количество.",
      visualLabel: "Таблица и пиктограмма любимых фруктов одноклассников",
      activityTitle: "Игра: опрос о фруктах",
      activityDescription: "Выбери любимый фрукт, чтобы добавить один голос. Отметки, таблица и пиктограмма изменятся вместе.",
      activityPrompt: "Выбери фрукт, чтобы добавить ответ в опрос.",
      playground: { kind: "collect", title: "Собираем голоса класса", description: "Нажми на фрукт. Каждый щелчок добавит ответ в таблицу и пиктограмму." },
      examples: [
        { difficulty: "easy", title: "Один ответ — одна отметка", question: "Трое детей выбрали яблоки, а двое — бананы. Сколько детей выбрали бананы?", explanation: "Посмотри на строку с бананами. В ней два ответа, значит, есть две отметки.", answer: "2 ребёнка", choices: ["2 ребёнка", "3 ребёнка", "5 детей"], model: { kind: "chart", title: "Любимые фрукты", labels: ["Яблоки", "Бананы"], values: [3, 2], symbol: "⭐" } },
        { difficulty: "easy", title: "Добавляем голос", question: "За апельсины отдано 4 голоса. Новый друг тоже выбрал апельсины. Сколько голосов теперь?", explanation: "Добавь один голос к четырём: после 4 идёт 5. Теперь пять голосов.", answer: "5 голосов", choices: ["3 голоса", "4 голоса", "5 голосов"], model: { kind: "chart", title: "Выбор фруктов", labels: ["Апельсины", "Яблоки"], values: [4, 2], symbol: "⭐" } },
        { difficulty: "medium", title: "Общее число ответов", question: "Двое выбрали яблоки, трое — бананы, а один — апельсин. Сколько всего ответов?", explanation: "Сложи количество в группах: 2 + 3 + 1 = 6. Всего шесть ответов.", answer: "6 ответов", choices: ["5 ответов", "6 ответов", "7 ответов"], model: { kind: "chart", title: "Выбор фруктов", labels: ["Яблоки", "Бананы", "Апельсины"], values: [2, 3, 1], symbol: "⭐" } },
        { difficulty: "hard", title: "Отметки и таблица", question: "Почему каждый ответ нужно отмечать только один раз?", explanation: "Если один ответ записать дважды, количество окажется больше настоящего. Одному ответу должна соответствовать одна отметка.", answer: "Чтобы общее количество было точным", choices: ["Чтобы общее количество было точным", "Чтобы во всех группах было поровну", "Чтобы таблице не нужен был заголовок"], model: { kind: "chart", title: "Опрос класса", labels: ["Яблоки", "Бананы", "Виноград"], values: [3, 2, 4], symbol: "⭐" } },
      ],
    },
    "k2-read-data": {
      title: "Читаем данные и тренируемся",
      subtitle: "По таблице и пиктограмме найди наибольшее, наименьшее количество и разницу.",
      highlightTerm: "Чтение данных",
      summary: "помогает находить сведения в заголовке, названиях групп и записанных количествах. Сначала прочитай заголовок, чтобы понять, что сравнивают. Затем сопоставь название группы с числом в таблице или посчитай рисунки в пиктограмме. В группе с наибольшим количеством больше всего, а с наименьшим — меньше всего. Чтобы найти разницу, сравни два числа и посчитай расстояние между ними. Если один рисунок означает один предмет или один голос, считай рисунки по одному. Перед ответом обязательно проверь условное обозначение: один символ может означать больше одного.",
      stepsTitle: "Как читать таблицу и пиктограмму",
      steps: ["Прочитай заголовок и узнай тему данных.", "Проверь названия групп и числа в строках или столбцах.", "В пиктограмме посмотри, что означает один символ.", "Сравни количества, чтобы найти наибольшее или наименьшее.", "Чтобы найти разницу, вычисли расстояние между двумя числами."],
      quote: "Сначала прочитай заголовок и условные обозначения, чтобы правильно понять данные.",
      visualLabel: "Пиктограмма любимых занятий, в которой легко сравнивать числа",
      activityTitle: "Игра: юный читатель данных",
      activityDescription: "Меняй высоту столбцов и наблюдай, как меняется количество символов в пиктограмме.",
      activityPrompt: "Ответь на вопрос, прочитав данные на рисунке.",
      playground: { kind: "chart", title: "Составь пиктограмму", description: "Кнопками плюс и минус меняй количество символов для каждого занятия.", labels: ["Чтение", "Рисование", "Игры"], values: [3, 2, 4], symbol: "⭐" },
      examples: [
        { difficulty: "easy", title: "Самый популярный выбор", question: "За яблоки отдали 3 голоса, за бананы — 5, за апельсины — 2. Какой фрукт выбрали чаще всего?", explanation: "Сравни 3, 5 и 2. Наибольшее число — 5, столько голосов у бананов.", answer: "Бананы", choices: ["Яблоки", "Бананы", "Апельсины"], model: { kind: "chart", title: "Любимые фрукты", labels: ["Яблоки", "Бананы", "Апельсины"], values: [3, 5, 2], symbol: "⭐" } },
        { difficulty: "easy", title: "Самый редкий выбор", question: "Четверо выбрали чтение, двое — рисование, трое — игры. Какое занятие выбрали реже всего?", explanation: "Наименьшее число среди 4, 2 и 3 — это 2. Реже всего выбрали рисование.", answer: "Рисование", choices: ["Чтение", "Рисование", "Игры"], model: { kind: "chart", title: "Занятия после школы", labels: ["Чтение", "Рисование", "Игры"], values: [4, 2, 3], symbol: "⭐" } },
        { difficulty: "medium", title: "Находим разницу", question: "За яблоки отдали 6 голосов, за апельсины — 4. Какова разница?", explanation: "Вычти меньшее число из большего: 6 - 4 = 2. Разница — два голоса.", answer: "2 голоса", choices: ["1 голос", "2 голоса", "10 голосов"], model: { kind: "chart", title: "Голоса за фрукты", labels: ["Яблоки", "Апельсины"], values: [6, 4], symbol: "⭐" } },
        { difficulty: "medium", title: "Считаем все данные", question: "В пиктограмме 2 звезды у чтения, 3 у рисования и 2 у игр. Одна звезда означает одного ребёнка. Сколько детей всего?", explanation: "Посчитай все звёзды: 2 + 3 + 2 = 7. Всего семь детей.", answer: "7 детей", choices: ["5 детей", "7 детей", "8 детей"], model: { kind: "chart", title: "Любимые занятия", labels: ["Чтение", "Рисование", "Игры"], values: [2, 3, 2], symbol: "⭐" } },
        { difficulty: "hard", title: "Понимаем условное обозначение", question: "В пиктограмме 4 звезды. По условию одна звезда означает 2 ребёнка. Сколько детей она обозначает?", explanation: "Одна звезда — это два ребёнка. Четыре группы по два — всего 8 детей.", answer: "8 детей", choices: ["4 ребёнка", "6 детей", "8 детей"], model: { kind: "chart", title: "Участники клуба", labels: ["Научный клуб"], values: [4], symbol: "⭐", keyDescription: "Одна звезда означает 2 ребёнка." } },
      ],
    },
  },
};

export const SD_GRADE_2_SOLID_DATA_TRANSLATIONS = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, Translation>;
