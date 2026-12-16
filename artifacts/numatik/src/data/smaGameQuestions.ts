import type { SubmaterialEntry } from "@/data/mga-k7/types";
import { getSmaTopicsForMode } from "@/data/smaTopics";

type BasicQuestion = {
  question: string;
  answer: number;
  distractors: [number, number, number];
};

const question = (
  text: string,
  answer: number,
  distractors: [number, number, number],
): BasicQuestion => ({ question: text, answer, distractors });

const QUESTION_BANKS: Record<string, BasicQuestion[]> = {
  eksponen: [
    question("Nilai dari 2³ adalah ...", 8, [6, 9, 12]),
    question("Nilai dari 5⁰ adalah ...", 1, [0, 5, 25]),
    question("Hasil dari 3² × 3 adalah ...", 27, [18, 12, 81]),
    question("Nilai dari 10² adalah ...", 100, [20, 200, 1000]),
    question("Jika 2ˣ = 16, nilai x adalah ...", 4, [3, 5, 8]),
  ],
  akar: [
    question("Nilai √49 adalah ...", 7, [6, 8, 9]),
    question("Koefisien dari √3 pada bentuk sederhana √12 = ...√3 adalah ...", 2, [1, 3, 4]),
    question("Bentuk sederhana √18 = ...√2 memiliki koefisien ...", 3, [2, 4, 6]),
    question("Nilai √2 × √8 adalah ...", 4, [2, 6, 8]),
    question("Penyebut bentuk rasional dari 1/√3 = √3/... adalah ...", 3, [1, 2, 6]),
  ],
  logaritma: [
    question("Nilai dari log₂ 8 adalah ...", 3, [2, 4, 6]),
    question("Nilai dari log₁₀ 100 adalah ...", 2, [1, 10, 20]),
    question("Jika log₃ 27 = x, nilai x adalah ...", 3, [2, 4, 9]),
    question("Nilai dari log₅ 25 adalah ...", 2, [1, 3, 5]),
    question("Jika log₂ x = 4, nilai x adalah ...", 16, [8, 12, 32]),
  ],
  barisan: [
    question("Suku berikutnya dari 3, 6, 9, 12, ... adalah ...", 15, [14, 16, 18]),
    question("Suku ke-5 barisan 2, 5, 8, 11, ... adalah ...", 14, [13, 15, 17]),
    question("Suku berikutnya dari 2, 4, 8, 16, ... adalah ...", 32, [24, 30, 36]),
    question("Jumlah 5 suku pertama deret 1 + 2 + 3 + ... adalah ...", 15, [10, 12, 20]),
    question("Suku ke-4 barisan geometri 3, 6, 12, ... adalah ...", 24, [18, 21, 27]),
  ],
  vektor: [
    question("Jika u = (2, 3) dan v = (1, 4), komponen pertama u + v adalah ...", 3, [1, 2, 4]),
    question("Panjang vektor (3, 4) adalah ...", 5, [6, 7, 8]),
    question("Jika u = (5, 2) dan v = (2, 1), komponen pertama u − v adalah ...", 3, [2, 7, 5]),
    question("Hasil kali titik (1, 2) · (3, 4) adalah ...", 11, [7, 10, 14]),
    question("Panjang vektor (6, 8) adalah ...", 10, [12, 14, 16]),
  ],
  trigonometri: [
    question("Nilai sin 30° adalah ...", 0.5, [0, 1, 0.75]),
    question("Nilai cos 60° adalah ...", 0.5, [0, 1, 0.25]),
    question("Nilai tan 45° adalah ...", 1, [0, 0.5, 2]),
    question("Jika sin θ = 3/5 dan θ lancip, nilai cos θ adalah ...", 0.8, [0.6, 0.5, 0.75]),
    question("Jumlah sudut dalam segitiga adalah ... derajat", 180, [90, 270, 360]),
  ],
  linear: [
    question("Jika x + 3 = 8, nilai x adalah ...", 5, [4, 6, 11]),
    question("Jika 2x = 14, nilai x adalah ...", 7, [6, 8, 12]),
    question("Jika x + y = 10 dan x = 4, nilai y adalah ...", 6, [4, 5, 14]),
    question("Jika 3x − 2 = 10, nilai x adalah ...", 4, [3, 5, 6]),
    question("Jika 2x + y = 11 dan x = 3, nilai y adalah ...", 5, [3, 6, 8]),
  ],
  pertidaksamaanLinear: [
    question("Bilangan bulat terbesar yang memenuhi x ≤ 4 adalah ...", 4, [2, 3, 5]),
    question("Bilangan bulat terbesar yang memenuhi 2x < 8 adalah ...", 3, [2, 4, 5]),
    question("Jika x + y ≤ 6 dan x = 2, nilai y terbesar adalah ...", 4, [2, 3, 5]),
    question("Bilangan bulat terkecil yang memenuhi 3x ≥ 9 adalah ...", 3, [1, 2, 4]),
    question("Bilangan bulat terkecil yang memenuhi y ≥ 2 adalah ...", 2, [0, 1, 3]),
  ],
  kuadrat: [
    question("Akar-akar x² − 5x + 6 = 0 berjumlah ...", 5, [2, 6, 11]),
    question("Diskriminan x² − 4x + 4 = 0 adalah ...", 0, [4, 8, 16]),
    question("Hasil perkalian akar-akar x² − 7x + 10 = 0 adalah ...", 10, [7, 17, 35]),
    question("Salah satu akar x² − 9 = 0 yang positif adalah ...", 3, [2, 4, 9]),
    question("Nilai x yang memenuhi x² = 25 dan positif adalah ...", 5, [4, 10, 25]),
  ],
  fungsiKuadrat: [
    question("Jika f(x) = x² + 1, nilai f(2) adalah ...", 5, [3, 4, 6]),
    question("Grafik y = x² membuka ke arah ... (atas = 1, bawah = 0)", 1, [0, 2, 3]),
    question("Titik puncak y = (x − 2)² berada pada x = ...", 2, [0, 1, 4]),
    question("Nilai minimum x² + 3 adalah ...", 3, [0, 1, 6]),
    question("Jika f(x) = x² − 4, nilai f(3) adalah ...", 5, [3, 9, 13]),
  ],
  statistika: [
    question("Rata-rata dari 2, 4, dan 6 adalah ...", 4, [3, 5, 6]),
    question("Median dari data 1, 3, 5 adalah ...", 3, [1, 4, 5]),
    question("Modus dari data 2, 2, 3, 4 adalah ...", 2, [3, 4, 11]),
    question("Jangkauan data 4, 7, 10 adalah ...", 6, [3, 5, 7]),
    question("Rata-rata dari 5 dan 9 adalah ...", 7, [6, 8, 14]),
  ],
  bivariat: [
    question("Jika x naik dan y cenderung naik, arah korelasinya adalah positif (1) atau negatif (0)?", 1, [0, 2, 3]),
    question("Titik (2, 5) pada diagram pencar memiliki nilai y sebesar ...", 5, [2, 3, 7]),
    question("Jika garis regresi y = 2x + 1, nilai y saat x = 3 adalah ...", 7, [5, 6, 8]),
    question("Jika korelasi mendekati 1, hubungan kedua variabel cenderung ... (positif = 1)", 1, [0, 2, 3]),
    question("Tabel dua arah dengan 2 baris dan 3 kolom memiliki ... kombinasi kategori", 6, [4, 5, 8]),
  ],
  peluang: [
    question("Peluang muncul angka genap saat melempar dadu adalah ...", 0.5, [1 / 6, 1 / 3, 2 / 3]),
    question("Peluang muncul gambar saat melempar satu koin adalah ...", 0.5, [0.25, 0.75, 1]),
    question("Banyak cara menyusun 2 benda berbeda adalah ...", 2, [1, 3, 4]),
    question("Banyak cara memilih 1 dari 4 benda adalah ...", 4, [1, 3, 6]),
    question("Jika peluang hujan 0.2, peluang tidak hujan adalah ...", 0.8, [0.2, 0.5, 1]),
  ],
  fungsi: [
    question("Jika f(x) = 2x + 1, nilai f(3) adalah ...", 7, [5, 6, 8]),
    question("Jika f(x) = x − 4, nilai f(9) adalah ...", 5, [4, 6, 13]),
    question("Jika f(x) = 3x, nilai f(4) adalah ...", 12, [7, 9, 16]),
    question("Jika f(x) = x + 2, nilai f(5) adalah ...", 7, [3, 5, 10]),
    question("Jika f(x) = 2x dan g(x) = x + 1, nilai f(g(2)) adalah ...", 6, [4, 5, 8]),
  ],
  lingkaran: [
    question("Keliling lingkaran berjari-jari 7 cm (π = 22/7) adalah ... cm", 44, [22, 49, 154]),
    question("Luas lingkaran berjari-jari 7 cm (π = 22/7) adalah ... cm²", 154, [44, 49, 308]),
    question("Diameter lingkaran berjari-jari 5 cm adalah ... cm", 10, [5, 15, 25]),
    question("Sudut pusat yang menghadap setengah lingkaran adalah ... derajat", 180, [90, 120, 360]),
    question("Jika sudut pusat 80°, sudut keliling yang menghadap busur sama adalah ... derajat", 40, [20, 80, 160]),
  ],
  kompleks: [
    question("Nilai i² adalah ...", -1, [0, 1, 2]),
    question("Bagian real dari 3 + 2i adalah ...", 3, [2, 5, 6]),
    question("Hasil (2 + i) + (1 + 3i) memiliki bagian real ...", 3, [1, 2, 4]),
    question("Modulus bilangan kompleks 3 + 4i adalah ...", 5, [6, 7, 12]),
    question("Bagian imajiner dari 5 − 2i memiliki koefisien ...", -2, [2, 3, 5]),
  ],
  polinomial: [
    question("Nilai p(2) untuk p(x) = x² + 1 adalah ...", 5, [3, 4, 6]),
    question("Derajat polinomial 3x³ + 2x adalah ...", 3, [1, 2, 5]),
    question("Nilai 2x + 3 saat x = 4 adalah ...", 11, [8, 10, 14]),
    question("Sisa pembagian x² + 1 oleh x − 1 adalah ...", 2, [0, 1, 3]),
    question("Jika (x − 2) faktor dari polinomial, salah satu akarnya adalah ...", 2, [0, 1, 4]),
  ],
  matriks: [
    question("Determinan matriks [[2, 0], [0, 3]] adalah ...", 6, [5, 0, 9]),
    question("Hasil 2 + 3 pada penjumlahan elemen matriks adalah ...", 5, [1, 6, 9]),
    question("Determinan [[1, 0], [0, 4]] adalah ...", 4, [1, 0, 5]),
    question("Jika A = [[1, 2], [3, 4]], elemen baris 1 kolom 2 adalah ...", 2, [1, 3, 4]),
    question("Hasil 2 × [[1, 0], [0, 1]] memiliki elemen diagonal utama ...", 2, [1, 0, 4]),
  ],
  transformasi: [
    question("Titik (2, 3) ditranslasi 1 satuan ke kanan. Koordinat x barunya adalah ...", 3, [1, 2, 4]),
    question("Titik (4, 2) dicerminkan terhadap sumbu-y. Koordinat x bayangannya adalah ...", -4, [-2, 2, 4]),
    question("Titik (3, 5) ditranslasi (2, 1). Koordinat y bayangannya adalah ...", 6, [4, 5, 7]),
    question("Rotasi 180° titik (2, 1) terhadap O menghasilkan koordinat x ...", -2, [-1, 1, 2]),
    question("Dilatasi berpusat O dengan faktor 2 mengubah x = 3 menjadi ...", 6, [3, 5, 9]),
  ],
  ruang: [
    question("Jarak titik (0, 0, 0) ke (0, 0, 4) adalah ...", 4, [2, 3, 8]),
    question("Kubus dengan panjang rusuk 3 memiliki volume ...", 27, [9, 18, 36]),
    question("Jumlah rusuk pada kubus adalah ...", 12, [6, 8, 10]),
    question("Balok berukuran 2 × 3 × 4 memiliki volume ...", 24, [9, 12, 20]),
    question("Jarak titik (1, 0, 0) ke (4, 0, 0) adalah ...", 3, [2, 4, 5]),
  ],
  limit: [
    question("Nilai limit x mendekati 2 dari (x + 3) adalah ...", 5, [2, 3, 6]),
    question("Nilai limit x mendekati 3 dari 2x adalah ...", 6, [3, 5, 9]),
    question("Nilai limit x mendekati 1 dari x² + 2 adalah ...", 3, [1, 2, 4]),
    question("Nilai limit x mendekati 0 dari 5x + 1 adalah ...", 1, [0, 5, 6]),
    question("Nilai limit x mendekati 2 dari x² adalah ...", 4, [2, 3, 8]),
  ],
  turunan: [
    question("Turunan f(x) = x² adalah ... saat x = 3", 6, [3, 5, 9]),
    question("Turunan f(x) = 3x adalah ...", 3, [1, 2, 6]),
    question("Jika f(x) = x² + 1, nilai f'(2) adalah ...", 4, [2, 3, 5]),
    question("Gradien garis singgung y = x² saat x = 1 adalah ...", 2, [1, 3, 4]),
    question("Turunan konstanta f(x) = 7 adalah ...", 0, [1, 7, -7]),
  ],
  integral: [
    question("Salah satu antiturunan dari 2x berbentuk x². Koefisien x² adalah ...", 1, [0, 2, 4]),
    question("Nilai ∫₀³ 1 dx adalah ...", 3, [1, 2, 4]),
    question("∫ 3 dx dari 0 sampai 2 bernilai ...", 6, [3, 5, 9]),
    question("Luas di bawah y = 2 dari x = 0 sampai x = 3 adalah ...", 6, [3, 5, 8]),
    question("∫ 2x dx dari 0 sampai 2 bernilai ...", 4, [2, 6, 8]),
  ],
  irisanKerucut: [
    question("Persamaan lingkaran berpusat O berjari-jari 3 memiliki r² sebesar ...", 9, [3, 6, 12]),
    question("Titik puncak parabola y = x² berada pada x = ...", 0, [-1, 1, 2]),
    question("Lingkaran berjari-jari 4 memiliki diameter ...", 8, [4, 12, 16]),
    question("Eksentrisitas lingkaran bernilai ...", 0, [0.5, 1, 2]),
    question("Parabola y = x² membuka ke arah ... (atas = 1, bawah = 0)", 1, [0, 2, 3]),
  ],
};

const getQuestionBank = (topicSlug: string, subtopicSlug: string) => {
  const key = `${topicSlug}-${subtopicSlug}`;
  if (subtopicSlug.includes("logarit")) return QUESTION_BANKS.logaritma;
  if (key.includes("bentuk-akar") || key.includes("merasionalkan")) return QUESTION_BANKS.akar;
  if (key.includes("eksponen")) return QUESTION_BANKS.eksponen;
  if (topicSlug.includes("integral")) return QUESTION_BANKS.integral;
  if (topicSlug.includes("turunan")) return QUESTION_BANKS.turunan;
  if (key.includes("barisan") || key.includes("deret")) return QUESTION_BANKS.barisan;
  if (key.includes("vektor") || key.includes("-r3")) return QUESTION_BANKS.vektor;
  if (key.includes("trigonometri") || key.includes("sinus") || key.includes("cosinus")) return QUESTION_BANKS.trigonometri;
  if (topicSlug.includes("sistem-persamaan") && subtopicSlug.includes("pertidaksamaan")) return QUESTION_BANKS.pertidaksamaanLinear;
  if (key.includes("linear") || key.includes("spltv") || key.includes("sptdv")) return QUESTION_BANKS.linear;
  if (key.includes("persamaan-kuadrat") || key.includes("diskriminan") || key.includes("akar-persamaan")) return QUESTION_BANKS.kuadrat;
  if (key.includes("fungsi-kuadrat")) return QUESTION_BANKS.fungsiKuadrat;
  if (key.includes("bivariat") || key.includes("regresi") || key.includes("korelasi") || key.includes("diagram-pencar")) return QUESTION_BANKS.bivariat;
  if (key.includes("statistika") || key.includes("data-")) return QUESTION_BANKS.statistika;
  if (key.includes("peluang") || key.includes("permutasi") || key.includes("kombinasi") || key.includes("kejadian") || key.includes("binomial")) return QUESTION_BANKS.peluang;
  if (key.includes("komposisi") || key.includes("fungsi") || key.includes("relasi-dan-fungsi")) return QUESTION_BANKS.fungsi;
  if (key.includes("lingkaran") || key.includes("busur") || key.includes("juring")) return QUESTION_BANKS.lingkaran;
  if (key.includes("kompleks") || key.includes("argand") || key.includes("de-moivre")) return QUESTION_BANKS.kompleks;
  if (key.includes("polinomial") || key.includes("horner") || key.includes("vieta") || key.includes("teorema-faktor")) return QUESTION_BANKS.polinomial;
  if (key.includes("matriks") || key.includes("determinan")) return QUESTION_BANKS.matriks;
  if (key.includes("transformasi") || key.includes("translasi") || key.includes("refleksi") || key.includes("rotasi") || key.includes("dilatasi")) return QUESTION_BANKS.transformasi;
  if (key.includes("geometri-ruang") || key.includes("dimensi-tiga") || key.includes("-r3") || key.includes("bidang-datar")) return QUESTION_BANKS.ruang;
  if (key.includes("limit")) return QUESTION_BANKS.limit;
  if (key.includes("turunan") || key.includes("diferensial")) return QUESTION_BANKS.turunan;
  if (key.includes("integral")) return QUESTION_BANKS.integral;
  if (key.includes("irisan-kerucut") || key.includes("parabola") || key.includes("elips") || key.includes("hiperbola")) return QUESTION_BANKS.irisanKerucut;
  return QUESTION_BANKS.fungsi;
};

const toEntryQuestions = (items: BasicQuestion[], seed: string): SubmaterialEntry["questions"] => {
  const offset = [...seed].reduce((total, character) => total + character.charCodeAt(0), 0) % 5;
  const ordered = items.map(({ question: prompt, answer, distractors }, index) => {
    const availableOptions = [answer, ...distractors];
    let fifthDistractor = answer + (Number.isInteger(answer) ? 1 : 0.1);
    const step = Number.isInteger(answer) ? 1 : 0.1;
    while (availableOptions.includes(fifthDistractor)) fifthDistractor += step;
    const options = [...availableOptions, fifthDistractor].map(String);
    const shift = (offset + index) % options.length;
    const rotated = [...options.slice(shift), ...options.slice(0, shift)];
    return {
      question: prompt,
      options: rotated,
      correctIndex: (options.length - shift) % options.length,
    };
  });

  return {
    meteor: ordered.map(({ question: prompt, options, correctIndex }) => ({
      question: prompt,
      options,
      correctIndex,
    })),
    flappyRocket: ordered.map(({ question: prompt, options, correctIndex }) => ({
      q: prompt,
      opts: options,
      ans: correctIndex,
    })),
    tembakTank: ordered.map(({ question: prompt, options, correctIndex }) => ({
      q: prompt,
      opts: options,
      ans: correctIndex,
    })),
    spaceImpact: ordered.map(({ question: prompt, options, correctIndex }) => ({
      q: prompt,
      ans: Number(options[correctIndex]),
    })),
    turtleRun: ordered.map(({ question: prompt, options, correctIndex }, index) => ({
      q: prompt,
      opts: options,
      correctIndex,
      bonus: 25 + (index % 3) * 5,
    })),
    snake: ordered.map(({ question: prompt, options, correctIndex }) => ({
      question: prompt,
      options,
      correctIdx: correctIndex,
    })),
  };
};

const smaTopics = getSmaTopicsForMode("buku-animasi");

export const SMA_GAME_ENTRIES: SubmaterialEntry[] = smaTopics.flatMap((topic) =>
  topic.subtopics.map((subtopic) => ({
    slug: subtopic.slug,
    label: subtopic.title.toLocaleUpperCase("id"),
    emoji: "📘",
    parentSlug: topic.slug,
    parentLabel: topic.title,
    questions: toEntryQuestions(getQuestionBank(topic.slug, subtopic.slug), `${topic.slug}/${subtopic.slug}`),
  })),
);

export const getSmaGameSubmaterial = (topicSlug: string, subtopicSlug: string) =>
  SMA_GAME_ENTRIES.find((entry) => entry.parentSlug === topicSlug && entry.slug === subtopicSlug);
