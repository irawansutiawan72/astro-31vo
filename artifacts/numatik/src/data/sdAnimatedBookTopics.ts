import type { Language } from "@/contexts/LanguageContext";
import { GRADE_3_LESSON_ID_GROUPS } from "@/data/sdKelas3Shared";
import { GRADE_4_LESSON_ID_GROUPS } from "@/data/sdKelas4";
import { GRADE_5_LESSON_ID_GROUPS } from "@/data/sdKelas5";
import { GRADE_6_LESSON_ID_GROUPS } from "@/data/sdKelas6";

export const SD_ANIMATED_BOOK_TOPIC_ROUTES: Record<string, string> = {
  "Membilang benda 1 sampai 5": "/buku-animasi-matematika/sd/membilang-benda-1-sampai-5",
  "Membilang benda 6 sampai 10": "/buku-animasi-matematika/sd/membilang-benda-6-sampai-10",
  "Membaca dan menulis lambang bilangan 1 sampai 10": "/buku-animasi-matematika/sd/membaca-menulis-lambang-bilangan-1-sampai-10",
  "Membandingkan banyak benda (lebih banyak, lebih sedikit, sama banyak)": "/buku-animasi-matematika/sd/membandingkan-banyak-benda",
  "Mengurutkan bilangan": "/buku-animasi-matematika/sd/mengurutkan-bilangan",
  "Membilang 11 sampai 15": "/buku-animasi-matematika/sd/membilang-11-sampai-15",
  "Membilang 16 sampai 20": "/buku-animasi-matematika/sd/membilang-16-sampai-20",
  "Membaca dan menulis lambang bilangan 11 sampai 20": "/buku-animasi-matematika/sd/membaca-menulis-lambang-bilangan-11-sampai-20",
  "Membandingkan dan mengurutkan bilangan sampai 20": "/buku-animasi-matematika/sd/membandingkan-mengurutkan-bilangan-sampai-20",
  "Konsep menjumlah (menggabung benda)": "/buku-animasi-matematika/sd/konsep-menjumlah-menggabung-benda",
  "Penjumlahan dengan gambar dan garis bilangan": "/buku-animasi-matematika/sd/penjumlahan-gambar-garis-bilangan",
  "Fakta dasar penjumlahan sampai 10": "/buku-animasi-matematika/sd/fakta-dasar-penjumlahan-sampai-10",
  "Konsep mengurang (mengambil dan memisah)": "/buku-animasi-matematika/sd/konsep-mengurang-mengambil-memisah",
  "Fakta dasar pengurangan sampai 10": "/buku-animasi-matematika/sd/fakta-dasar-pengurangan-sampai-10",
  "Cerita sederhana": "/buku-animasi-matematika/sd/cerita-sederhana-penjumlahan-pengurangan",
  "Penjumlahan tanpa menyimpan": "/buku-animasi-matematika/sd/penjumlahan-tanpa-menyimpan",
  "Penjumlahan dengan strategi (garis bilangan, pemecahan bilangan)": "/buku-animasi-matematika/sd/penjumlahan-dengan-strategi",
  "Pengurangan tanpa meminjam": "/buku-animasi-matematika/sd/pengurangan-tanpa-meminjam",
  "Pengurangan dengan strategi": "/buku-animasi-matematika/sd/pengurangan-dengan-strategi",
  "Soal cerita": "/buku-animasi-matematika/sd/soal-cerita-penjumlahan-pengurangan-sampai-20",
  "Membandingkan panjang dan pendek": "/buku-animasi-matematika/sd/membandingkan-panjang-pendek",
  "Mengukur dengan satuan tidak baku (jengkal, hasta, langkah)": "/buku-animasi-matematika/sd/mengukur-satuan-tidak-baku",
  "Mengukur dengan benda lain (pensil, klip)": "/buku-animasi-matematika/sd/mengukur-dengan-benda-lain",
  "Mengenal pola gambar dan warna": "/buku-animasi-matematika/sd/pola-gambar-warna",
  "Pola bilangan sederhana": "/buku-animasi-matematika/sd/pola-bilangan-sederhana",
  "Mengumpulkan dan membaca data dengan gambar": "/buku-animasi-matematika/sd/mengumpulkan-membaca-data-gambar",
  "Mengenal bangun datar (lingkaran, segitiga, persegi, persegi panjang)": "/buku-animasi-matematika/sd/mengenal-bangun-datar",
  "Ciri-ciri tiap bangun datar": "/buku-animasi-matematika/sd/ciri-ciri-bangun-datar",
  "Mengenal bangun ruang (kubus, balok, bola, tabung, kerucut)": "/buku-animasi-matematika/sd/mengenal-bangun-ruang",
  "Mengelompokkan benda berdasarkan bentuk": "/buku-animasi-matematika/sd/mengelompokkan-benda-berdasarkan-bentuk",
  "Membilang 21 sampai 50": "/buku-animasi-matematika/sd/membilang-21-sampai-50",
  "Membilang 51 sampai 100": "/buku-animasi-matematika/sd/membilang-51-sampai-100",
  "Membaca dan menulis bilangan sampai 100": "/buku-animasi-matematika/sd/membaca-menulis-bilangan-sampai-100",
  "Nilai tempat (puluhan dan satuan)": "/buku-animasi-matematika/sd/nilai-tempat-puluhan-satuan-sampai-100",
  "Membandingkan dan mengurutkan bilangan": "/buku-animasi-matematika/sd/membandingkan-mengurutkan-bilangan-sampai-100",
};

export const SD_GRADE_2_TOPIC_ROUTES: Record<number, readonly string[]> = {
  0: [
    "/buku-animasi-matematika/sd/kelas-2-membaca-menulis-sampai-100",
    "/buku-animasi-matematika/sd/kelas-2-nilai-tempat-sampai-100",
    "/buku-animasi-matematika/sd/kelas-2-membandingkan-sampai-100",
    "/buku-animasi-matematika/sd/kelas-2-mengurutkan-pola-sampai-100",
  ],
  1: [
    "/buku-animasi-matematika/sd/kelas-2-penjumlahan-tanpa-menyimpan",
    "/buku-animasi-matematika/sd/kelas-2-penjumlahan-dengan-menyimpan",
    "/buku-animasi-matematika/sd/kelas-2-pengurangan-tanpa-meminjam",
    "/buku-animasi-matematika/sd/kelas-2-pengurangan-dengan-meminjam",
    "/buku-animasi-matematika/sd/kelas-2-hubungan-penjumlahan-pengurangan",
  ],
  2: [
    "/buku-animasi-matematika/sd/kelas-2-membilang-membaca-menulis-sampai-1000",
    "/buku-animasi-matematika/sd/kelas-2-nilai-tempat-sampai-1000",
    "/buku-animasi-matematika/sd/kelas-2-membandingkan-mengurutkan-sampai-1000",
    "/buku-animasi-matematika/sd/kelas-2-penjumlahan-pengurangan-sederhana-sampai-1000",
  ],
  3: [
    "/buku-animasi-matematika/sd/kelas-2-mengenal-bangun-datar",
    "/buku-animasi-matematika/sd/kelas-2-ciri-bangun-datar",
    "/buku-animasi-matematika/sd/kelas-2-menyusun-membagi-bangun-datar",
  ],
  4: [
    "/buku-animasi-matematika/sd/kelas-2-perkalian-penjumlahan-berulang",
    "/buku-animasi-matematika/sd/kelas-2-perkalian-2-3",
    "/buku-animasi-matematika/sd/kelas-2-perkalian-4-5",
    "/buku-animasi-matematika/sd/kelas-2-perkalian-6-10",
    "/buku-animasi-matematika/sd/kelas-2-pembagian-sama-banyak",
    "/buku-animasi-matematika/sd/kelas-2-hubungan-perkalian-pembagian",
  ],
  5: [
    "/buku-animasi-matematika/sd/kelas-2-pengukuran-panjang-cm-m",
    "/buku-animasi-matematika/sd/kelas-2-perbandingan-estimasi-panjang",
    "/buku-animasi-matematika/sd/kelas-2-berat-satuan-tidak-baku",
    "/buku-animasi-matematika/sd/kelas-2-berat-kg-gram",
  ],
  6: [
    "/buku-animasi-matematika/sd/kelas-2-waktu-jam-penuh-setengah",
    "/buku-animasi-matematika/sd/kelas-2-waktu-membaca-menit",
    "/buku-animasi-matematika/sd/kelas-2-waktu-hari-minggu-bulan",
  ],
  7: [
    "/buku-animasi-matematika/sd/kelas-2-mengenal-bangun-ruang",
    "/buku-animasi-matematika/sd/kelas-2-ciri-bangun-ruang",
    "/buku-animasi-matematika/sd/kelas-2-mengumpulkan-menyajikan-data",
    "/buku-animasi-matematika/sd/kelas-2-membaca-data-latihan",
  ],
};

export const SD_GRADE_3_TOPIC_ROUTES = GRADE_3_LESSON_ID_GROUPS.map((lessonIds) =>
  lessonIds.map((lessonId) => `/buku-animasi-matematika/sd/kelas-3/${lessonId}`),
);

export const SD_GRADE_4_TOPIC_ROUTES = GRADE_4_LESSON_ID_GROUPS.map((lessonIds) =>
  lessonIds.map((lessonId) => `/buku-animasi-matematika/sd/kelas-4/${lessonId}`),
);

export const SD_GRADE_5_TOPIC_ROUTES = GRADE_5_LESSON_ID_GROUPS.map((lessonIds) =>
  lessonIds.map((lessonId) => `/buku-animasi-matematika/sd/kelas-5/${lessonId}`),
);

export const SD_GRADE_6_TOPIC_ROUTES = GRADE_6_LESSON_ID_GROUPS.map((lessonIds) =>
  lessonIds.map((lessonId) => `/buku-animasi-matematika/sd/kelas-6/${lessonId}`),
);

type SDChapter = {
  title: string;
  topics: string[];
};

const grade2Id: SDChapter[] = [
  {
    title: "Bilangan cacah sampai 100",
    topics: [
      "Membaca dan menulis bilangan sampai 100",
      "Nilai tempat (puluhan dan satuan)",
      "Membandingkan bilangan",
      "Mengurutkan bilangan dan pola bilangan",
    ],
  },
  {
    title: "Penjumlahan dan pengurangan sampai 100",
    topics: [
      "Penjumlahan tanpa menyimpan",
      "Penjumlahan dengan menyimpan (teknik bersusun)",
      "Pengurangan tanpa meminjam",
      "Pengurangan dengan meminjam (teknik bersusun)",
      "Hubungan penjumlahan dan pengurangan",
    ],
  },
  {
    title: "Bilangan cacah sampai 1.000",
    topics: [
      "Membilang, membaca, dan menulis bilangan sampai 1.000",
      "Nilai tempat (ratusan, puluhan, satuan)",
      "Membandingkan dan mengurutkan bilangan",
      "Penjumlahan dan pengurangan sederhana",
    ],
  },
  {
    title: "Bangun datar",
    topics: [
      "Mengenal bangun datar (segitiga, segiempat, lingkaran)",
      "Ciri-ciri sisi dan sudut",
      "Menyusun dan membagi bangun datar",
    ],
  },
  {
    title: "Perkalian dan pembagian",
    topics: [
      "Perkalian sebagai penjumlahan berulang",
      "Perkalian 2 dan 3",
      "Perkalian 4 dan 5",
      "Perkalian 6 sampai 10",
      "Konsep pembagian (membagi sama banyak)",
      "Hubungan perkalian dan pembagian",
    ],
  },
  {
    title: "Pengukuran panjang dan berat",
    topics: [
      "Mengukur panjang dengan satuan baku (cm dan m)",
      "Membandingkan dan mengestimasi panjang",
      "Mengukur berat dengan satuan tidak baku",
      "Mengukur berat dengan satuan baku (kg dan gram)",
    ],
  },
  {
    title: "Waktu",
    topics: [
      "Membaca jam (jam penuh dan setengah)",
      "Membaca jam (menit)",
      "Hari, minggu, dan bulan",
    ],
  },
  {
    title: "Bangun ruang dan data",
    topics: [
      "Mengenal bangun ruang (kubus, balok, tabung, bola, kerucut)",
      "Ciri-ciri bangun ruang",
      "Mengumpulkan data dan menyajikan dalam tabel/piktogram",
      "Membaca data dan latihan",
    ],
  },
];

const en: SDChapter[] = [
  {
    title: "Whole numbers to 100",
    topics: [
      "Reading and writing numbers to 100",
      "Place value (tens and ones)",
      "Comparing numbers",
      "Ordering numbers and number patterns",
    ],
  },
  {
    title: "Addition and subtraction to 100",
    topics: [
      "Addition without regrouping",
      "Addition with regrouping (column method)",
      "Subtraction without borrowing",
      "Subtraction with borrowing (column method)",
      "The relationship between addition and subtraction",
    ],
  },
  {
    title: "Whole numbers to 1,000",
    topics: [
      "Counting, reading, and writing numbers to 1,000",
      "Place value (hundreds, tens, and ones)",
      "Comparing and ordering numbers",
      "Simple addition and subtraction",
    ],
  },
  {
    title: "2D shapes",
    topics: [
      "Recognizing 2D shapes (triangles, quadrilaterals, and circles)",
      "Sides and corners",
      "Putting together and splitting 2D shapes",
    ],
  },
  {
    title: "Multiplication and division",
    topics: [
      "Multiplication as repeated addition",
      "Multiplication by 2 and 3",
      "Multiplication by 4 and 5",
      "Multiplication by 6 to 10",
      "Division as sharing equally",
      "The relationship between multiplication and division",
    ],
  },
  {
    title: "Measuring length and weight",
    topics: [
      "Measuring length with standard units (cm and m)",
      "Comparing and estimating length",
      "Measuring weight with non-standard units",
      "Measuring weight with standard units (kg and g)",
    ],
  },
  {
    title: "Time",
    topics: [
      "Reading a clock (o'clock and half past)",
      "Reading a clock (minutes)",
      "Days, weeks, and months",
    ],
  },
  {
    title: "3D shapes and data",
    topics: [
      "Recognizing 3D shapes (cubes, cuboids, cylinders, spheres, and cones)",
      "Features of 3D shapes",
      "Collecting data and showing it in tables or pictograms",
      "Reading data and practice",
    ],
  },
];

const msMY: SDChapter[] = [
  {
    title: "Nombor bulat hingga 100",
    topics: [
      "Membaca dan menulis nombor hingga 100",
      "Nilai tempat (puluh dan sa)",
      "Membandingkan nombor",
      "Menyusun nombor dan pola nombor",
    ],
  },
  {
    title: "Penambahan dan penolakan hingga 100",
    topics: [
      "Penambahan tanpa mengumpul semula",
      "Penambahan dengan mengumpul semula (kaedah bentuk lazim)",
      "Penolakan tanpa mengumpul semula",
      "Penolakan dengan mengumpul semula (kaedah bentuk lazim)",
      "Hubungan antara penambahan dengan penolakan",
    ],
  },
  {
    title: "Nombor bulat hingga 1,000",
    topics: [
      "Membilang, membaca dan menulis nombor hingga 1,000",
      "Nilai tempat (ratus, puluh dan sa)",
      "Membandingkan dan menyusun nombor",
      "Penambahan dan penolakan mudah",
    ],
  },
  {
    title: "Bentuk 2D",
    topics: [
      "Mengenal bentuk 2D (segi tiga, segi empat dan bulatan)",
      "Ciri sisi dan bucu",
      "Menyusun dan membahagikan bentuk 2D",
    ],
  },
  {
    title: "Pendaraban dan pembahagian",
    topics: [
      "Pendaraban sebagai penambahan berulang",
      "Pendaraban dengan 2 dan 3",
      "Pendaraban dengan 4 dan 5",
      "Pendaraban dengan 6 hingga 10",
      "Konsep pembahagian (membahagi sama rata)",
      "Hubungan antara pendaraban dengan pembahagian",
    ],
  },
  {
    title: "Pengukuran panjang dan berat",
    topics: [
      "Mengukur panjang dengan unit piawai (cm dan m)",
      "Membandingkan dan menganggar panjang",
      "Mengukur berat dengan unit bukan piawai",
      "Mengukur berat dengan unit piawai (kg dan g)",
    ],
  },
  {
    title: "Masa",
    topics: [
      "Membaca jam (tepat dan setengah)",
      "Membaca jam (minit)",
      "Hari, minggu dan bulan",
    ],
  },
  {
    title: "Bentuk 3D dan data",
    topics: [
      "Mengenal bentuk 3D (kubus, kuboid, silinder, sfera dan kon)",
      "Ciri-ciri bentuk 3D",
      "Mengumpul data dan menyajikannya dalam jadual/piktogram",
      "Membaca data dan latihan",
    ],
  },
];

const ja: SDChapter[] = [
  {
    title: "100までの整数",
    topics: [
      "100までの数の読み方と書き方",
      "位取り（十の位と一の位）",
      "数の大小を比べる",
      "数を並べる・数の規則",
    ],
  },
  {
    title: "100までのたし算とひき算",
    topics: [
      "くり上がりのないたし算",
      "くり上がりのあるたし算（筆算）",
      "くり下がりのないひき算",
      "くり下がりのあるひき算（筆算）",
      "たし算とひき算の関係",
    ],
  },
  {
    title: "1,000までの整数",
    topics: [
      "1,000までの数を数える・読む・書く",
      "位取り（百の位、十の位、一の位）",
      "数の大小を比べて順に並べる",
      "かんたんなたし算とひき算",
    ],
  },
  {
    title: "平面図形",
    topics: [
      "平面図形を知る（三角形、四角形、円）",
      "辺と角の特徴",
      "平面図形を組み合わせる・分ける",
    ],
  },
  {
    title: "かけ算とわり算",
    topics: [
      "くり返しのたし算としてのかけ算",
      "2と3の段",
      "4と5の段",
      "6から10の段",
      "同じ数ずつ分けるわり算",
      "かけ算とわり算の関係",
    ],
  },
  {
    title: "長さと重さのはかり方",
    topics: [
      "標準単位（cmとm）で長さをはかる",
      "長さを比べて見積もる",
      "標準でない単位で重さをはかる",
      "標準単位（kgとg）で重さをはかる",
    ],
  },
  {
    title: "時間",
    topics: [
      "時計の読み方（ちょうど・半）",
      "時計の読み方（分）",
      "日・週・月",
    ],
  },
  {
    title: "立体図形とデータ",
    topics: [
      "立体図形を知る（立方体、直方体、円柱、球、円すい）",
      "立体図形の特徴",
      "データを集めて表や絵グラフにする",
      "データを読み取る・練習",
    ],
  },
];

const zhCN: SDChapter[] = [
  {
    title: "100以内的整数",
    topics: [
      "读写100以内的数",
      "数位（十位和个位）",
      "比较数的大小",
      "排列数与数字规律",
    ],
  },
  {
    title: "100以内的加法和减法",
    topics: [
      "不进位加法",
      "进位加法（竖式）",
      "不退位减法",
      "退位减法（竖式）",
      "加法和减法的关系",
    ],
  },
  {
    title: "1,000以内的整数",
    topics: [
      "数、读、写1,000以内的数",
      "数位（百位、十位和个位）",
      "比较并排列数",
      "简单的加法和减法",
    ],
  },
  {
    title: "平面图形",
    topics: [
      "认识平面图形（三角形、四边形和圆）",
      "边和角的特点",
      "拼组和拆分平面图形",
    ],
  },
  {
    title: "乘法和除法",
    topics: [
      "把乘法看作连加",
      "2和3的乘法",
      "4和5的乘法",
      "6到10的乘法",
      "除法的概念（平均分）",
      "乘法和除法的关系",
    ],
  },
  {
    title: "长度和重量的测量",
    topics: [
      "用标准单位测量长度（cm和m）",
      "比较并估测长度",
      "用非标准单位测量重量",
      "用标准单位测量重量（kg和g）",
    ],
  },
  {
    title: "时间",
    topics: [
      "读钟表（整点和半点）",
      "读钟表（分钟）",
      "日、星期和月份",
    ],
  },
  {
    title: "立体图形和数据",
    topics: [
      "认识立体图形（正方体、长方体、圆柱、球和圆锥）",
      "立体图形的特点",
      "收集数据并用表格或象形图表示",
      "读数据与练习",
    ],
  },
];

const ru: SDChapter[] = [
  {
    title: "Целые числа до 100",
    topics: [
      "Чтение и запись чисел до 100",
      "Разрядный состав (десятки и единицы)",
      "Сравнение чисел",
      "Упорядочивание чисел и числовые закономерности",
    ],
  },
  {
    title: "Сложение и вычитание до 100",
    topics: [
      "Сложение без перехода через разряд",
      "Сложение с переходом через разряд (столбиком)",
      "Вычитание без перехода через разряд",
      "Вычитание с переходом через разряд (столбиком)",
      "Связь сложения и вычитания",
    ],
  },
  {
    title: "Целые числа до 1 000",
    topics: [
      "Счёт, чтение и запись чисел до 1 000",
      "Разрядный состав (сотни, десятки и единицы)",
      "Сравнение и упорядочивание чисел",
      "Простое сложение и вычитание",
    ],
  },
  {
    title: "Плоские фигуры",
    topics: [
      "Знакомство с плоскими фигурами (треугольник, четырёхугольник, круг)",
      "Стороны и углы",
      "Составление и разделение плоских фигур",
    ],
  },
  {
    title: "Умножение и деление",
    topics: [
      "Умножение как повторное сложение",
      "Умножение на 2 и 3",
      "Умножение на 4 и 5",
      "Умножение на 6–10",
      "Деление поровну",
      "Связь умножения и деления",
    ],
  },
  {
    title: "Измерение длины и массы",
    topics: [
      "Измерение длины стандартными единицами (см и м)",
      "Сравнение и оценка длины",
      "Измерение массы нестандартными единицами",
      "Измерение массы стандартными единицами (кг и г)",
    ],
  },
  {
    title: "Время",
    topics: [
      "Чтение часов (ровный час и половина)",
      "Чтение часов (минуты)",
      "Дни, недели и месяцы",
    ],
  },
  {
    title: "Объёмные фигуры и данные",
    topics: [
      "Знакомство с объёмными фигурами (куб, прямоугольный параллелепипед, цилиндр, шар, конус)",
      "Свойства объёмных фигур",
      "Сбор данных и представление их в таблице или пиктограмме",
      "Чтение данных и упражнения",
    ],
  },
];

export const SD_GRADE_2_CHAPTER_TRANSLATIONS = {
  id: grade2Id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, SDChapter[]>;

export const SD_ANIMATED_BOOK_TOPICS = [
  {
    grade: 1,
    chapters: [
      {
        title: "Membilang sampai 10",
        topics: [
          "Membilang benda 1 sampai 5",
          "Membilang benda 6 sampai 10",
          "Membaca dan menulis lambang bilangan 1 sampai 10",
          "Membandingkan banyak benda (lebih banyak, lebih sedikit, sama banyak)",
          "Mengurutkan bilangan",
        ],
      },
      {
        title: "Membilang sampai 20",
        topics: [
          "Membilang 11 sampai 15",
          "Membilang 16 sampai 20",
          "Membaca dan menulis lambang bilangan 11 sampai 20",
          "Membandingkan dan mengurutkan bilangan sampai 20",
        ],
      },
      {
        title: "Penjumlahan dan pengurangan sampai 10",
        topics: [
          "Konsep menjumlah (menggabung benda)",
          "Penjumlahan dengan gambar dan garis bilangan",
          "Fakta dasar penjumlahan sampai 10",
          "Konsep mengurang (mengambil dan memisah)",
          "Fakta dasar pengurangan sampai 10",
          "Cerita sederhana",
        ],
      },
      {
        title: "Mengenal bentuk",
        topics: [
          "Mengenal bangun datar (lingkaran, segitiga, persegi, persegi panjang)",
          "Ciri-ciri tiap bangun datar",
          "Mengenal bangun ruang (kubus, balok, bola, tabung, kerucut)",
          "Mengelompokkan benda berdasarkan bentuk",
        ],
      },
      {
        title: "Membilang sampai 100",
        topics: [
          "Membilang 21 sampai 50",
          "Membilang 51 sampai 100",
          "Membaca dan menulis bilangan sampai 100",
          "Nilai tempat (puluhan dan satuan)",
          "Membandingkan dan mengurutkan bilangan",
        ],
      },
      {
        title: "Penjumlahan dan pengurangan sampai 20",
        topics: [
          "Penjumlahan tanpa menyimpan",
          "Penjumlahan dengan strategi (garis bilangan, pemecahan bilangan)",
          "Pengurangan tanpa meminjam",
          "Pengurangan dengan strategi",
          "Soal cerita",
        ],
      },
      {
        title: "Pengukuran panjang",
        topics: [
          "Membandingkan panjang dan pendek",
          "Mengukur dengan satuan tidak baku (jengkal, hasta, langkah)",
          "Mengukur dengan benda lain (pensil, klip)",
        ],
      },
      {
        title: "Pola dan data sederhana",
        topics: [
          "Mengenal pola gambar dan warna",
          "Pola bilangan sederhana",
          "Mengumpulkan dan membaca data dengan gambar",
        ],
      },
    ],
  },
  {
    grade: 2,
    chapters: grade2Id,
  },
  {
    grade: 3,
    chapters: [
      {
        title: "Bilangan cacah sampai 10.000",
        topics: [
          "Membaca dan menulis bilangan sampai 1.000",
          "Bilangan sampai 10.000",
          "Nilai tempat (ribuan, ratusan, puluhan, satuan)",
          "Membandingkan dan mengurutkan bilangan",
          "Pembulatan sederhana dan latihan",
        ],
      },
      {
        title: "Penjumlahan dan pengurangan",
        topics: [
          "Penjumlahan bilangan sampai 1.000 tanpa menyimpan",
          "Penjumlahan dengan menyimpan",
          "Pengurangan tanpa meminjam",
          "Pengurangan dengan meminjam",
          "Penjumlahan dan pengurangan sampai 10.000",
        ],
      },
      {
        title: "Perkalian",
        topics: [
          "Mengulang konsep perkalian sebagai penjumlahan berulang",
          "Fakta perkalian sampai 10 × 10",
          "Sifat komutatif perkalian",
          "Perkalian bilangan dua angka dengan satu angka",
          "Perkalian bilangan tiga angka dengan satu angka",
        ],
      },
      {
        title: "Pembagian",
        topics: [
          "Konsep pembagian (membagi sama banyak, pengurangan berulang)",
          "Hubungan pembagian dan perkalian",
          "Pembagian tanpa sisa",
          "Pembagian dengan sisa",
        ],
      },
      {
        title: "Pecahan",
        topics: [
          "Mengenal pecahan (setengah, sepertiga, seperempat)",
          "Pembilang dan penyebut",
          "Membaca, menulis, dan menggambar pecahan",
          "Membandingkan pecahan dengan penyebut sama",
          "Membandingkan pecahan dengan pembilang sama",
          "Pecahan senilai sederhana",
        ],
      },
      {
        title: "Pengukuran",
        topics: [
          "Satuan panjang (mm, cm, m, km)",
          "Mengubah satuan panjang",
          "Satuan berat (gram, kg, ons)",
          "Mengubah satuan berat",
          "Waktu (jam, menit, detik)",
          "Durasi waktu",
        ],
      },
      {
        title: "Bangun datar dan keliling",
        topics: [
          "Mengenal ciri bangun datar (persegi, persegi panjang, segitiga)",
          "Menyusun dan membongkar bangun datar",
          "Konsep keliling",
          "Keliling persegi dan persegi panjang",
          "Keliling segitiga dan bangun lain",
        ],
      },
      {
        title: "Data",
        topics: [
          "Mengumpulkan data",
          "Menyajikan data dalam tabel dan piktogram",
          "Menyajikan data dalam diagram batang",
        ],
      },
    ],
  },
  {
    grade: 4,
    chapters: [
      {
        title: "Bilangan cacah sampai 100.000",
        topics: [
          "Bilangan sampai 10.000",
          "Bilangan sampai 100.000",
          "Nilai tempat dan nilai angka",
          "Membandingkan dan mengurutkan bilangan",
          "Pembulatan bilangan",
        ],
      },
      {
        title: "Operasi hitung bilangan cacah",
        topics: [
          "Penjumlahan bilangan besar",
          "Pengurangan bilangan besar",
          "Perkalian bilangan besar (satu angka dan dua angka)",
          "Pembagian bersusun",
          "Sifat-sifat operasi hitung (komutatif, asosiatif)",
          "Operasi hitung campuran",
        ],
      },
      {
        title: "Faktor dan kelipatan",
        topics: [
          "Kelipatan bilangan",
          "Faktor bilangan",
          "Bilangan prima",
          "Faktor persekutuan dan kelipatan persekutuan",
        ],
      },
      {
        title: "Pola gambar dan pola bilangan",
        topics: [
          "Pola gambar (berulang dan bertumbuh)",
          "Pola bilangan (bertambah/berkurang)",
          "Menentukan suku berikutnya",
        ],
      },
      {
        title: "Pecahan",
        topics: [
          "Mengenal pecahan dan nilai pecahan",
          "Pecahan senilai",
          "Menyederhanakan pecahan",
          "Membandingkan dan mengurutkan pecahan",
          "Penjumlahan pecahan berpenyebut sama",
          "Pengurangan pecahan berpenyebut sama",
          "Pecahan campuran dan aplikasi kontekstual",
        ],
      },
      {
        title: "Pengukuran",
        topics: [
          "Satuan panjang dan berat",
          "Mengubah satuan",
          "Satuan waktu dan durasi",
          "Konsep luas",
          "Luas dengan satuan persegi",
          "Konsep volume (kubus satuan)",
        ],
      },
      {
        title: "Bangun datar",
        topics: [
          "Ciri-ciri bangun datar (segi banyak)",
          "Keliling bangun datar",
          "Luas persegi dan persegi panjang",
          "Luas segitiga sederhana",
        ],
      },
      {
        title: "Data",
        topics: [
          "Mengumpulkan dan mengorganisir data",
          "Menyajikan data dalam piktogram",
          "Menyajikan data dalam diagram batang",
          "Membaca data",
        ],
      },
    ],
  },
  {
    grade: 5,
    chapters: [
      {
        title: "Bilangan cacah sampai 1.000.000",
        topics: [
          "Membaca dan menulis bilangan sampai 100.000 (pengulangan)",
          "Bilangan sampai 1.000.000",
          "Nilai tempat dan nilai angka",
          "Membandingkan, mengurutkan, dan membulatkan bilangan",
        ],
      },
      {
        title: "Operasi hitung bilangan cacah",
        topics: [
          "Penjumlahan dan pengurangan bilangan besar",
          "Perkalian bilangan besar",
          "Pembagian bilangan besar",
          "Operasi hitung campuran",
        ],
      },
      {
        title: "KPK dan FPB",
        topics: [
          "Faktor, kelipatan, dan bilangan prima (pengulangan)",
          "Faktorisasi prima",
          "KPK dengan faktorisasi prima",
          "FPB dengan faktorisasi prima",
        ],
      },
      {
        title: "Pecahan (8 pertemuan)",
        topics: [
          "Pecahan senilai dan penyederhanaan (pengulangan)",
          "Membandingkan dan mengurutkan pecahan",
          "Penjumlahan pecahan berpenyebut berbeda",
          "Pengurangan pecahan berpenyebut berbeda",
          "Pecahan campuran",
          "Perkalian pecahan",
          "Pembagian pecahan",
        ],
      },
      {
        title: "Bilangan desimal dan persen (6 pertemuan)",
        topics: [
          "Mengenal pecahan desimal",
          "Mengubah pecahan ke desimal dan sebaliknya",
          "Membandingkan dan mengurutkan desimal",
          "Mengenal persen",
          "Mengubah pecahan, desimal, dan persen",
        ],
      },
      {
        title: "Keliling dan luas bangun datar",
        topics: [
          "Keliling persegi dan persegi panjang",
          "Keliling segitiga dan segi banyak",
          "Luas persegi dan persegi panjang",
          "Luas segitiga",
          "Luas jajar genjang",
          "Luas trapesium dan layang-layang",
          "Luas dan keliling gabungan bangun sederhana",
        ],
      },
      {
        title: "Sudut",
        topics: [
          "Mengenal sudut dan bagian-bagiannya",
          "Jenis sudut (lancip, siku-siku, tumpul)",
          "Mengukur sudut dengan busur derajat",
          "Menggambar sudut",
        ],
      },
      {
        title: "Bangun ruang",
        topics: [
          "Ciri-ciri bangun ruang (kubus, balok, prisma, limas)",
          "Jaring-jaring kubus",
          "Jaring-jaring balok",
          "Konsep volume",
          "Volume kubus dan balok",
        ],
      },
      {
        title: "Data",
        topics: [
          "Mengumpulkan dan mengorganisir data",
          "Diagram batang dan garis",
          "Membaca dan menafsirkan data",
        ],
      },
    ],
  },
  {
    grade: 6,
    chapters: [
      {
        title: "Bilangan bulat",
        topics: [
          "Mengenal bilangan bulat positif dan negatif",
          "Garis bilangan dan membandingkan bilangan bulat",
          "Penjumlahan bilangan bulat",
          "Pengurangan bilangan bulat",
          "Perkalian dan pembagian bilangan bulat",
          "Operasi hitung campuran",
        ],
      },
      {
        title: "Pecahan, desimal, dan persen",
        topics: [
          "Mengulang pecahan, desimal, dan persen",
          "Penjumlahan dan pengurangan pecahan",
          "Perkalian pecahan",
          "Pembagian pecahan",
          "Operasi hitung desimal",
          "Operasi campuran pecahan, desimal, dan persen",
        ],
      },
      {
        title: "Perbandingan dan skala",
        topics: [
          "Konsep perbandingan",
          "Perbandingan senilai",
          "Perbandingan berbalik nilai (jika ada di buku)",
          "Konsep skala pada peta dan denah",
        ],
      },
      {
        title: "Bangun ruang",
        topics: [
          "Ciri-ciri bangun ruang (pengulangan)",
          "Jaring-jaring bangun ruang",
          "Volume kubus dan balok (pengulangan)",
          "Volume prisma",
          "Volume tabung",
          "Luas permukaan kubus dan balok",
        ],
      },
      {
        title: "Bangun datar dan lingkaran",
        topics: [
          "Mengulang keliling dan luas bangun datar",
          "Unsur-unsur lingkaran (jari-jari, diameter, busur)",
          "Keliling lingkaran",
          "Luas lingkaran",
          "Luas dan keliling gabungan bangun",
        ],
      },
      {
        title: "Pengolahan data",
        topics: [
          "Mengumpulkan dan menyajikan data",
          "Rata-rata (mean)",
          "Median",
          "Modus",
          "Diagram batang, garis, dan lingkaran",
        ],
      },
      {
        title: "Peluang",
        topics: [
          "Konsep kejadian pasti, mungkin, dan mustahil",
          "Skala peluang",
          "Menentukan peluang sederhana (percobaan koin dan dadu)",
        ],
      },
    ],
  },
] as const;
