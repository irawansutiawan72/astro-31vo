export type SmaLearningMode = "buku-animasi" | "tugas-latihan-mandiri" | "lkpd";

export type SmaSubtopic = {
  title: string;
  slug: string;
};

export type SmaTopic = {
  title: string;
  slug: string;
  subtopics: SmaSubtopic[];
};

export const SMA_TOPICS: SmaTopic[] = [
  {
    title: "Eksponen dan Logaritma",
    slug: "eksponen-dan-logaritma",
    subtopics: [
      { title: "Konsep dan Sifat-Sifat Eksponen", slug: "sifat-sifat-eksponen" },
      { title: "Bentuk Akar dan Merasionalkan Akar", slug: "bentuk-akar-dan-merasionalkan-penyebut" },
      { title: "Fungsi Eksponen", slug: "fungsi-eksponen" },
      { title: "Persamaan Eksponen", slug: "persamaan-eksponen" },
      { title: "Pertidaksamaan Eksponen", slug: "pertidaksamaan-eksponen" },
      { title: "Konsep dan Sifat-Sifat Logaritma", slug: "konsep-dan-sifat-sifat-logaritma" },
      { title: "Fungsi Logaritma", slug: "fungsi-logaritma" },
      { title: "Persamaan Logaritma", slug: "persamaan-logaritma" },
      { title: "Pertidaksamaan Logaritma", slug: "pertidaksamaan-logaritma" },
    ],
  },
  {
    title: "Barisan dan Deret",
    slug: "barisan-dan-deret",
    subtopics: [
      { title: "Barisan dan Deret Aritmatika", slug: "barisan-dan-deret-aritmatika" },
      { title: "Barisan dan Deret Geometri", slug: "barisan-dan-deret-geometri" },
      { title: "Deret Geometri Tak Hingga", slug: "deret-geometri-tak-hingga" },
    ],
  },
  {
    title: "Vektor dan Operasinya",
    slug: "vektor-dan-operasinya",
    subtopics: [
      { title: "Konsep Dasar Vektor (Notasi, Panjang, dan Arah Vektor)", slug: "konsep-dasar-vektor" },
      { title: "Jumlah Vektor, Selisih Vektor dan Vektor Satuan", slug: "operasi-vektor-secara-geometris" },
      { title: "Perkalian Vektor dengan Skalar, Vektor dengan Vektor (dot Product dan Cross Product)", slug: "vektor-pada-sistem-koordinat-kartesius" },
      { title: "Sudut Antara Dua Vektor", slug: "operasi-aljabar-pada-vektor" },
      { title: "Proyeksi Vektor (Proyeksi Skalar Ortogonal dan Proyeksi Vektor Ortogonal)", slug: "proyeksi-vektor" },
    ],
  },
  {
    title: "Trigonometri",
    slug: "perbandingan-trigonometri",
    subtopics: [
      { title: "Perbandingan Trigonometri pada Segitiga Siku-Siku (Sin, Cos, Tan, Sec, Cosec, Cotan)", slug: "perbandingan-trigonometri-segitiga-siku-siku" },
      { title: "Perbandingan Trigonometri untuk Sudut Istimewa", slug: "sudut-sudut-istimewa-dan-relasi-sudut" },
      { title: "Nilai Perbandingan Trigonometri pada Berbagai Kuadran dan Sudut Berelasi", slug: "penerapan-dan-pemodelan-trigonometri" },
      { title: "Identitas Trigonometri", slug: "identitas-dan-rumus-rumus-trigonometri" },
      { title: "Grafik Fungsi Trigonometri", slug: "grafik-fungsi-trigonometri" },
      { title: "Aturan Sinus, Cosinus dan Luas Segitiga", slug: "aturan-sinus-cosinus-dan-luas-segitiga" },
      { title: "Persamaan Trigonometri", slug: "persamaan-trigonometri" },
      { title: "Rumus-rumus Trigonometri", slug: "rumus-rumus-trigonometri" },
      { title: "Pertidaksamaan Trigonometri", slug: "pertidaksamaan-trigonometri" },
    ],
  },
  {
    title: "Sistem Persamaan dan Pertidaksamaan Linear",
    slug: "sistem-persamaan-dan-pertidaksamaan-linear",
    subtopics: [
      { title: "Sistem Persamaan Linear Tiga Variabel (SPLTV)", slug: "sistem-persamaan-linear-tiga-variabel" },
      { title: "Sistem Pertidaksamaan Dua Variabel (SPtDV)", slug: "sistem-pertidaksamaan-linear-dua-variabel" },
    ],
  },
  {
    title: "Persamaan Kuadrat",
    slug: "persamaan-kuadrat",
    subtopics: [
      { title: "Bentuk Umum Persamaan Kuadrat", slug: "bentuk-umum-persamaan-kuadrat" },
      { title: "Menentukan Akar-Akar Persamaan Kuadrat dengan Pemfaktoran", slug: "akar-persamaan-kuadrat-dengan-pemfaktoran" },
      { title: "Menentukan Akar-Akar Persamaan Kuadrat dengan Rumus Kuadratik", slug: "akar-persamaan-kuadrat-dengan-rumus-kuadratik" },
      { title: "Menentukan Akar-Akar Persamaan Kuadrat dengan Pelengkap Kuadrat", slug: "akar-persamaan-kuadrat-dengan-pelengkap-kuadrat" },
      { title: "Diskriminan", slug: "diskriminan" },
      { title: "Menyusun Persamaan Kuadrat Baru", slug: "menyusun-persamaan-kuadrat-baru" },
      { title: "Penerapan Persamaan Kuadrat pada Permasalahan Kontekstual", slug: "penerapan-persamaan-kuadrat-pada-permasalahan-kontekstual" },
    ],
  },
  {
    title: "Fungsi Kuadrat",
    slug: "fungsi-kuadrat",
    subtopics: [
      { title: "BENTUK UMUM & KARAKTERISTIK GRAFIK", slug: "bentuk-umum-karakteristik-grafik-fungsi-kuadrat" },
      { title: "TITIK POTONG TERHADAP SUMBU-SUMBU", slug: "titik-potong-terhadap-sumbu-sumbu" },
      { title: "SUMBU SIMETRI & TITIK PUNCAK (OPTIMUM)", slug: "sumbu-simetri-titik-puncak-optimum" },
      { title: "MENGGAMBAR GRAFIK FUNGSI KUADRAT", slug: "menggambar-grafik-fungsi-kuadrat" },
      { title: "MENYUSUN FUNGSI KUADRAT", slug: "menyusun-fungsi-kuadrat" },
      { title: "PENERAPAN FUNGSI KUADRAT", slug: "penerapan-fungsi-kuadrat" },
    ],
  },
  {
    title: "Statistika",
    slug: "statistika",
    subtopics: [
      { title: "Penyajian Data (Diagram Batang, Diagram Garis, Diagram Lingkaran, Histogram, Polygon Frekuensi, Ogive, Tabel Distribusi Frekuensi)", slug: "penyajian-data" },
      { title: "Ukuran Pemusatan Data (Mean, Median, Modus)", slug: "ukuran-pemusatan-data" },
      { title: "Ukuran Letak Data (Kuartil, Desil dan Persentil)", slug: "ukuran-letak-data" },
      { title: "Ukuran Penyebaran Data (Jangkauan, Jangkauan Inter Kuartil, Simpangan Kuartil, Ragam, Simpangan Baku, Rataan Tiga)", slug: "ukuran-penempatan-penyebaran-data" },
    ],
  },
  {
    title: "Peluang",
    slug: "peluang",
    subtopics: [
      { title: "Aturan Perkalian dan Penjumlahan", slug: "aturan-perkalian-dan-penjumlahan" },
      { title: "Permutasi", slug: "permutasi" },
      { title: "Kombinasi", slug: "kombinasi" },
      { title: "Ekspansi Binomial (Pengayaan)", slug: "ekspansi-binomial" },
      { title: "Ruang Sampel dan Distribusi Peluang Kejadian", slug: "ruang-sampel-dan-distribusi-peluang-kejadian" },
      { title: "Frekuensi Harapan", slug: "frekuensi-harapan" },
      { title: "Komplemen Suatu Kejadian", slug: "komplemen-suatu-kejadian" },
      { title: "Kejadian Majemuk", slug: "kejadian-majemuk" },
    ],
  },
  {
    title: "Notasi Sigma dan Induksi Matematika",
    slug: "notasi-sigma-dan-induksi-matematika",
    subtopics: [
      { title: "Notasi Sigma", slug: "notasi-sigma" },
      { title: "Induksi Matematika", slug: "induksi-matematika" },
    ],
  },
  {
    title: "Komposisi Fungsi dan Fungsi Invers",
    slug: "komposisi-fungsi-dan-fungsi-invers",
    subtopics: [
      { title: "RELASI DAN FUNGSI", slug: "relasi-dan-fungsi" },
      { title: "FUNGSI INVERS", slug: "fungsi-invers" },
      { title: "FUNGSI KOMPOSISI", slug: "fungsi-komposisi" },
      {
        title: "MENYELESAIKAN PERMASALAHAN YANG BERKAITAN DENGAN OPERASI, INVERS, DAN KOMPOSISI FUNGSI",
        slug: "menyelesaikan-permasalahan-operasi-invers-komposisi-fungsi",
      },
    ],
  },
  {
    title: "Lingkaran",
    slug: "lingkaran",
    subtopics: [
      { title: "Unsur-Unsur Lingkaran, Panjang Busur, dan Luas Juring", slug: "unsur-lingkaran-panjang-busur-luas-juring" },
      { title: "Sudut Pusat dan Sudut Keliling (Sifat Tali Busur)", slug: "sudut-pusat-dan-sudut-keliling" },
      { title: "Garis Singgung Lingkaran", slug: "garis-singgung-lingkaran" },
    ],
  },
  {
    title: "Statistika (Data Bivariat)",
    slug: "statistika-data-bivariat",
    subtopics: [
      { title: "Mengenal Data Bivariat melalui Diagram Pencar", slug: "diagram-pencar" },
      { title: "Membaca Pola Hubungan Dua Variabel", slug: "membaca-pola-hubungan-dua-variabel" },
      { title: "Menentukan Garis Regresi Linear", slug: "regresi-linear-metode-kuadrat-terkecil" },
      { title: "Memprediksi Data dengan Garis Regresi", slug: "memprediksi-data-dengan-garis-regresi" },
      { title: "Mengukur Kekuatan Hubungan: Korelasi dan Koefisien Determinasi", slug: "analisis-korelasi" },
      { title: "Menafsirkan Data secara Kritis: Asosiasi, Sebab-Akibat, dan Laporan Statistik", slug: "menafsirkan-data-secara-kritis" },
      { title: "Asosiasi Data Kategorikal dengan Tabel Dua Arah", slug: "asosiasi-data-kategorikal-tabel-dua-arah" },
      { title: "Proyek Mini: Menyelidiki Hubungan Data di Sekitar Kita", slug: "proyek-mini-data-sekitar-kita" },
    ],
  },
  {
    title: "Bilangan Kompleks (Peminatan MIPA)",
    slug: "bilangan-kompleks",
    subtopics: [
      { title: "Bilangan Imajiner dan Pengertian Bilangan Kompleks", slug: "konsep-dan-bentuk-bilangan-kompleks" },
      { title: "Operasi Aljabar Bilangan Kompleks: Penjumlahan, Pengurangan, dan Perkalian", slug: "operasi-aljabar-bilangan-kompleks" },
      { title: "Konjugat dan Pembagian", slug: "konjugat-dan-pembagian" },
      { title: "Persamaan Kuadrat Berakar Kompleks", slug: "persamaan-kuadrat-berakar-kompleks" },
      { title: "Bidang Kompleks: Diagram Argand dan Representasi Geometris Operasi", slug: "bidang-kompleks-diagram-argand" },
      { title: "Modulus dan Argumen: Jarak, Sudut, dan Sifat-sifatnya", slug: "konjugat-modulus-dan-argumen" },
      { title: "Bentuk Polar: Konversi Bentuk, Perkalian, dan Pembagian", slug: "bentuk-polar-bilangan-kompleks" },
      { title: "Teorema De Moivre (Pemangkatan Bilangan Kompleks)", slug: "teorema-de-moivre" },
      { title: "Akar ke-n dan Bentuk eksponen atau Euler (e^(iθ) = cos θ + i sin θ)", slug: "akar-n-bentuk-eksponen-euler" },
      { title: "Polinomial Berderajat Lebih Tinggi (Akar Kompleks dan Identitas Polinomial)", slug: "polinomial-akar-kompleks-identitas-polinomial" },
    ],
  },
  {
    title: "Polinomial (Peminatan MIPA)",
    slug: "polinomial",
    subtopics: [
      { title: "Konsep Dasar dan Operasi Aljabar Polinomial", slug: "konsep-dasar-dan-operasi-polinomial" },
      { title: "Nilai Polinomial dan Metode Horner", slug: "nilai-polinomial-dan-metode-horner" },
      { title: "Pembagian Polinomial (Metode Bersusun dan Horner)", slug: "pembagian-polinomial" },
      { title: "Teorema Faktor", slug: "teorema-sisa-dan-teorema-faktor" },
      { title: "Persamaan Polinomial dan Teorema Vieta", slug: "persamaan-polinomial-dan-teorema-vieta" },
    ],
  },
  {
    title: "Matriks (Peminatan MIPA)",
    slug: "matriks",
    subtopics: [
      { title: "Konsep, Jenis, Kesamaan, dan Transpose Matriks", slug: "konsep-jenis-kesamaan-transpose-matriks" },
      { title: "Operasi Aljabar Matriks (Penjumlahan, Pengurangan, Perkalian)", slug: "operasi-aljabar-matriks" },
      { title: "Determinan dan Invers Matriks", slug: "determinan-dan-invers-matriks" },
      { title: "Penerapan Matriks pada Sistem Persamaan Linear (SPL)", slug: "penerapan-matriks-pada-spl" },
    ],
  },
  {
    title: "Transformasi Geometri (Peminatan MIPA)",
    slug: "transformasi-geometri",
    subtopics: [
      { title: "Translasi (Pergeseran)", slug: "translasi" },
      { title: "Refleksi (Pencerminan)", slug: "refleksi" },
      { title: "Translasi (Pergeseran) & Refleksi (Pencerminan)", slug: "translasi-dan-refleksi" },
      { title: "Rotasi (Perputaran)", slug: "rotasi" },
      { title: "Dilatasi (Perbesaran/Pengecilan)", slug: "dilatasi" },
      { title: "Transformasi Menggunakan Matriks", slug: "transformasi-menggunakan-matriks" },
      { title: "Komposisi Transformasi Geometri", slug: "komposisi-transformasi-geometri" },
    ],
  },
  {
    title: "Fungsi dan Pemodelannya (Peminatan MIPA)",
    slug: "fungsi-dan-pemodelannya",
    subtopics: [
      { title: "Fungsi Logaritma", slug: "fungsi-logaritma" },
      { title: "Fungsi Aljabar", slug: "fungsi-aljabar" },
      { title: "Fungsi Non Aljabar", slug: "fungsi-non-aljabar" },
    ],
  },
  {
    title: "Geometri Ruang",
    slug: "geometri-ruang",
    subtopics: [
      { title: "Jarak Antartitik, Titik ke Garis, dan Titik ke Bidang", slug: "jarak-antartitik-titik-ke-garis-dan-bidang" },
      { title: "Jarak Antargaris dan Garis ke Bidang", slug: "jarak-antargaris-dan-garis-ke-bidang" },
      { title: "Sudut dalam Ruang (Sudut Antaragaris, Garis-Bidang, dan Bidang-Bidang)", slug: "sudut-dalam-ruang" },
    ],
  },
  {
    title: "Limit Fungsi",
    slug: "limit-fungsi",
    subtopics: [
      { title: "Konsep dan Sifat-Sifat Limit Fungsi Aljabar", slug: "konsep-dan-sifat-limit-fungsi-aljabar" },
      { title: "Menentukan Nilai Limit Aljabar Bentuk Tak tentu (0/0)", slug: "menentukan-nilai-limit-fungsi-aljabar" },
      { title: "Limit Fungsi Tak Hingga (x → ∞)", slug: "limit-fungsi-tak-hingga" },
    ],
  },
  {
    title: "Turunan Fungsi (Diferensial)",
    slug: "turunan-fungsi",
    subtopics: [
      { title: "Konsep Turunan dan Sifat-Sifat Turunan Fungsi Aljabar", slug: "konsep-dan-sifat-turunan-fungsi-aljabar" },
      { title: "Penerapan Turunan: Persamaan Garis Singgung dan Normal Kurva, Fungsi Naik dan Turun, Nilai Stasioner, Masalah Optimasi, Kecepatan dan Percepatan, Menggambar Sketsa Grafik Fungsi", slug: "penerapan-turunan-garis-singgung" },
    ],
  },
  {
    title: "Integral Fungsi",
    slug: "integral-fungsi",
    subtopics: [
      { title: "Konsep Integral Tak Tentu dan Sifat-Sifatnya", slug: "konsep-integral-tak-tentu" },
      { title: "Teknik Pengintegralan: Integral Substitusi", slug: "integral-substitusi" },
      { title: "Teknik Pengintegralan: Integral Parsial", slug: "integral-parsial" },
      { title: "Integral Tertentu Fungsi Aljabar", slug: "integral-tentu-fungsi-aljabar" },
      { title: "Penerapan Integral: Luas Daerah", slug: "penerapan-integral-luas-daerah" },
      { title: "Penerapan Integral: Volume Benda Putar", slug: "penerapan-integral-volume-benda-putar" },
    ],
  },
  {
    title: "Limit Fungsi Trigonometri (Peminatan MIPA)",
    slug: "limit-dan-kontinuitas",
    subtopics: [
      { title: "Limit Trigonometri", slug: "limit-trigonometri" },
      { title: "Limit Trigonometri Tak Hingga", slug: "limit-trigonometri-tak-hingga" },
    ],
  },
  {
    title: "Turunan Fungsi Trigonometri (Peminatan MIPA)",
    slug: "turunan-fungsi-trigonometri",
    subtopics: [
      { title: "Turunan Fungsi Trigonometri dasar dan aturan rantai", slug: "turunan-trigonometri-dan-aturan-rantai" },
      { title: "Penerapan Turunan Fungsi Trigonometri", slug: "garis-singgung-dan-garis-normal" },
    ],
  },
  {
    title: "Integral Fungsi Trigonometri & Teknik Pengintegralan (Peminatan MIPA)",
    slug: "integral-fungsi-trigonometri",
    subtopics: [
      { title: "Integral Fungsi Trigonometri", slug: "integral-fungsi-trigonometri" },
      { title: "Teknik Pengintegralan (Integral Substitusi dan Integral Parsial)", slug: "teknik-pengintegralan" },
      { title: "Penerapan Integral: Luas Daerah dan Volume Benda Putar", slug: "penerapan-integral-luas-dan-volume" },
    ],
  },
  {
    title: "Irisan Kerucut (Peminatan MIPA)",
    slug: "irisan-kerucut",
    subtopics: [
      { title: "Lingkaran", slug: "lingkaran" },
      { title: "Parabola", slug: "parabola" },
      { title: "Elips", slug: "elips" },
      { title: "Hiperbola", slug: "hiperbola" },
      { title: "Penerapan Irisan Kerucut dalam Kehidupan Nyata", slug: "penerapan-irisan-kerucut" },
    ],
  },
  {
    title: "Vektor Dimensi Tiga (Lanjutan)",
    slug: "geometri-analitik-vektor-dimensi-tiga",
    subtopics: [
      { title: "Konsep Dasar Vektor pada R3", slug: "konsep-dasar-vektor-r3" },
      { title: "Jumlah Vektor, Selisih Vektor dan Vektor Satuan pada R3", slug: "operasi-vektor-r3" },
      { title: "Perkalian Vektor pada R3", slug: "perkalian-vektor-r3" },
      { title: "Sudut Antara Dua Vektor pada R3", slug: "sudut-antara-dua-vektor-r3" },
      { title: "Proyeksi Vektor pada R3", slug: "proyeksi-vektor-r3" },
      { title: "Persamaan Garis dan Bidang Datar dalam Ruang Tiga Dimensi pada R3", slug: "persamaan-garis-dan-bidang-datar-r3" },
    ],
  },
];

export const getSmaTopic = (slug: string | undefined) =>
  SMA_TOPICS.find((topic) => topic.slug === slug);

const PERSAMAAN_LINGKARAN_SUBTOPICS: SmaSubtopic[] = [
  {
    title: "Definisi dan Bentuk Umum Persamaan Lingkaran",
    slug: "definisi-dan-bentuk-umum-persamaan-lingkaran",
  },
  {
    title: "Kuasa Titik terhadap Lingkaran dan Garis",
    slug: "kuasa-titik-terhadap-lingkaran-dan-garis",
  },
  {
    title: "Persamaan Garis Singgung Lingkaran",
    slug: "persamaan-garis-singgung-lingkaran",
  },
  {
    title: "Hubungan Dua Lingkaran",
    slug: "hubungan-dua-lingkaran",
  },
];

const GEOMETRI_RUANG_SUBTOPICS: SmaSubtopic[] = [
  {
    title: "Kedudukan Titik, Garis dan Bidang Dalam Ruang",
    slug: "kedudukan-titik-garis-dan-bidang-dalam-ruang",
  },
  {
    title: "Jarak Pada Bangun Ruang 1 (Jarak titik ke titik, titik ke garis dan titik ke bidang)",
    slug: "jarak-pada-bangun-ruang-1",
  },
  {
    title: "Jarak Pada Bangun Ruang 2 (Jarak Garis ke Garis dan Garis ke Bidang)",
    slug: "jarak-pada-bangun-ruang-2",
  },
  {
    title: "Proyeksi Pada Bidang",
    slug: "proyeksi-pada-bidang",
  },
  {
    title: "Sudut Pada Bangun Ruang (Sudut antara Garis dan Garis, Garis dan Bidang, Bidang dan Bidang)",
    slug: "sudut-pada-bangun-ruang",
  },
  {
    title: "Masalah yang Melibatkan Geometri Ruang",
    slug: "masalah-yang-melibatkan-geometri-ruang",
  },
];

const SMA_PRACTICE_SUBTOPICS_WITH_CONTENT = new Set([
  "eksponen-dan-logaritma/sifat-sifat-eksponen",
  "eksponen-dan-logaritma/bentuk-akar-dan-merasionalkan-penyebut",
  "eksponen-dan-logaritma/fungsi-eksponen",
  "eksponen-dan-logaritma/persamaan-eksponen",
  "eksponen-dan-logaritma/pertidaksamaan-eksponen",
  "eksponen-dan-logaritma/konsep-dan-sifat-sifat-logaritma",
  "eksponen-dan-logaritma/fungsi-logaritma",
  "eksponen-dan-logaritma/persamaan-logaritma",
  "eksponen-dan-logaritma/pertidaksamaan-logaritma",
]);

export const getSmaTopicsForMode = (mode: SmaLearningMode): SmaTopic[] => {
  const topics = SMA_TOPICS.map((topic) =>
    mode === "buku-animasi" || mode === "lkpd"
      ? topic.slug === "lingkaran"
        ? {
            ...topic,
            title: "Persamaan Lingkaran",
            subtopics: PERSAMAAN_LINGKARAN_SUBTOPICS,
          }
        : topic.slug === "geometri-ruang"
          ? {
              ...topic,
              subtopics: GEOMETRI_RUANG_SUBTOPICS,
            }
          : topic
      : topic,
  );

  return topics
    .filter(
      (topic) =>
        mode === "buku-animasi" ||
        topic.slug !== "notasi-sigma-dan-induksi-matematika",
    )
    .map((topic) => ({
      ...topic,
      subtopics: topic.subtopics.filter((subtopic) =>
        mode === "buku-animasi" ||
        mode === "lkpd" ||
        SMA_PRACTICE_SUBTOPICS_WITH_CONTENT.has(`${topic.slug}/${subtopic.slug}`),
      ),
    }))
    .filter((topic) => topic.subtopics.length > 0);
};