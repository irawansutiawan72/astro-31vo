export const GRADE_6_LESSON_ID_GROUPS = [
  [
    "g6-integer-positive-negative",
    "g6-integer-number-line",
    "g6-integer-add",
    "g6-integer-subtract",
    "g6-integer-multiply-divide",
    "g6-integer-mixed",
  ],
  [
    "g6-fraction-review",
    "g6-fraction-add-subtract",
    "g6-fraction-multiply",
    "g6-fraction-divide",
    "g6-decimal-operations",
    "g6-number-mixed",
  ],
  ["g6-ratio-concept", "g6-ratio-direct", "g6-ratio-inverse", "g6-scale-map"],
  [
    "g6-solid-features",
    "g6-solid-nets",
    "g6-volume-cube-cuboid",
    "g6-volume-prism",
    "g6-volume-cylinder",
    "g6-surface-area",
  ],
  [
    "g6-plane-review",
    "g6-circle-elements",
    "g6-circle-circumference",
    "g6-circle-area",
    "g6-composite-shapes",
  ],
  [
    "g6-data-collect",
    "g6-data-mean",
    "g6-data-median",
    "g6-data-mode",
    "g6-data-charts",
  ],
  ["g6-probability-events", "g6-probability-scale", "g6-probability-simple"],
] as const;

export type Grade6LessonId = (typeof GRADE_6_LESSON_ID_GROUPS)[number][number];

type LessonKind =
  | "integer-intro"
  | "integer-compare"
  | "integer-add"
  | "integer-subtract"
  | "integer-multiply"
  | "integer-divide"
  | "integer-mixed"
  | "fraction-review"
  | "fraction-add-subtract"
  | "fraction-multiply"
  | "fraction-divide"
  | "decimal"
  | "mixed-number"
  | "ratio"
  | "direct-ratio"
  | "inverse-ratio"
  | "scale"
  | "solid-features"
  | "nets"
  | "volume"
  | "prism"
  | "cylinder"
  | "surface-area"
  | "plane-review"
  | "circle-elements"
  | "circumference"
  | "circle-area"
  | "composite"
  | "data-collect"
  | "mean"
  | "median"
  | "mode"
  | "charts"
  | "chance-events"
  | "chance-scale"
  | "probability";

export type Grade6Example = {
  difficulty: "Mudah" | "Sedang" | "Sulit";
  question: string;
  explanationIntro: string;
  steps: string[];
  selfCheck: string;
  answer: string;
  choices: string[];
};

export type Grade6Lesson = {
  title: string;
  summary: string;
  tip: string;
  focus: string;
  learningSteps: [string, string, string];
  examples: Grade6Example[];
};

type LessonDefinition = {
  title: string;
  summary: string;
  tip: string;
  kind: LessonKind;
};

const LESSONS: Record<Grade6LessonId, LessonDefinition> = {
  "g6-integer-positive-negative": {
    title: "Mengenal bilangan bulat positif dan negatif",
    summary:
      "Bilangan bulat mencakup bilangan positif, nol, dan bilangan negatif. Tanda serta konteksnya membantu kita membaca perubahan suhu, posisi, dan keadaan di bawah atau di atas titik acuan.",
    tip: "Bilangan negatif selalu lebih kecil daripada nol; bilangan positif lebih besar daripada nol.",
    kind: "integer-intro",
  },
  "g6-integer-number-line": {
    title: "Garis bilangan dan membandingkan bilangan bulat",
    summary:
      "Pada garis bilangan, nilai bertambah saat bergerak ke kanan dan berkurang saat bergerak ke kiri. Letak bilangan negatif yang lebih jauh ke kiri menunjukkan nilai yang lebih kecil.",
    tip: "Untuk membandingkan dua bilangan, perhatikan posisinya pada garis—bukan besar angka tanpa tandanya.",
    kind: "integer-compare",
  },
  "g6-integer-add": {
    title: "Penjumlahan bilangan bulat",
    summary:
      "Menambahkan bilangan positif berarti bergerak ke kanan pada garis bilangan, sedangkan menambahkan bilangan negatif berarti bergerak ke kiri. Gerak berlawanan dapat saling mengurangi.",
    tip: "Bayangkan langkah pada garis bilangan: tanda bilangan menentukan arah geraknya.",
    kind: "integer-add",
  },
  "g6-integer-subtract": {
    title: "Pengurangan bilangan bulat",
    summary:
      "Pengurangan dapat dimaknai sebagai bergerak berlawanan dengan bilangan yang dikurangkan. Karena itu, mengurangi bilangan negatif sama dengan menambahkan bilangan positif.",
    tip: "Ubah pengurangan menjadi penjumlahan lawannya, lalu hitung dengan aturan tanda.",
    kind: "integer-subtract",
  },
  "g6-integer-multiply-divide": {
    title: "Perkalian dan pembagian bilangan bulat",
    summary:
      "Perkalian dan pembagian bilangan bulat mengikuti pola tanda yang sama: tanda hasil ditentukan oleh kesamaan atau perbedaan tanda kedua bilangan.",
    tip: "Tanda sama menghasilkan positif; tanda berbeda menghasilkan negatif.",
    kind: "integer-multiply",
  },
  "g6-integer-mixed": {
    title: "Operasi hitung campuran bilangan bulat",
    summary:
      "Saat beberapa operasi muncul bersama, kerjakan tanda kurung terlebih dahulu, kemudian perkalian atau pembagian, lalu penjumlahan atau pengurangan.",
    tip: "Tulis hasil sementara agar urutan operasi tetap jelas.",
    kind: "integer-mixed",
  },
  "g6-fraction-review": {
    title: "Mengulang pecahan, desimal, dan persen",
    summary:
      "Pecahan, desimal, dan persen adalah tiga cara untuk menyatakan bagian dari satu keseluruhan. Memahami kesetaraan di antara ketiganya membuat perbandingan lebih mudah.",
    tip: "Persen berarti per seratus; sederhanakan pecahan sebelum mengubah bentuknya.",
    kind: "fraction-review",
  },
  "g6-fraction-add-subtract": {
    title: "Penjumlahan dan pengurangan pecahan",
    summary:
      "Pecahan dapat dijumlahkan atau dikurangkan setelah bagian-bagiannya memiliki penyebut yang sama. Samakan penyebut tanpa mengubah nilai pecahan, lalu hitung pembilangnya.",
    tip: "Penyebut menunjukkan ukuran bagian, jadi jangan menjumlahkan penyebut begitu saja.",
    kind: "fraction-add-subtract",
  },
  "g6-fraction-multiply": {
    title: "Perkalian pecahan",
    summary:
      "Perkalian pecahan dilakukan dengan mengalikan pembilang dengan pembilang dan penyebut dengan penyebut. Hasilnya kemudian disederhanakan jika masih bisa dibagi bersama.",
    tip: "Sederhanakan faktor yang sama sebelum mengalikan agar hitungannya lebih ringan.",
    kind: "fraction-multiply",
  },
  "g6-fraction-divide": {
    title: "Pembagian pecahan",
    summary:
      "Membagi dengan pecahan sama artinya mengalikan dengan pecahan kebalikannya. Pecahan pertama tetap, tanda bagi berubah menjadi kali, lalu pecahan kedua dibalik.",
    tip: "Balik pecahan pembagi saja—bukan kedua pecahannya.",
    kind: "fraction-divide",
  },
  "g6-decimal-operations": {
    title: "Operasi hitung desimal",
    summary:
      "Penjumlahan dan pengurangan desimal lebih rapi jika koma disusun sejajar. Pada perkalian, hitung seperti bilangan bulat lalu tentukan kembali banyak angka di belakang koma.",
    tip: "Nol di belakang desimal boleh ditambahkan untuk membantu menyamakan tempat.",
    kind: "decimal",
  },
  "g6-number-mixed": {
    title: "Operasi campuran pecahan, desimal, dan persen",
    summary:
      "Operasi campuran menjadi lebih mudah jika bentuk bilangan diseragamkan terlebih dahulu. Pilih pecahan, desimal, atau persen sesuai hitungan yang paling sederhana.",
    tip: "Sebelum menghitung, ubah semua nilai ke bentuk yang sama dan perhatikan urutan operasinya.",
    kind: "mixed-number",
  },
  "g6-ratio-concept": {
    title: "Konsep perbandingan",
    summary:
      "Perbandingan membandingkan dua banyak atau ukuran. Urutan nilai penting karena $a:b$ belum tentu sama artinya dengan $b:a$.",
    tip: "Tuliskan satuan yang sejenis dan pertahankan urutan benda seperti yang disebutkan.",
    kind: "ratio",
  },
  "g6-ratio-direct": {
    title: "Perbandingan senilai",
    summary:
      "Dalam perbandingan senilai, kedua nilai berubah dengan faktor yang sama. Jika jumlah bahan bertambah dua kali, hasil yang dibuat juga bertambah dua kali.",
    tip: "Gunakan tabel pasangan atau kalikan kedua besaran dengan faktor yang sama.",
    kind: "direct-ratio",
  },
  "g6-ratio-inverse": {
    title: "Perbandingan berbalik nilai",
    summary:
      "Dalam perbandingan berbalik nilai, satu besaran bertambah sementara besaran lain berkurang. Untuk pekerjaan yang sama, lebih banyak pekerja biasanya memerlukan lebih sedikit waktu.",
    tip: "Kalikan pasangan awal, lalu samakan hasil kalinya dengan pasangan baru.",
    kind: "inverse-ratio",
  },
  "g6-scale-map": {
    title: "Konsep skala pada peta dan denah",
    summary:
      "Skala membandingkan jarak pada gambar dengan jarak sebenarnya. Kedua jarak harus diubah ke satuan yang sama sebelum digunakan dalam perhitungan.",
    tip: "Skala $1:100.000$ berarti $1$ cm pada peta mewakili $100.000$ cm di lapangan.",
    kind: "scale",
  },
  "g6-solid-features": {
    title: "Ciri-ciri bangun ruang",
    summary:
      "Bangun ruang memiliki sisi, rusuk, dan titik sudut. Bentuk alas dan susunan sisi tegaknya membantu membedakan prisma, limas, tabung, serta bangun lainnya.",
    tip: "Sisi adalah bidang, rusuk adalah pertemuan dua sisi, dan titik sudut adalah pertemuan rusuk.",
    kind: "solid-features",
  },
  "g6-solid-nets": {
    title: "Jaring-jaring bangun ruang",
    summary:
      "Jaring-jaring adalah bentuk datar yang dapat dilipat menjadi bangun ruang. Setiap sisi harus terhubung pada posisi yang tepat dan tidak saling menumpuk.",
    tip: "Bayangkan satu sisi sebagai alas, lalu periksa sisi mana yang menjadi tutup dan sisi tegak.",
    kind: "nets",
  },
  "g6-volume-cube-cuboid": {
    title: "Volume kubus dan balok",
    summary:
      "Volume mengukur banyak ruang yang ditempati bangun. Kubus menggunakan tiga rusuk sama panjang, sedangkan balok menggunakan panjang, lebar, dan tinggi.",
    tip: "Tuliskan satuan kubik, misalnya $\\text{cm}^3$.",
    kind: "volume",
  },
  "g6-volume-prism": {
    title: "Volume prisma",
    summary:
      "Volume prisma diperoleh dengan mengalikan luas alas dengan tinggi prisma. Bentuk alas dapat berupa segitiga atau bangun datar lain.",
    tip: "Hitung luas alas terlebih dahulu, baru kalikan dengan tinggi prisma.",
    kind: "prism",
  },
  "g6-volume-cylinder": {
    title: "Volume tabung",
    summary:
      "Tabung memiliki alas dan tutup berbentuk lingkaran. Volumenya adalah luas lingkaran alas dikalikan tinggi tabung.",
    tip: "Gunakan jari-jari, bukan diameter, pada rumus $V=\\pi r^2t$.",
    kind: "cylinder",
  },
  "g6-surface-area": {
    title: "Luas permukaan kubus dan balok",
    summary:
      "Luas permukaan adalah jumlah luas seluruh sisi yang membungkus bangun. Kubus memiliki enam sisi sama, sementara balok memiliki tiga pasang sisi berukuran sama.",
    tip: "Pastikan semua pasangan sisi dihitung sebelum menjumlahkan luasnya.",
    kind: "surface-area",
  },
  "g6-plane-review": {
    title: "Mengulang keliling dan luas bangun datar",
    summary:
      "Keliling adalah panjang garis yang mengitari bangun, sedangkan luas mengukur daerah di dalamnya. Rumus yang digunakan bergantung pada bentuk dan ukuran yang diketahui.",
    tip: "Satuan keliling berupa satuan panjang; satuan luas berupa satuan persegi.",
    kind: "plane-review",
  },
  "g6-circle-elements": {
    title: "Unsur-unsur lingkaran",
    summary:
      "Jari-jari menghubungkan pusat dengan tepi lingkaran, sementara diameter melintasi pusat dan menghubungkan dua titik pada tepi. Busur adalah bagian lengkung lingkaran.",
    tip: "Diameter selalu dua kali jari-jari: $d=2r$.",
    kind: "circle-elements",
  },
  "g6-circle-circumference": {
    title: "Keliling lingkaran",
    summary:
      "Keliling lingkaran adalah panjang garis lengkung yang mengelilinginya. Nilainya dapat dihitung dengan mengalikan diameter dengan $\\pi$ atau dua kali jari-jari dengan $\\pi$.",
    tip: "Pilih $\\pi=\\frac{22}{7}$ jika jari-jari atau diameter cocok dibagi $7$.",
    kind: "circumference",
  },
  "g6-circle-area": {
    title: "Luas lingkaran",
    summary:
      "Luas lingkaran menunjukkan daerah di dalam garis lengkungnya. Rumusnya menggunakan kuadrat jari-jari, sehingga jangan lupa mengalikan jari-jari dengan dirinya sendiri.",
    tip: "Luas lingkaran adalah $L=\\pi r^2$, bukan $\\pi r$.",
    kind: "circle-area",
  },
  "g6-composite-shapes": {
    title: "Luas dan keliling gabungan bangun",
    summary:
      "Bangun gabungan dapat dipecah menjadi bentuk yang sudah dikenal atau dihitung dengan mengurangi bagian yang terpotong. Untuk keliling, hanya batas terluar yang dihitung.",
    tip: "Tandai bagian yang ditambahkan atau dipotong agar tidak dihitung dua kali.",
    kind: "composite",
  },
  "g6-data-collect": {
    title: "Mengumpulkan dan menyajikan data",
    summary:
      "Data yang terkumpul perlu dikelompokkan dan dicatat secara teratur. Tabel frekuensi menunjukkan berapa kali setiap nilai atau kategori muncul.",
    tip: "Jumlah semua frekuensi harus sama dengan jumlah data yang dikumpulkan.",
    kind: "data-collect",
  },
  "g6-data-mean": {
    title: "Rata-rata (mean)",
    summary:
      "Rata-rata diperoleh dengan menjumlahkan seluruh data lalu membaginya dengan banyak data. Nilai ini menggambarkan pembagian yang sama rata.",
    tip: "Jangan lupa membagi dengan banyaknya data, bukan dengan nilai terbesar.",
    kind: "mean",
  },
  "g6-data-median": {
    title: "Median",
    summary:
      "Median adalah nilai tengah setelah data diurutkan. Jika jumlah data genap, median merupakan rata-rata dari dua nilai yang berada di tengah.",
    tip: "Urutkan data lebih dahulu; posisi tengah tidak bisa ditentukan dari daftar yang acak.",
    kind: "median",
  },
  "g6-data-mode": {
    title: "Modus",
    summary:
      "Modus adalah nilai yang paling sering muncul dalam kumpulan data. Suatu kumpulan data dapat memiliki satu modus, lebih dari satu modus, atau tidak memiliki modus.",
    tip: "Hitung frekuensi setiap nilai untuk menemukan yang paling sering muncul.",
    kind: "mode",
  },
  "g6-data-charts": {
    title: "Diagram batang, garis, dan lingkaran",
    summary:
      "Diagram menyajikan data dengan cara visual. Diagram batang membandingkan kategori, diagram garis menunjukkan perubahan, dan diagram lingkaran memperlihatkan bagian dari keseluruhan.",
    tip: "Baca judul, label, dan skala sebelum mengambil kesimpulan dari diagram.",
    kind: "charts",
  },
  "g6-probability-events": {
    title: "Konsep kejadian pasti, mungkin, dan mustahil",
    summary:
      "Peluang menjelaskan seberapa mungkin suatu kejadian terjadi. Ada kejadian yang pasti, ada yang mungkin terjadi, dan ada pula yang tidak mungkin terjadi.",
    tip: "Periksa semua kemungkinan hasil sebelum memberi label pada suatu kejadian.",
    kind: "chance-events",
  },
  "g6-probability-scale": {
    title: "Skala peluang",
    summary:
      "Peluang dapat ditempatkan pada skala dari $0$ sampai $1$. Nilai $0$ berarti mustahil, sedangkan $1$ berarti pasti; nilai di antaranya menunjukkan tingkat kemungkinan.",
    tip: "Semakin besar peluang, semakin dekat nilainya ke $1$.",
    kind: "chance-scale",
  },
  "g6-probability-simple": {
    title: "Menentukan peluang sederhana",
    summary:
      "Peluang sederhana membandingkan banyak hasil yang diinginkan dengan banyak semua hasil yang mungkin, selama setiap hasil memiliki kesempatan yang sama.",
    tip: "$P(kejadian)=\\frac{\\text{hasil yang diinginkan}}{\\text{seluruh hasil yang mungkin}}$.",
    kind: "probability",
  },
};

type Guide = {
  focus: string;
  learningSteps: [string, string, string];
  coaching: string;
  reflection: string;
};

const GUIDES: Record<LessonKind, Guide> = {
  "integer-intro": {
    focus:
      "Bilangan bulat negatif, nol, dan positif dipakai untuk menggambarkan posisi terhadap titik acuan. Perhatikan konteks—misalnya suhu di bawah nol atau lantai di bawah permukaan tanah—sebelum menentukan tandanya.",
    learningSteps: [
      "Tentukan titik acuan atau keadaan nol pada cerita.",
      "Periksa apakah keadaan bergerak di atas atau di bawah titik acuan.",
      "Tuliskan bilangan dengan tanda yang sesuai dan jelaskan maknanya.",
    ],
    coaching:
      "Tanda minus bukan sekadar hiasan; tanda itu menunjukkan arah atau posisi relatif terhadap nol.",
    reflection:
      "Cocokkan tanda bilangan dengan cerita: apakah nilainya berada di atas atau di bawah titik acuan?",
  },
  "integer-compare": {
    focus:
      "Garis bilangan membantu melihat urutan bilangan bulat. Bilangan yang terletak lebih ke kanan selalu memiliki nilai lebih besar, termasuk ketika keduanya negatif.",
    learningSteps: [
      "Tandai kedua bilangan pada garis bilangan.",
      "Lihat bilangan mana yang letaknya lebih ke kanan.",
      "Gunakan tanda $<$ atau $>$ sesuai urutan tersebut.",
    ],
    coaching:
      "Di antara bilangan negatif, yang angka mutlaknya lebih kecil justru lebih besar, misalnya $-2>-7$.",
    reflection:
      "Periksa posisi kedua bilangan dan pastikan tanda menghadap ke nilai yang lebih besar.",
  },
  "integer-add": {
    focus:
      "Penjumlahan bilangan bulat dapat dibayangkan sebagai langkah pada garis bilangan. Bilangan positif menggerakkan langkah ke kanan, bilangan negatif ke kiri.",
    learningSteps: [
      "Mulai dari bilangan pertama pada garis bilangan.",
      "Bergerak ke kanan untuk penambahan positif atau ke kiri untuk penambahan negatif.",
      "Baca posisi akhir sebagai hasil penjumlahan.",
    ],
    coaching:
      "Jika tandanya berbeda, bandingkan nilai mutlak dan ambil tanda dari bilangan yang nilai mutlaknya lebih besar.",
    reflection:
      "Taksir arah gerakan sebelum menghitung agar tanda hasil tidak terbalik.",
  },
  "integer-subtract": {
    focus:
      "Pengurangan bilangan bulat dapat diubah menjadi penjumlahan lawan bilangan pengurang. Setelah itu, aturan penjumlahan bilangan bulat dapat digunakan.",
    learningSteps: [
      "Pertahankan bilangan pertama.",
      "Ubah tanda kurang menjadi tambah dan ganti bilangan kedua dengan lawannya.",
      "Hitung penjumlahan lalu cek tanda hasilnya.",
    ],
    coaching: "Contohnya, $5-(-3)$ berubah menjadi $5+3$, bukan $5-3$.",
    reflection:
      "Pastikan bilangan yang dibalik tandanya adalah bilangan setelah tanda pengurangan.",
  },
  "integer-multiply": {
    focus:
      "Pada perkalian dan pembagian, dua bilangan bertanda sama menghasilkan nilai positif. Dua tanda berbeda menghasilkan nilai negatif.",
    learningSteps: [
      "Hitung hasil kali atau hasil bagi nilai mutlaknya.",
      "Periksa apakah tanda kedua bilangan sama atau berbeda.",
      "Pasang tanda hasil sesuai aturan tanda.",
    ],
    coaching:
      "Tentukan besar hasil dan tandanya secara terpisah agar tidak tertukar.",
    reflection:
      "Uji lagi aturan tanda, lalu periksa hasil kali dengan operasi kebalikan.",
  },
  "integer-divide": {
    focus:
      "Pembagian bilangan bulat mengikuti aturan tanda perkalian. Membagi nilai mutlak terlebih dahulu membuat tanda jawaban lebih mudah ditentukan.",
    learningSteps: [
      "Bagi nilai mutlak bilangan yang diketahui.",
      "Tentukan tanda berdasarkan kesamaan tanda pembagi dan bilangan yang dibagi.",
      "Periksa hasil dengan mengalikannya kembali.",
    ],
    coaching:
      "Pastikan contoh pembagian yang dipilih habis dibagi agar tidak muncul sisa.",
    reflection:
      "Kalikan hasil bagi dengan pembagi; hasilnya harus kembali ke bilangan semula.",
  },
  "integer-mixed": {
    focus:
      "Urutan operasi menjaga agar satu ekspresi memiliki satu hasil yang konsisten. Operasi kali dan bagi dikerjakan sebelum tambah dan kurang.",
    learningSteps: [
      "Kerjakan bagian di dalam tanda kurung jika ada.",
      "Selesaikan perkalian atau pembagian dari kiri ke kanan.",
      "Selesaikan penjumlahan atau pengurangan dan periksa setiap baris.",
    ],
    coaching:
      "Jangan menghitung ekspresi hanya dari kiri ke kanan jika tingkat operasinya berbeda.",
    reflection:
      "Tandai operasi yang dikerjakan lebih dahulu dan pastikan urutannya tepat.",
  },
  "fraction-review": {
    focus:
      "Pecahan menunjukkan bagian dari satu keseluruhan. Penyebut menyatakan banyak bagian sama besar, sementara pembilang menyatakan banyak bagian yang dipilih.",
    learningSteps: [
      "Kenali pembilang dan penyebut pecahan.",
      "Ubah pecahan ke bentuk desimal atau persen dengan pembagian atau penyetaraan.",
      "Periksa apakah nilainya tetap berada antara nol dan satu untuk pecahan biasa.",
    ],
    coaching:
      "Untuk mengubah pecahan ke persen, cari pecahan senilai dengan penyebut $100$ atau kalikan bentuk desimal dengan $100\\%$.",
    reflection:
      "Bandingkan ketiga bentuk bilangan dan pastikan semuanya mewakili bagian yang sama.",
  },
  "fraction-add-subtract": {
    focus:
      "Pecahan hanya dapat dijumlahkan atau dikurangkan langsung jika penyebutnya sama. Jika berbeda, ubah menjadi pecahan senilai dengan penyebut yang sama.",
    learningSteps: [
      "Cari penyebut sama yang mudah digunakan.",
      "Ubah setiap pecahan tanpa mengubah nilainya.",
      "Hitung pembilang, pertahankan penyebut, lalu sederhanakan.",
    ],
    coaching:
      "Mengubah penyebut berarti mengalikan pembilang dengan faktor yang sama.",
    reflection:
      "Pastikan penyebut sama sebelum menghitung dan sederhanakan hasil akhirnya.",
  },
  "fraction-multiply": {
    focus:
      "Perkalian pecahan mengalikan pembilang dengan pembilang dan penyebut dengan penyebut. Hasil dapat disederhanakan sebelum atau sesudah perkalian.",
    learningSteps: [
      "Tulis kedua pecahan dalam bentuk pembilang dan penyebut.",
      "Kalikan pembilang dan kalikan penyebut.",
      "Sederhanakan hasil dan periksa ukurannya.",
    ],
    coaching:
      "Untuk perkalian dua pecahan biasa yang nilainya di bawah satu, hasilnya tidak lebih besar dari kedua faktor.",
    reflection:
      "Periksa bahwa pembilang dan penyebut dikalikan pada posisi yang benar.",
  },
  "fraction-divide": {
    focus:
      "Pembagian pecahan dilakukan dengan mengalikan pecahan pertama dengan kebalikan pecahan kedua. Cara ini mempertahankan makna pembagian sebagai mencari banyak kelompok.",
    learningSteps: [
      "Tulis pecahan pertama seperti semula.",
      "Balik pecahan kedua dan ubah tanda bagi menjadi kali.",
      "Kalikan, sederhanakan, lalu periksa dengan perkalian balik.",
    ],
    coaching: "Pecahan kebalikan menukar posisi pembilang dan penyebut.",
    reflection:
      "Pastikan pecahan yang dibalik adalah pembagi, bukan pecahan yang dibagi.",
  },
  decimal: {
    focus:
      "Angka di belakang koma menyatakan bagian persepuluhan, perseratusan, dan seterusnya. Menyusun koma sejajar menjaga nilai tempat tetap sesuai saat menjumlahkan atau mengurangkan.",
    learningSteps: [
      "Tentukan operasi dan nilai tempat setiap angka.",
      "Sejajarkan koma; tambahkan nol jika perlu.",
      "Hitung, tulis koma pada posisi yang benar, lalu cek perkiraan.",
    ],
    coaching:
      "Pada perkalian desimal, jumlah angka di belakang koma pada hasil mengikuti jumlah tempat desimal dari kedua faktor.",
    reflection:
      "Taksir jawabannya dan pastikan posisi koma membuat hasil masuk akal.",
  },
  "mixed-number": {
    focus:
      "Pecahan, desimal, dan persen dapat saling diubah. Menyamakan bentuk bilangan sebelum operasi membantu menghindari kesalahan nilai.",
    learningSteps: [
      "Tentukan bentuk bilangan yang paling praktis untuk operasi.",
      "Ubah nilai lain ke bentuk tersebut dengan kesetaraan yang tepat.",
      "Kerjakan sesuai urutan operasi dan ubah hasil ke bentuk yang diminta.",
    ],
    coaching:
      "$25\\%=\\frac{25}{100}=\\frac{1}{4}=0{,}25$; pilih bentuk yang memudahkan hitungan.",
    reflection:
      "Pastikan perubahan bentuk tidak mengubah nilai dan satuan persen tetap ditulis.",
  },
  ratio: {
    focus:
      "Perbandingan membandingkan dua besaran secara berurutan. Rasio setara diperoleh dengan mengalikan atau membagi kedua suku dengan bilangan yang sama.",
    learningSteps: [
      "Tentukan dua kelompok yang dibandingkan dan urutannya.",
      "Tuliskan rasio dengan satuan yang sejenis.",
      "Sederhanakan kedua suku menggunakan faktor yang sama.",
    ],
    coaching:
      "Rasio $6:9$ dapat disederhanakan dengan membagi kedua suku dengan $3$, menjadi $2:3$.",
    reflection: "Periksa bahwa rasio akhir tetap mempertahankan urutan awal.",
  },
  "direct-ratio": {
    focus:
      "Pada perbandingan senilai, rasio antara dua besaran tetap. Faktor pengali dari satu nilai harus diterapkan pada nilai pasangannya.",
    learningSteps: [
      "Catat pasangan nilai yang diketahui.",
      "Cari faktor perubahan dari besaran pertama.",
      "Gunakan faktor yang sama untuk menemukan nilai pasangannya.",
    ],
    coaching:
      "Tabel perbandingan membantu memastikan setiap baris menunjukkan pasangan yang sepadan.",
    reflection:
      "Cek dengan membandingkan rasio pasangan sebelum dan sesudah perubahan.",
  },
  "inverse-ratio": {
    focus:
      "Pada perbandingan berbalik nilai, hasil kali dua besaran tetap. Jika satu nilai dikalikan suatu faktor, nilai pasangannya dibagi dengan faktor tersebut.",
    learningSteps: [
      "Kenali dua besaran yang bergerak berlawanan.",
      "Kalikan pasangan awal untuk mendapat nilai tetap.",
      "Bagi nilai tetap dengan besaran baru untuk mencari pasangan berikutnya.",
    ],
    coaching:
      "Gunakan contoh pekerjaan yang sama: jumlah pekerja dikali jumlah hari tetap.",
    reflection:
      "Pastikan nilai yang bertambah menyebabkan nilai pasangannya berkurang.",
  },
  scale: {
    focus:
      "Skala peta membandingkan ukuran gambar dengan ukuran sebenarnya. Satuan harus disamakan dahulu, lalu faktor skala digunakan untuk mengubah jarak.",
    learningSteps: [
      "Baca angka skala dan satuan pada soal.",
      "Samakan satuan jarak peta dan jarak sebenarnya.",
      "Kalikan atau bagi dengan faktor skala sesuai arah pertanyaan.",
    ],
    coaching:
      "Untuk skala $1:100.000$, jarak $1$ cm pada peta sama dengan $100.000$ cm atau $1$ km sebenarnya.",
    reflection:
      "Periksa apakah jarak sebenarnya lebih besar daripada jarak pada peta.",
  },
  "solid-features": {
    focus:
      "Ciri bangun ruang dapat dikenali dengan menghitung sisi, rusuk, dan titik sudut. Bentuk alasnya membantu membedakan bangun prisma dan limas.",
    learningSteps: [
      "Kenali bentuk alas dan sisi tegaknya.",
      "Hitung bidang sisi, garis pertemuan sisi, lalu titik pertemuannya.",
      "Cocokkan jumlah tersebut dengan nama bangun ruang.",
    ],
    coaching:
      "Tabung memiliki dua sisi datar berbentuk lingkaran dan satu sisi lengkung; tabung tidak memiliki titik sudut.",
    reflection:
      "Pastikan sisi lengkung tidak dihitung sebagai rusuk atau titik sudut.",
  },
  nets: {
    focus:
      "Jaring-jaring memuat seluruh sisi bangun ruang dalam keadaan terbuka. Jumlah dan bentuk sisi harus sesuai dengan bangun yang akan dibentuk.",
    learningSteps: [
      "Hitung banyak sisi yang dibutuhkan bangun ruang.",
      "Periksa bentuk dan ukuran setiap sisi.",
      "Bayangkan melipat sisi-sisi di sekitar alas tanpa menumpuk.",
    ],
    coaching:
      "Kubus memerlukan enam persegi; tabung memerlukan dua lingkaran dan satu persegi panjang.",
    reflection:
      "Periksa apakah semua sisi dapat menutup bangun tanpa celah atau tumpang tindih.",
  },
  volume: {
    focus:
      "Volume kubus atau balok dapat dibayangkan sebagai banyak kubus satuan dalam satu lapisan dikalikan banyak lapisan.",
    learningSteps: [
      "Tentukan panjang, lebar, dan tinggi.",
      "Gunakan rumus kubus $V=s^3$ atau balok $V=p\\times l\\times t$.",
      "Hitung hasil dan tulis satuan kubik.",
    ],
    coaching:
      "Pastikan ketiga ukuran memakai satuan yang sama sebelum dikalikan.",
    reflection:
      "Periksa bahwa satuan akhir berpangkat tiga dan hasil sesuai perkiraan.",
  },
  prism: {
    focus:
      "Prisma memiliki dua alas yang sejajar dan kongruen. Ruang di dalamnya sama dengan luas satu alas yang diperpanjang sepanjang tinggi prisma.",
    learningSteps: [
      "Kenali bentuk dan ukuran alas prisma.",
      "Hitung luas alas menggunakan rumus bangun datar yang sesuai.",
      "Kalikan luas alas dengan tinggi prisma.",
    ],
    coaching:
      "Untuk prisma segitiga, hitung luas segitiga alas terlebih dahulu.",
    reflection:
      "Pastikan tinggi prisma adalah jarak antara kedua alas, bukan sisi miring alas.",
  },
  cylinder: {
    focus:
      "Tabung dapat dipandang sebagai tumpukan lingkaran yang sama. Banyaknya ruang diperoleh dari luas satu lingkaran alas dikalikan tinggi.",
    learningSteps: [
      "Tentukan jari-jari lingkaran alas dan tinggi tabung.",
      "Hitung luas alas dengan $\\pi r^2$.",
      "Kalikan luas alas dengan tinggi dan tulis satuan kubik.",
    ],
    coaching:
      "Jika yang diketahui diameter, bagi dua dahulu untuk memperoleh jari-jari.",
    reflection:
      "Periksa kembali penggunaan jari-jari dan tuliskan hasil dalam satuan kubik.",
  },
  "surface-area": {
    focus:
      "Luas permukaan merupakan jumlah luas seluruh bidang yang terlihat jika bangun dibuka menjadi jaring-jaring.",
    learningSteps: [
      "Kelompokkan sisi yang berukuran sama.",
      "Hitung luas setiap kelompok sisi.",
      "Jumlahkan semuanya dan gunakan satuan persegi.",
    ],
    coaching:
      "Kubus memiliki enam sisi sama luas; balok memiliki tiga pasang sisi berukuran sama.",
    reflection:
      "Pastikan setiap sisi luar dihitung satu kali dan satuan akhirnya persegi.",
  },
  "plane-review": {
    focus:
      "Rumus bangun datar bergantung pada informasi yang diketahui. Keliling menghitung batas luar, sementara luas menghitung permukaan bagian dalam.",
    learningSteps: [
      "Tentukan bentuk bangun dan apa yang ditanyakan.",
      "Pilih rumus keliling atau luas yang sesuai.",
      "Masukkan ukuran, hitung, lalu tulis satuan yang tepat.",
    ],
    coaching:
      "Jangan tertukar: keliling memakai satuan cm, luas memakai satuan $\\text{cm}^2$.",
    reflection: "Cocokkan rumus dan satuan akhir dengan besaran yang diminta.",
  },
  "circle-elements": {
    focus:
      "Pusat lingkaran menjadi acuan untuk mengukur jari-jari dan diameter. Busur adalah bagian dari keliling, sedangkan tali busur menghubungkan dua titik tepi.",
    learningSteps: [
      "Temukan titik pusat lingkaran.",
      "Bedakan garis dari pusat ke tepi dan garis tepi-ke-tepi yang melewati pusat.",
      "Gunakan hubungan diameter dua kali jari-jari.",
    ],
    coaching: "Diameter merupakan tali busur terpanjang karena melewati pusat.",
    reflection: "Periksa bahwa jari-jari hanya setengah diameter.",
  },
  circumference: {
    focus:
      "Keliling lingkaran berbanding lurus dengan diameternya. Gunakan $K=\\pi d$ atau $K=2\\pi r$ sesuai ukuran yang diketahui.",
    learningSteps: [
      "Tentukan apakah yang diketahui jari-jari atau diameter.",
      "Pilih nilai $\\pi$ yang sesuai dengan ukuran.",
      "Hitung keliling dan tuliskan satuan panjang.",
    ],
    coaching:
      "Jika jari-jari kelipatan $7$, gunakan $\\pi=\\frac{22}{7}$ agar perhitungan mudah.",
    reflection:
      "Pastikan yang dihitung adalah panjang keliling, bukan luas lingkaran.",
  },
  "circle-area": {
    focus:
      "Luas lingkaran ditentukan oleh jari-jari kuadrat. Jika jari-jari menjadi dua kali, luasnya menjadi empat kali lebih besar.",
    learningSteps: [
      "Temukan jari-jari; ubah diameter menjadi setengahnya jika perlu.",
      "Hitung kuadrat jari-jari.",
      "Kalikan dengan $\\pi$ dan tulis satuan persegi.",
    ],
    coaching: "Kuadratkan jari-jari sebelum mengalikan dengan $\\pi$.",
    reflection:
      "Pastikan memakai satuan luas dan tidak menggunakan diameter langsung sebagai $r$.",
  },
  composite: {
    focus:
      "Bangun gabungan dapat diselesaikan dengan membaginya menjadi bentuk sederhana. Untuk bagian yang hilang, kurangi luas potongan dari luas keseluruhan.",
    learningSteps: [
      "Gambar atau tandai bentuk sederhana penyusunnya.",
      "Hitung luas masing-masing bagian atau bagian yang dipotong.",
      "Jumlahkan atau kurangkan sesuai bentuk gabungan.",
    ],
    coaching:
      "Pastikan ukuran potongan dan ukuran keseluruhan menggunakan satuan yang sama.",
    reflection:
      "Tinjau gambar dan pastikan semua bagian dihitung tepat satu kali.",
  },
  "data-collect": {
    focus:
      "Data lebih mudah dibaca setelah dikelompokkan dan ditampilkan dalam tabel. Tally atau turus membantu mencatat kemunculan setiap kategori.",
    learningSteps: [
      "Tuliskan kategori yang akan diamati.",
      "Catat setiap data pada kategori yang sesuai.",
      "Hitung frekuensi dan cocokkan jumlahnya dengan data awal.",
    ],
    coaching: "Kelompokkan data dengan kategori yang tidak tumpang tindih.",
    reflection: "Jumlah seluruh frekuensi harus sama dengan jumlah pengamatan.",
  },
  mean: {
    focus:
      "Mean atau rata-rata membagi jumlah seluruh nilai secara merata kepada banyak data.",
    learningSteps: [
      "Jumlahkan semua nilai data.",
      "Hitung banyaknya data.",
      "Bagi jumlah nilai dengan banyak data.",
    ],
    coaching:
      "Satu nilai ekstrem dapat mengubah mean, jadi perhatikan semua data yang diberikan.",
    reflection:
      "Kalikan mean dengan banyak data; hasilnya harus sama dengan jumlah semula.",
  },
  median: {
    focus:
      "Median membagi data terurut menjadi dua bagian. Letak tengah ditentukan oleh banyaknya data, sehingga pengurutan merupakan langkah wajib.",
    learningSteps: [
      "Urutkan data dari terkecil ke terbesar.",
      "Tentukan satu nilai tengah atau dua nilai tengah.",
      "Jika ada dua nilai tengah, hitung rata-ratanya.",
    ],
    coaching:
      "Untuk banyak data genap, jangan memilih salah satu dari dua nilai tengah saja.",
    reflection: "Periksa kembali urutan dan posisi median.",
  },
  mode: {
    focus:
      "Modus menunjukkan nilai dengan frekuensi tertinggi. Untuk menemukannya, bandingkan banyak kemunculan setiap nilai.",
    learningSteps: [
      "Kelompokkan nilai yang sama.",
      "Hitung frekuensi setiap nilai.",
      "Pilih nilai dengan frekuensi paling besar.",
    ],
    coaching:
      "Jika dua nilai memiliki frekuensi tertinggi yang sama, keduanya dapat menjadi modus.",
    reflection:
      "Pastikan jawaban memang muncul paling sering, bukan sekadar nilai terbesar.",
  },
  charts: {
    focus:
      "Berbagai diagram menyajikan data dengan cara berbeda. Batang membandingkan kategori, garis memperlihatkan perubahan, dan lingkaran membagi keseluruhan.",
    learningSteps: [
      "Baca judul, label, dan satuan diagram.",
      "Cari nilai atau kategori yang diperlukan.",
      "Lakukan perbandingan atau perhitungan sesuai pertanyaan.",
    ],
    coaching:
      "Perhatikan skala sumbu; satu garis pada diagram belum tentu bernilai satu.",
    reflection: "Cocokkan kesimpulan dengan angka yang ditunjukkan diagram.",
  },
  "chance-events": {
    focus:
      "Kejadian pasti selalu terjadi dalam kondisi yang ditentukan. Kejadian mungkin memiliki peluang, sedangkan kejadian mustahil tidak dapat terjadi.",
    learningSteps: [
      "Daftar kemungkinan hasil dari situasi.",
      "Tentukan apakah kejadian mencakup semua, sebagian, atau tidak satu pun hasil.",
      "Pilih istilah pasti, mungkin, atau mustahil.",
    ],
    coaching:
      "Jawaban bergantung pada kondisi yang disebutkan, jadi baca konteks dengan teliti.",
    reflection:
      "Pastikan ada atau tidaknya hasil yang mendukung kejadian tersebut.",
  },
  "chance-scale": {
    focus:
      "Skala peluang membentang dari $0$ untuk mustahil sampai $1$ untuk pasti. Kejadian yang lebih mungkin mendapat nilai lebih dekat ke $1$.",
    learningSteps: [
      "Tentukan banyak hasil yang mendukung kejadian.",
      "Bandingkan dengan seluruh hasil yang mungkin.",
      "Tempatkan peluang pada skala $0$ sampai $1$.",
    ],
    coaching:
      "Peluang $\\frac{1}{2}$ berada tepat di tengah antara mustahil dan pasti.",
    reflection:
      "Peluang harus berada antara $0$ dan $1$, termasuk kedua batasnya.",
  },
  probability: {
    focus:
      "Jika setiap hasil sama mungkin, peluang suatu kejadian adalah banyak hasil yang diinginkan dibagi banyak seluruh hasil yang mungkin.",
    learningSteps: [
      "Tentukan semua hasil yang mungkin.",
      "Hitung hasil yang sesuai dengan kejadian.",
      "Bentuk pecahan peluang dan sederhanakan.",
    ],
    coaching:
      "Pada dadu bersisi enam yang adil, setiap mata dadu memiliki peluang yang sama.",
    reflection:
      "Pastikan penyebut memuat semua kemungkinan hasil, bukan hanya hasil yang diinginkan.",
  },
};

const formatNumber = (value: number) =>
  Number(value.toFixed(2)).toLocaleString("id-ID", {
    maximumFractionDigits: 2,
  });
const mathValue = (value: number) => formatNumber(value).replace(",", "{,}");
const mathNumber = (value: number) => `$${mathValue(value)}$`;
const mathWithUnit = (value: number, unit: string) => {
  const latexUnit =
    unit === "cm^3"
      ? "\\text{cm}^3"
      : unit === "cm^2"
        ? "\\text{cm}^2"
        : `\\text{${unit}}`;
  return `$${mathValue(value)}\\,${latexUnit}$`;
};
const gcd = (a: number, b: number): number =>
  b === 0 ? Math.abs(a) : gcd(b, a % b);
const fractionText = (numerator: number, denominator: number) => {
  const sign = denominator < 0 ? -1 : 1;
  const common = gcd(Math.abs(numerator), Math.abs(denominator));
  const top = (numerator / common) * sign;
  const bottom = Math.abs(denominator) / common;
  return bottom === 1 ? mathNumber(top) : `$\\frac{${top}}{${bottom}}$`;
};
const difficulty = (index: number): Grade6Example["difficulty"] =>
  index < 2 ? "Mudah" : index < 4 ? "Sedang" : "Sulit";
const numericChoices = (answer: number, unit = "") => {
  const delta = Math.max(1, Math.round(Math.abs(answer) * 0.1));
  const values = new Set([answer, answer + delta, answer - delta]);
  for (let multiplier = 2; values.size < 3; multiplier++) {
    values.add(answer + delta * multiplier);
  }
  return [...values].map((value) =>
    unit ? mathWithUnit(value, unit) : mathNumber(value),
  );
};
const uniqueChoices = (answer: string, alternatives: string[]) =>
  [...new Set([answer, ...alternatives])].slice(0, 3);
const fractionChoices = (numerator: number, denominator: number) => {
  const answer = fractionText(numerator, denominator);
  return uniqueChoices(answer, [
    fractionText(numerator + 1, denominator),
    fractionText(numerator, denominator + 1),
    fractionText(numerator + 2, denominator + 1),
  ]);
};
const cleanFraction = (numerator: number, denominator: number) => {
  const common = gcd(Math.abs(numerator), Math.abs(denominator));
  return [numerator / common, denominator / common] as const;
};

type Generated = Pick<
  Grade6Example,
  "question" | "answer" | "choices" | "steps"
> & {
  explanationIntro: string;
  selfCheck: string;
};

function generateExample(kind: LessonKind, index: number): Generated {
  const n = index + 1;
  let question = "";
  let answer = "";
  let choices: string[] = [];
  let steps: string[] = [];
  let explanationIntro = "";
  let selfCheck = "";
  const setNumeric = (result: number, unit = "") => {
    answer = unit ? mathWithUnit(result, unit) : mathNumber(result);
    choices = numericChoices(result, unit);
  };
  const setFraction = (top: number, bottom: number) => {
    const [numerator, denominator] = cleanFraction(top, bottom);
    answer = fractionText(numerator, denominator);
    choices = fractionChoices(numerator, denominator);
  };

  switch (kind) {
    case "integer-intro": {
      const degrees = 3 + n * 2;
      const direction = index % 2 === 0 ? "turun" : "naik";
      const result = direction === "turun" ? -degrees : degrees;
      question = `Suhu mula-mula $0^\\circ\\text{C}$. Suhu ${direction} $${degrees}^\\circ\\text{C}$. Bilangan bulat yang menyatakan perubahan suhu adalah ...`;
      answer = mathNumber(result);
      choices = uniqueChoices(answer, [mathNumber(-result), mathNumber(0)]);
      steps = [
        `Titik acuan suhu mula-mula adalah $0^\\circ\\text{C}$.`,
        `${direction === "turun" ? "Turun" : "Naik"} berarti bergerak ${direction === "turun" ? "di bawah" : "di atas"} titik nol.`,
        `Perubahan suhu ditulis sebagai ${mathNumber(result)}.`,
      ];
      explanationIntro =
        "Tanda positif atau negatif menceritakan arah perubahan terhadap titik acuan.";
      selfCheck = "Cocokkan tanda dengan kata naik atau turun pada soal.";
      break;
    }
    case "integer-compare": {
      const a = -15 + n * 2;
      const b = 8 - n * 3;
      const relation = a < b ? "<" : a > b ? ">" : "=";
      question = `Bandingkan $${a}$ dan $${b}$ dengan tanda $<$, $>$, atau $=$.`;
      answer = `$${a}${relation}${b}$`;
      choices = uniqueChoices(answer, [
        `$${a}${relation === "<" ? ">" : "<"}${b}$`,
        `$${a}=${b}$`,
      ]);
      steps = [
        `Bayangkan kedua bilangan pada garis bilangan; nilai yang lebih ke kanan lebih besar.`,
        `${mathNumber(a)} berada ${a < b ? "di kiri" : a > b ? "di kanan" : "di posisi yang sama dengan"} ${mathNumber(b)}.`,
        `Maka hubungan yang benar adalah $${a}${relation}${b}$.`,
      ];
      explanationIntro =
        "Garis bilangan menunjukkan nilai secara visual, termasuk untuk bilangan negatif.";
      selfCheck = "Tanda buka menghadap ke bilangan yang lebih besar.";
      break;
    }
    case "integer-add": {
      const pairs: [number, number][] = [
        [7 + n, -3],
        [-12, 4 + n],
        [-5 - n, -2 - n],
        [16 + n, -9 - n],
        [-18 - n, 11 + n],
      ];
      const [a, b] = pairs[index];
      const result = a + b;
      question = `Hitung $${a}+(${b})$.`;
      setNumeric(result);
      steps = [
        `Kedua suku bertanda ${Math.sign(a) === Math.sign(b) ? "sama" : "berbeda"}, jadi tentukan besar hasil dan tandanya.`,
        `Jumlah nilai bertanda tersebut adalah $${a}+(${b})=${result}$.`,
        `Hasil penjumlahannya ${mathNumber(result)}.`,
      ];
      explanationIntro =
        "Penjumlahan bilangan bertanda dapat dipahami sebagai gerak pada garis bilangan.";
      selfCheck =
        "Periksa apakah arah gerak terakhir sesuai dengan tanda hasil.";
      break;
    }
    case "integer-subtract": {
      const pairs: [number, number][] = [
        [9 + n, 4],
        [3, 8 + n],
        [-5, -2 - n],
        [7 + n, -6],
        [-12 - n, 5 + n],
      ];
      const [a, b] = pairs[index];
      const result = a - b;
      question = `Hitung $${a}-(${b})$.`;
      setNumeric(result);
      steps = [
        `Ubah pengurangan menjadi penjumlahan lawan: $${a}-(${b})=${a}+(${-b})$.`,
        `Hitung penjumlahan tersebut: $${a}+(${-b})=${result}$.`,
        `Jadi, hasilnya ${mathNumber(result)}.`,
      ];
      explanationIntro =
        "Mengurangi sebuah bilangan berarti menambahkan lawan bilangan tersebut.";
      selfCheck =
        "Pastikan tanda bilangan pengurang sudah dibalik saat diubah.";
      break;
    }
    case "integer-multiply": {
      if (index % 2 === 0) {
        const a = index + 3;
        const b = index === 2 ? 5 : -4;
        const result = a * b;
        question = `Hitung $${a}\\times(${b})$.`;
        setNumeric(result);
        steps = [
          `Kalikan nilai mutlaknya: $|${a}|\\times|${b}|=${Math.abs(result)}$.`,
          `Tandanya ${Math.sign(a) === Math.sign(b) ? "sama" : "berbeda"}, sehingga hasil kali bertanda ${result < 0 ? "negatif" : "positif"}.`,
          `Hasilnya ${mathNumber(result)}.`,
        ];
      } else {
        const divisor = index + 2;
        const quotient = index + 4;
        const result = index % 4 === 1 ? -quotient : quotient;
        const signedDividend = result * divisor;
        question = `Hitung $${signedDividend}\\div${divisor}$.`;
        setNumeric(result);
        steps = [
          `Bagi nilai mutlak: $${Math.abs(signedDividend)}\\div${divisor}=${quotient}$.`,
          `Tandanya ${signedDividend < 0 ? "berbeda" : "sama"}, sehingga hasil bagi ${signedDividend < 0 ? "negatif" : "positif"}.`,
          `Jadi, hasilnya ${mathNumber(result)}.`,
        ];
      }
      explanationIntro =
        "Perkalian dan pembagian memakai aturan tanda yang sama.";
      selfCheck = "Kalikan kembali hasil bagi atau tinjau lagi kesamaan tanda.";
      break;
    }
    case "integer-divide": {
      const divisor = n + 2;
      const quotient = n + 5;
      const sign = index % 2 === 0 ? -1 : 1;
      const dividend = divisor * quotient * sign;
      const result = dividend / divisor;
      question = `Hitung $${dividend}\\div${divisor}$.`;
      setNumeric(result);
      steps = [
        `Bagi nilai mutlaknya: $${Math.abs(dividend)}\\div${divisor}=${quotient}$.`,
        `Tandanya ${sign < 0 ? "berbeda" : "sama"}, sehingga hasil bertanda ${sign < 0 ? "negatif" : "positif"}.`,
        `Hasilnya ${mathNumber(result)}.`,
      ];
      explanationIntro =
        "Pisahkan pekerjaan menjadi menghitung besar hasil dan menentukan tandanya.";
      selfCheck = "Periksa dengan mengalikan hasil bagi dengan pembagi.";
      break;
    }
    case "integer-mixed": {
      const a = 18 + n * 2;
      const b = 3 + n;
      const c = 4 + n;
      const result = a - b * c;
      question = `Hitung $${a}-${b}\\times${c}$.`;
      setNumeric(result);
      steps = [
        `Kerjakan perkalian terlebih dahulu: $${b}\\times${c}=${b * c}$.`,
        `Kurangkan hasilnya dari bilangan pertama: $${a}-${b * c}=${result}$.`,
        `Jadi, hasil operasi campuran adalah ${mathNumber(result)}.`,
      ];
      explanationIntro =
        "Perkalian harus diselesaikan sebelum pengurangan, walaupun letaknya di sebelah kanan.";
      selfCheck =
        "Pastikan operasi kali selesai sebelum mengerjakan pengurangan.";
      break;
    }
    case "fraction-review": {
      const items = [
        { top: 1, bottom: 2 },
        { top: 1, bottom: 4 },
        { top: 3, bottom: 4 },
        { top: 2, bottom: 5 },
        { top: 3, bottom: 5 },
      ];
      const { top, bottom } = items[index];
      const decimal = top / bottom;
      const percent = decimal * 100;
      question = `Ubah ${fractionText(top, bottom)} menjadi persen.`;
      answer = `$${formatNumber(percent)}\\%$`;
      choices = uniqueChoices(answer, [
        `$${formatNumber(percent / 10)}\\%$`,
        `$${formatNumber(Math.min(100, percent + 10))}\\%$`,
      ]);
      steps = [
        `Kalikan pembilang dan penyebut agar penyebutnya menjadi $100$, atau gunakan desimal yang setara.`,
        `$${top}\\div${bottom}=${mathValue(decimal)}$, lalu $${mathValue(decimal)}\\times100\\%=${formatNumber(percent)}\\%$.`,
        `Jadi, ${fractionText(top, bottom)} sama dengan $${formatNumber(percent)}\\%$.`,
      ];
      explanationIntro =
        "Persen menyatakan banyaknya bagian dari seratus bagian yang sama.";
      selfCheck = "Nilai persen harus sesuai dengan besar pecahan semula.";
      break;
    }
    case "fraction-add-subtract": {
      const items: [number, number, number, number][] = [
        [1, 4, 2, 4],
        [1, 3, 1, 6],
        [3, 5, 1, 10],
        [5, 6, 1, 4],
        [7, 8, 1, 3],
      ];
      const [a, b, c, d] = items[index];
      const isSubtract = index % 2 === 1;
      const top = isSubtract ? a * d - c * b : a * d + c * b;
      const bottom = b * d;
      const [resultTop, resultBottom] = cleanFraction(top, bottom);
      question = `${isSubtract ? "Hitung" : "Jumlahkan"} ${fractionText(a, b)} ${isSubtract ? "-" : "+"} ${fractionText(c, d)}.`;
      setFraction(resultTop, resultBottom);
      steps = [
        `Samakan penyebut: ${fractionText(a, b)} ${isSubtract ? "-" : "+"} ${fractionText(c, d)} = ${fractionText(a * d, bottom)} ${isSubtract ? "-" : "+"} ${fractionText(c * b, bottom)}.`,
        `Hitung pembilangnya: $${a * d}${isSubtract ? "-" : "+"}${c * b}=${top}$, sedangkan penyebut tetap $${bottom}$.`,
        `Sederhanakan ${fractionText(top, bottom)} menjadi ${answer}.`,
      ];
      explanationIntro =
        "Penyebut sama berarti ukuran bagian pecahannya sama, sehingga pembilang dapat dihitung.";
      selfCheck =
        "Pastikan hasil akhir sudah disederhanakan dan penyebut tidak dijumlahkan.";
      break;
    }
    case "fraction-multiply":
    case "fraction-divide": {
      const items: [number, number, number, number][] = [
        [1, 2, 2, 3],
        [2, 5, 3, 4],
        [3, 7, 2, 3],
        [4, 5, 5, 8],
        [5, 6, 3, 10],
      ];
      const [a, b, c, d] = items[index];
      const isDivide = kind === "fraction-divide";
      const top = isDivide ? a * d : a * c;
      const bottom = isDivide ? b * c : b * d;
      const [resultTop, resultBottom] = cleanFraction(top, bottom);
      question = `Hitung ${fractionText(a, b)} ${isDivide ? "dibagi" : "dikali"} ${fractionText(c, d)}.`;
      setFraction(resultTop, resultBottom);
      steps = isDivide
        ? [
            `Balik pecahan pembagi: ${fractionText(c, d)} menjadi ${fractionText(d, c)}.`,
            `Ubah pembagian menjadi perkalian: kalikan ${fractionText(a, b)} dengan ${fractionText(d, c)} sehingga diperoleh ${fractionText(top, bottom)}.`,
            `Sederhanakan hasilnya menjadi ${answer}.`,
          ]
        : [
            `Kalikan pembilang: $${a}\\times${c}=${a * c}$ dan penyebut: $${b}\\times${d}=${b * d}$.`,
            `Hasil perkalian awal adalah ${fractionText(top, bottom)}.`,
            `Sederhanakan menjadi ${answer}.`,
          ];
      explanationIntro = isDivide
        ? "Pembagian pecahan menjadi lebih mudah setelah pembagi dibalik."
        : "Kalikan pembilang dan penyebut pada posisi yang sama.";
      selfCheck = isDivide
        ? "Pastikan yang dibalik hanya pecahan kedua."
        : "Pastikan faktor pembilang tidak tertukar dengan faktor penyebut.";
      break;
    }
    case "decimal": {
      const cases: [number, number, "+" | "-" | "\\times" | "\\div"][] = [
        [1.2, 0.3, "+"],
        [5.6, 2.1, "-"],
        [1.2, 3, "\\times"],
        [4.8, 2, "\\div"],
        [2.35, 1.2, "+"],
      ];
      const [a, b, operation] = cases[index];
      const result =
        operation === "+"
          ? a + b
          : operation === "-"
            ? a - b
            : operation === "\\times"
              ? a * b
              : a / b;
      const rounded = Number(result.toFixed(2));
      question = `Hitung $${mathValue(a)}${operation}${mathValue(b)}$.`;
      setNumeric(rounded);
      steps = [
        `Perhatikan nilai tempat desimal pada kedua bilangan.`,
        operation === "+" || operation === "-"
          ? `Sejajarkan koma lalu hitung: $${formatNumber(a)}${operation}${formatNumber(b)}=${formatNumber(rounded)}$.`
          : `Hitung seperti bilangan biasa dan pertahankan nilai tempat: $${formatNumber(a)}${operation}${formatNumber(b)}=${formatNumber(rounded)}$.`,
        `Jadi, hasilnya ${mathNumber(rounded)}.`,
      ];
      explanationIntro =
        "Koma desimal menunjukkan nilai tempat, jadi posisinya harus dijaga saat berhitung.";
      selfCheck = "Taksir hasil untuk memastikan letak koma sudah masuk akal.";
      break;
    }
    case "mixed-number": {
      const cases = [
        {
          question: "Berapakah $25\\%$ dari $80$?",
          answer: 20,
          step: "$25\\%=\\frac{1}{4}$, lalu $\\frac{1}{4}\\times80=20$.",
        },
        {
          question: "Ubah $0{,}6$ menjadi persen.",
          answer: 60,
          step: "$0{,}6\\times100\\%=60\\%$.",
        },
        {
          question: "Hitung $\\frac{1}{2}+0{,}25$.",
          answer: 0.75,
          step: "$\\frac{1}{2}=0{,}5$, lalu $0{,}5+0{,}25=0{,}75$.",
        },
        {
          question: "Berapakah $10\\%$ dari $150$?",
          answer: 15,
          step: "$10\\%=\\frac{10}{100}$, lalu $\\frac{10}{100}\\times150=15$.",
        },
        {
          question: "Ubah $\\frac{3}{5}$ menjadi desimal.",
          answer: 0.6,
          step: "$3\\div5=0{,}6$.",
        },
      ];
      const item = cases[index];
      question = item.question;
      setNumeric(item.answer);
      if (index === 0 || index === 3) {
        answer = `$${formatNumber(item.answer)}$`;
        choices = numericChoices(item.answer);
      } else if (index === 1) {
        answer = `$60\\%$`;
        choices = ["$60\\%$", "$6\\%$", "$600\\%$"];
      } else if (index === 2) {
        answer = "$0{,}75$";
        choices = ["$0{,}75$", "$0{,}3$", "$0{,}25$"];
      } else {
        answer = "$0{,}6$";
        choices = ["$0{,}6$", "$0{,}3$", "$0{,}8$"];
      }
      steps = [
        `Pilih bentuk yang membuat perhitungan lebih mudah.`,
        item.step,
        `Jadi, hasilnya adalah ${answer}.`,
      ];
      explanationIntro =
        "Samakan bentuk bilangan terlebih dahulu agar operasi bisa dilakukan dengan benar.";
      selfCheck =
        "Bandingkan hasil dengan nilai awal untuk memastikan konversinya wajar.";
      break;
    }
    case "ratio": {
      const pairs: [number, number][] = [
        [4, 6],
        [8, 12],
        [10, 15],
        [12, 18],
        [14, 21],
      ];
      const [a, b] = pairs[index];
      const common = gcd(a, b);
      const result = `$${a / common}:${b / common}$`;
      question = `Sederhanakan perbandingan $${a}:${b}$.`;
      answer = result;
      choices = uniqueChoices(result, [
        `$${a / common}:${b}$`,
        `$${a}:${b / common}$`,
      ]);
      steps = [
        `Cari faktor persekutuan terbesar dari $${a}$ dan $${b}$, yaitu $${common}$.`,
        `Bagi kedua suku dengan bilangan yang sama: $${a}\\div${common}:${b}\\div${common}$.`,
        `Perbandingan paling sederhana adalah ${result}.`,
      ];
      explanationIntro =
        "Rasio setara jika kedua sukunya dikalikan atau dibagi dengan faktor yang sama.";
      selfCheck =
        "Pastikan rasio hasil memiliki urutan yang sama dengan rasio awal.";
      break;
    }
    case "direct-ratio": {
      const unitBottles = 2 + n;
      const unitCups = 3 + n;
      const batches = index + 2;
      const result = unitCups * batches;
      question = `Untuk membuat ${unitBottles} botol minuman diperlukan ${unitCups} gelas sari buah. Berapa gelas sari buah untuk ${unitBottles * batches} botol dengan resep yang sama?`;
      setNumeric(result, "gelas");
      steps = [
        `Jumlah botol berubah dari $${unitBottles}$ menjadi $${unitBottles * batches}$, yaitu dikali $${batches}$.`,
        `Perbandingan senilai memakai faktor yang sama: $${unitCups}\\times${batches}=${result}$.`,
        `Diperlukan ${formatNumber(result)} gelas sari buah.`,
      ];
      explanationIntro =
        "Jika jumlah botol bertambah dengan faktor tertentu, bahan resep juga bertambah dengan faktor yang sama.";
      selfCheck =
        "Pastikan jumlah bahan bertambah, bukan berkurang, saat jumlah botol bertambah.";
      break;
    }
    case "inverse-ratio": {
      const workers = 2 + n;
      const newWorkers = workers + 2;
      const days = newWorkers * (n + 4);
      const result = (workers * days) / newWorkers;
      question = `${workers} pekerja menyelesaikan pekerjaan dalam ${days} hari. Jika ada ${newWorkers} pekerja dengan kemampuan sama, berapa hari yang diperlukan?`;
      setNumeric(result, "hari");
      steps = [
        `Hasil kali pekerja dan hari tetap: $${workers}\\times${days}=${workers * days}$.`,
        `Bagi hasil kali itu dengan banyak pekerja baru: $${workers * days}\\div${newWorkers}=${formatNumber(result)}$.`,
        `Waktu yang diperlukan adalah ${formatNumber(result)} hari.`,
      ];
      explanationIntro =
        "Jumlah pekerja dan waktu bergerak berlawanan untuk pekerjaan yang sama.";
      selfCheck =
        "Lebih banyak pekerja seharusnya membutuhkan waktu lebih singkat.";
      break;
    }
    case "scale": {
      const mapCm = 2 + n;
      const kilometers = mapCm;
      const actualCm = kilometers * 100_000;
      question = `Pada peta berskala $1:100.000$, jarak dua tempat adalah ${mapCm} cm. Berapa kilometer jarak sebenarnya?`;
      setNumeric(kilometers, "km");
      steps = [
        `Skala $1:100.000$ berarti $1$ cm pada peta mewakili $100.000$ cm sebenarnya.`,
        `Jarak sebenarnya adalah $${mapCm}\\times100.000=${formatNumber(actualCm)}$ cm.`,
        `Karena $100.000$ cm sama dengan $1$ km, jarak sebenarnya ${kilometers} km.`,
      ];
      explanationIntro =
        "Skala menghubungkan ukuran kecil pada peta dengan jarak yang jauh lebih besar di lapangan.";
      selfCheck =
        "Pastikan satuan sudah diubah dari sentimeter menjadi kilometer.";
      break;
    }
    case "solid-features": {
      const solids = [
        { name: "kubus", feature: "rusuk", count: 12 },
        { name: "balok", feature: "titik sudut", count: 8 },
        { name: "prisma segitiga", feature: "sisi", count: 5 },
        { name: "limas segiempat", feature: "rusuk", count: 8 },
        { name: "tabung", feature: "titik sudut", count: 0 },
      ];
      const solid = solids[index];
      question = `Berapa banyak ${solid.feature} pada ${solid.name}?`;
      answer = mathNumber(solid.count);
      choices = numericChoices(solid.count);
      steps = [
        `Bayangkan atau gambar ${solid.name} dengan alas dan sisi tegaknya.`,
        `Hitung setiap ${solid.feature} satu per satu tanpa menghitung bagian yang sama dua kali.`,
        `${solid.name} memiliki ${mathNumber(solid.count)} ${solid.feature}.`,
      ];
      explanationIntro =
        "Setiap jenis bangun ruang memiliki susunan sisi, rusuk, dan titik sudut yang khas.";
      selfCheck =
        "Pastikan yang dihitung adalah bagian yang ditanyakan, bukan sisi atau rusuk.";
      break;
    }
    case "nets": {
      const items = [
        {
          solid: "kubus",
          answer: "6 persegi",
          choices: ["6 persegi", "4 persegi", "6 lingkaran"],
        },
        {
          solid: "balok",
          answer: "6 persegi panjang",
          choices: [
            "6 persegi panjang",
            "4 persegi panjang",
            "2 persegi panjang",
          ],
        },
        {
          solid: "tabung",
          answer: "2 lingkaran dan 1 persegi panjang",
          choices: [
            "2 lingkaran dan 1 persegi panjang",
            "1 lingkaran dan 2 persegi panjang",
            "3 lingkaran",
          ],
        },
        {
          solid: "prisma segitiga",
          answer: "2 segitiga dan 3 persegi panjang",
          choices: [
            "2 segitiga dan 3 persegi panjang",
            "1 segitiga dan 3 persegi panjang",
            "2 segitiga dan 2 persegi panjang",
          ],
        },
        {
          solid: "limas segiempat",
          answer: "1 persegi dan 4 segitiga",
          choices: [
            "1 persegi dan 4 segitiga",
            "2 persegi dan 4 segitiga",
            "1 persegi dan 3 segitiga",
          ],
        },
      ];
      const item = items[index];
      question = `Jaring-jaring ${item.solid} tersusun dari bentuk-bentuk apa?`;
      answer = item.answer;
      choices = item.choices;
      steps = [
        `Kenali alas dan sisi tegak dari ${item.solid}.`,
        `Buka setiap sisi seolah-olah bangun tersebut dibentangkan di atas meja.`,
        `Jaring-jaringnya memuat ${item.answer}.`,
      ];
      explanationIntro =
        "Jaring-jaring menyajikan seluruh sisi bangun ruang dalam bentuk datar.";
      selfCheck =
        "Jumlah dan bentuk sisi pada jaring-jaring harus cocok dengan bangun ruangnya.";
      break;
    }
    case "volume": {
      if (index % 2 === 0) {
        const side = 3 + n;
        const result = side ** 3;
        question = `Sebuah kubus memiliki panjang rusuk ${side} cm. Berapa volumenya?`;
        setNumeric(result, "cm^3");
        steps = [
          `Gunakan rumus volume kubus, $V=s^3$.`,
          `Masukkan panjang rusuk: $V=${side}\\times${side}\\times${side}=${result}$.`,
          `Volume kubus adalah ${mathWithUnit(result, "cm^3")}.`,
        ];
      } else {
        const length = 4 + n;
        const width = 3 + n;
        const height = 2 + n;
        const result = length * width * height;
        question = `Balok berukuran panjang ${length} cm, lebar ${width} cm, dan tinggi ${height} cm. Berapa volumenya?`;
        setNumeric(result, "cm^3");
        steps = [
          `Gunakan $V=p\\times l\\times t$.`,
          `Kalikan ukuran: $${length}\\times${width}\\times${height}=${result}$.`,
          `Volume balok adalah ${mathWithUnit(result, "cm^3")}.`,
        ];
      }
      explanationIntro =
        "Volume dapat dihitung dari banyaknya ruang satuan di dalam bangun.";
      selfCheck =
        "Pastikan semua ukuran memakai satuan yang sama dan hasilnya kubik.";
      break;
    }
    case "prism": {
      const base = 6 + n * 2;
      const height = 3 + n;
      const length = 4 + n;
      const result = base * height * length;
      question = `Prisma beralas persegi panjang dengan luas alas ${base * height} cm² dan tinggi ${length} cm. Berapa volumenya?`;
      setNumeric(result, "cm^3");
      steps = [
        `Volume prisma adalah luas alas dikali tinggi prisma.`,
        `$V=${base * height}\\times${length}=${result}\\,\\text{cm}^3$.`,
        `Jadi, volume prisma tersebut ${mathWithUnit(result, "cm^3")}.`,
      ];
      explanationIntro =
        "Setiap lapisan prisma memiliki luas yang sama dengan luas alasnya.";
      selfCheck =
        "Pastikan tinggi yang dipakai adalah jarak antara kedua alas prisma.";
      break;
    }
    case "cylinder": {
      const radius = 7 * n;
      const height = n + 2;
      const result = (22 / 7) * radius * radius * height;
      question = `Tabung memiliki jari-jari ${radius} cm dan tinggi ${height} cm. Gunakan $\\pi=\\frac{22}{7}$. Berapa volumenya?`;
      setNumeric(result, "cm^3");
      steps = [
        `Gunakan rumus $V=\\pi r^2t$ dengan jari-jari $${radius}$ cm.`,
        `$V=\\frac{22}{7}\\times${radius}\\times${radius}\\times${height}=${formatNumber(result)}\\,\\text{cm}^3$.`,
        `Jadi, volume tabung adalah ${mathWithUnit(result, "cm^3")}.`,
      ];
      explanationIntro =
        "Volume tabung adalah luas lingkaran alas yang ditumpuk setinggi tabung.";
      selfCheck =
        "Pastikan ukuran yang dikuadratkan adalah jari-jari, bukan diameter.";
      break;
    }
    case "surface-area": {
      if (index % 2 === 0) {
        const side = n + 3;
        const result = 6 * side * side;
        question = `Kubus memiliki panjang rusuk ${side} cm. Berapa luas seluruh permukaannya?`;
        setNumeric(result, "cm^2");
        steps = [
          `Luas satu sisi adalah $${side}\\times${side}=${side * side}\\,\\text{cm}^2$.`,
          `Kubus mempunyai enam sisi sama luas: $6\\times${side * side}=${result}$.`,
          `Luas permukaannya ${mathWithUnit(result, "cm^2")}.`,
        ];
      } else {
        const p = n + 5;
        const l = n + 3;
        const t = n + 2;
        const result = 2 * (p * l + p * t + l * t);
        question = `Balok berukuran $${p}$ cm, $${l}$ cm, dan $${t}$ cm. Berapa luas permukaannya?`;
        setNumeric(result, "cm^2");
        steps = [
          `Kelompokkan tiga pasang sisi: $pl=${p * l}$, $pt=${p * t}$, dan $lt=${l * t}$.`,
          `Jumlahkan luas pasangan: $2(${p * l}+${p * t}+${l * t})=${result}$.`,
          `Luas permukaan balok adalah ${mathWithUnit(result, "cm^2")}.`,
        ];
      }
      explanationIntro =
        "Membuka bangun menjadi jaring-jaring membantu melihat semua sisi yang perlu dihitung.";
      selfCheck =
        "Periksa bahwa sisi yang berhadapan dihitung sebagai pasangan.";
      break;
    }
    case "plane-review": {
      const length = n + 6;
      const width = n + 3;
      const isArea = index % 2 === 0;
      const result = isArea ? length * width : 2 * (length + width);
      question = isArea
        ? `Persegi panjang berukuran ${length} cm × ${width} cm. Berapa luasnya?`
        : `Persegi panjang berukuran ${length} cm × ${width} cm. Berapa kelilingnya?`;
      setNumeric(result, isArea ? "cm^2" : "cm");
      steps = isArea
        ? [
            `Luas persegi panjang memakai $L=p\\times l$.`,
            `$L=${length}\\times${width}=${result}\\,\\text{cm}^2$.`,
            `Luasnya ${mathWithUnit(result, "cm^2")}.`,
          ]
        : [
            `Jumlahkan sisi-sisinya: $K=2(p+l)$.`,
            `$K=2(${length}+${width})=${result}\\,\\text{cm}$.`,
            `Kelilingnya ${mathWithUnit(result, "cm")}.`,
          ];
      explanationIntro =
        "Pilih apakah soal menanyakan panjang batas luar atau ukuran daerah di dalam bangun.";
      selfCheck =
        "Gunakan satuan panjang untuk keliling dan satuan persegi untuk luas.";
      break;
    }
    case "circle-elements": {
      const radius = 4 + n;
      const items = [
        {
          question: `Jika jari-jari lingkaran ${radius} cm, berapa diameternya?`,
          answer: 2 * radius,
          explanation: `Diameter adalah dua kali jari-jari: $d=2\\times${radius}=${2 * radius}$ cm.`,
        },
        {
          question: `Jika diameter lingkaran ${2 * radius} cm, berapa jari-jarinya?`,
          answer: radius,
          explanation: `Jari-jari adalah setengah diameter: $r=${2 * radius}\\div2=${radius}$ cm.`,
        },
        {
          question: `Garis lengkung yang menghubungkan dua titik pada tepi lingkaran disebut apa?`,
          answer: "Busur",
          explanation: "Busur adalah bagian lengkung pada keliling lingkaran.",
        },
        {
          question: `Garis dari pusat ke titik pada tepi lingkaran disebut apa?`,
          answer: "Jari-jari",
          explanation:
            "Jari-jari menghubungkan pusat dengan satu titik pada lingkaran.",
        },
        {
          question: `Tali busur yang melewati titik pusat disebut apa?`,
          answer: "Diameter",
          explanation:
            "Diameter adalah tali busur yang melewati pusat dan panjangnya dua kali jari-jari.",
        },
      ];
      const item = items[index];
      question = item.question;
      if (typeof item.answer === "number") {
        setNumeric(item.answer, "cm");
        steps = [
          `Gunakan hubungan antara jari-jari dan diameter.`,
          item.explanation,
          `Jadi, jawabannya ${mathWithUnit(item.answer, "cm")}.`,
        ];
      } else {
        answer = item.answer;
        choices = uniqueChoices(
          answer,
          ["Busur", "Jari-jari", "Diameter"].filter((term) => term !== answer),
        );
        steps = [
          `Perhatikan posisi garis terhadap pusat dan tepi lingkaran.`,
          item.explanation,
          `Nama unsur yang dimaksud adalah ${item.answer.toLowerCase()}.`,
        ];
      }
      explanationIntro =
        "Nama unsur lingkaran ditentukan oleh letak ujung garis dan hubungannya dengan pusat.";
      selfCheck =
        "Pastikan istilah yang dipilih cocok dengan bentuk garis pada soal.";
      break;
    }
    case "circumference":
    case "circle-area": {
      const radius = 7 * n;
      const isArea = kind === "circle-area";
      const result = isArea
        ? (22 / 7) * radius * radius
        : 2 * (22 / 7) * radius;
      question = isArea
        ? `Lingkaran berjari-jari ${radius} cm. Gunakan $\\pi=\\frac{22}{7}$. Berapa luasnya?`
        : `Lingkaran berjari-jari ${radius} cm. Gunakan $\\pi=\\frac{22}{7}$. Berapa kelilingnya?`;
      setNumeric(result, isArea ? "cm^2" : "cm");
      steps = isArea
        ? [
            `Gunakan $L=\\pi r^2$ dan kuadratkan jari-jari.`,
            `$L=\\frac{22}{7}\\times${radius}\\times${radius}=${formatNumber(result)}\\,\\text{cm}^2$.`,
            `Luas lingkaran adalah ${mathWithUnit(result, "cm^2")}.`,
          ]
        : [
            `Gunakan $K=2\\pi r$.`,
            `$K=2\\times\\frac{22}{7}\\times${radius}=${formatNumber(result)}\\,\\text{cm}$.`,
            `Keliling lingkaran adalah ${mathWithUnit(result, "cm")}.`,
          ];
      explanationIntro = isArea
        ? "Luas lingkaran bergantung pada kuadrat jari-jari."
        : "Keliling lingkaran mengukur panjang tepi yang mengelilinginya.";
      selfCheck = isArea
        ? "Periksa bahwa jari-jari dikuadratkan dan satuannya persegi."
        : "Periksa bahwa rumus keliling memakai satuan panjang.";
      break;
    }
    case "composite": {
      const length = 12 + n;
      const width = 9 + n;
      const cutLength = 3 + n;
      const cutWidth = 2 + n;
      const result = length * width - cutLength * cutWidth;
      question = `Sebuah papan persegi panjang berukuran ${length} cm × ${width} cm dipotong bagian ${cutLength} cm × ${cutWidth} cm. Berapa luas papan yang tersisa?`;
      setNumeric(result, "cm^2");
      steps = [
        `Hitung luas papan sebelum dipotong: $${length}\\times${width}=${length * width}\\,\\text{cm}^2$.`,
        `Hitung luas potongan: $${cutLength}\\times${cutWidth}=${cutLength * cutWidth}\\,\\text{cm}^2$.`,
        `Kurangkan: $${length * width}-${cutLength * cutWidth}=${result}\\,\\text{cm}^2$.`,
      ];
      explanationIntro =
        "Bagian yang tersisa diperoleh dengan mengurangi luas bagian yang dipotong dari luas awal.";
      selfCheck =
        "Luas sisa harus lebih kecil daripada luas papan sebelum dipotong.";
      break;
    }
    case "data-collect": {
      const values = [
        [2, 3, 2, 4, 3, 2, 5],
        [1, 2, 1, 3, 4, 1, 2, 1],
        [4, 5, 4, 6, 5, 4, 7],
        [3, 3, 5, 4, 3, 6, 5, 3],
        [2, 4, 6, 2, 5, 4, 2, 7, 2],
      ][index];
      const target = values[0];
      const result = values.filter((value) => value === target).length;
      question = `Data pengamatan: ${values.join(", ")}. Berapa kali nilai ${target} muncul?`;
      setNumeric(result);
      steps = [
        `Kelompokkan nilai yang sama dalam daftar.`,
        `Tandai setiap kemunculan nilai $${target}$; jumlah tandanya ada $${result}$.`,
        `Frekuensi nilai ${target} adalah ${mathNumber(result)}.`,
      ];
      explanationIntro =
        "Frekuensi adalah banyaknya kemunculan suatu nilai atau kategori.";
      selfCheck =
        "Pastikan setiap data dihitung sekali dan tidak ada yang terlewat.";
      break;
    }
    case "mean":
    case "median":
    case "mode": {
      const datasets =
        kind === "mean"
          ? [
              [4, 6, 8, 10, 12],
              [3, 5, 5, 7, 10],
              [2, 4, 6, 8, 10, 12],
              [1, 3, 4, 5, 7],
              [6, 7, 8, 8, 9, 10, 8],
            ]
          : kind === "median"
            ? [
                [4, 6, 8, 10, 12],
                [3, 5, 5, 7, 10],
                [2, 4, 6, 8, 10, 12],
                [1, 3, 3, 5, 7, 9],
                [6, 7, 8, 8, 9, 10, 8],
              ]
            : [
                [4, 6, 6, 8, 10],
                [3, 5, 5, 7, 10],
                [2, 4, 4, 6, 8, 10],
                [1, 3, 3, 5, 7, 9],
                [6, 7, 8, 8, 9, 10, 8],
              ];
      const data = datasets[index];
      let result: number;
      if (kind === "mean") {
        result = data.reduce((sum, value) => sum + value, 0) / data.length;
      } else if (kind === "median") {
        const ordered = [...data].sort((a, b) => a - b);
        const middle = Math.floor(ordered.length / 2);
        result =
          ordered.length % 2 === 0
            ? (ordered[middle - 1] + ordered[middle]) / 2
            : ordered[middle];
      } else {
        const frequencies = new Map<number, number>();
        data.forEach((value) =>
          frequencies.set(value, (frequencies.get(value) ?? 0) + 1),
        );
        result = [...frequencies].sort(
          (a, b) => b[1] - a[1] || a[0] - b[0],
        )[0][0];
      }
      const label =
        kind === "mean"
          ? "rata-ratanya"
          : kind === "median"
            ? "mediannya"
            : "modusnya";
      question = `Tentukan ${label} dari data: ${data.join(", ")}.`;
      setNumeric(result);
      if (kind === "mean") {
        steps = [
          `Jumlahkan data: $${data.join("+")}=${data.reduce((sum, value) => sum + value, 0)}$.`,
          `Banyak data ada $${data.length}$, jadi bagi jumlahnya dengan banyak data.`,
          `Mean adalah $${data.reduce((sum, value) => sum + value, 0)}\\div${data.length}=${formatNumber(result)}$.`,
        ];
        explanationIntro =
          "Mean membagi jumlah seluruh nilai secara merata kepada banyak data.";
        selfCheck =
          "Kalikan mean dengan banyak data untuk memperoleh jumlah awal.";
      } else if (kind === "median") {
        const ordered = [...data].sort((a, b) => a - b);
        const middle = Math.floor(ordered.length / 2);
        steps = [
          `Urutkan data: $${ordered.join(", ")}$.`,
          ordered.length % 2 === 0
            ? `Dua nilai tengah adalah $${ordered[middle - 1]}$ dan $${ordered[middle]}$; cari rata-ratanya.`
            : `Nilai tepat di tengah adalah $${ordered[middle]}$.`,
          `Median data tersebut adalah ${mathNumber(result)}.`,
        ];
        explanationIntro =
          "Median ditentukan oleh posisi tengah setelah data tersusun.";
        selfCheck = "Pastikan data diurutkan sebelum mengambil nilai tengah.";
      } else {
        steps = [
          `Hitung berapa kali setiap nilai muncul.`,
          `Nilai $${result}$ muncul paling sering, yaitu ${data.filter((value) => value === result).length} kali.`,
          `Jadi, modusnya adalah ${mathNumber(result)}.`,
        ];
        explanationIntro = "Modus adalah nilai dengan frekuensi paling tinggi.";
        selfCheck = "Modus bukan selalu nilai terbesar atau nilai tengah.";
      }
      break;
    }
    case "charts": {
      const values = [
        [12, 18, 15],
        [20, 14, 17],
        [9, 13, 19],
        [25, 21, 16],
        [11, 16, 20],
      ][index];
      const labels = ["Senin", "Selasa", "Rabu"];
      if (index % 2 === 0) {
        const result = values.reduce((sum, value) => sum + value, 0);
        question = `Diagram batang menunjukkan penjualan ${values[0]} roti pada Senin, ${values[1]} pada Selasa, dan ${values[2]} pada Rabu. Berapa jumlah seluruh roti yang terjual?`;
        setNumeric(result);
        steps = [
          `Baca nilai setiap batang: $${values.join(", ")}$.`,
          `Jumlahkan ketiganya: $${values.join("+")}=${result}$.`,
          `Jumlah penjualan adalah ${mathNumber(result)} roti.`,
        ];
      } else {
        const result = Math.max(...values) - Math.min(...values);
        question = `Diagram garis mencatat jumlah pengunjung ${values[0]} pada Senin, ${values[1]} pada Selasa, dan ${values[2]} pada Rabu. Berapa selisih jumlah terbanyak dan tersedikit?`;
        setNumeric(result);
        steps = [
          `Tentukan nilai terbesar dan terkecil: $${Math.max(...values)}$ dan $${Math.min(...values)}$.`,
          `Kurangkan: $${Math.max(...values)}-${Math.min(...values)}=${result}$.`,
          `Selisihnya adalah ${mathNumber(result)} pengunjung.`,
        ];
      }
      explanationIntro =
        "Data pada diagram perlu dibaca terlebih dahulu sebelum dijumlahkan atau dibandingkan.";
      selfCheck = "Periksa kembali setiap nilai pada label hari yang benar.";
      break;
    }
    case "chance-events": {
      const items = [
        { question: "Matahari terbit dari arah timur.", answer: "Pasti" },
        {
          question: "Saat melempar dadu biasa, muncul angka 2.",
          answer: "Mungkin",
        },
        {
          question: "Saat melempar dadu bersisi enam, muncul angka 8.",
          answer: "Mustahil",
        },
        {
          question:
            "Mengambil bola merah dari kantong yang berisi bola merah dan biru.",
          answer: "Mungkin",
        },
        {
          question:
            "Mengambil bola hijau dari kantong yang hanya berisi bola kuning.",
          answer: "Mustahil",
        },
      ];
      const item = items[index];
      question = `Tentukan jenis kejadian berikut: ${item.question}`;
      answer = item.answer;
      choices = ["Pasti", "Mungkin", "Mustahil"];
      steps = [
        `Pikirkan semua hasil yang mungkin dalam situasi tersebut.`,
        item.answer === "Pasti"
          ? "Kejadian itu selalu benar dalam kondisi yang disebutkan."
          : item.answer === "Mustahil"
            ? "Tidak ada hasil yang dapat membuat kejadian itu terjadi."
            : "Ada hasil yang mendukung kejadian itu, tetapi hasil tersebut tidak selalu muncul.",
        `Jadi, kejadian tersebut ${item.answer.toLowerCase()}.`,
      ];
      explanationIntro =
        "Jenis kejadian ditentukan oleh kemungkinan hasil yang tersedia.";
      selfCheck = "Pastikan konteks kejadian dibaca lengkap sebelum memilih.";
      break;
    }
    case "chance-scale": {
      const items = [
        {
          event: "memperoleh angka lebih dari 0 pada dadu biasa",
          probability: "Pasti",
          answer: "1",
        },
        {
          event: "memperoleh angka 7 pada dadu biasa",
          probability: "Mustahil",
          answer: "0",
        },
        {
          event: "memperoleh angka genap pada dadu biasa",
          probability: "Sama mungkin dan tidak mungkin",
          answer: "$\\frac{1}{2}$",
        },
        {
          event: "memperoleh angka 1 pada dadu biasa",
          probability: "Kecil",
          answer: "$\\frac{1}{6}$",
        },
        {
          event: "memperoleh angka kurang dari 5 pada dadu biasa",
          probability: "Besar",
          answer: "$\\frac{2}{3}$",
        },
      ];
      const item = items[index];
      question = `Pada skala peluang, berapa nilai peluang untuk ${item.event}?`;
      answer = item.answer;
      choices = uniqueChoices(
        answer,
        ["$0$", "$\\frac{1}{2}$", "$1$"].filter((choice) => choice !== answer),
      );
      steps = [
        `Dadu biasa memiliki enam hasil yang sama mungkin, yaitu $1$ sampai $6$.`,
        `Hasil yang sesuai ada ${index === 0 ? "6 dari 6" : index === 1 ? "0 dari 6" : index === 2 ? "3 dari 6" : index === 3 ? "1 dari 6" : "4 dari 6"}.`,
        `Peluangnya adalah ${item.answer}.`,
      ];
      explanationIntro =
        "Skala peluang membandingkan hasil yang mendukung kejadian dengan seluruh kemungkinan.";
      selfCheck = "Nilai peluang selalu berada dari nol hingga satu.";
      break;
    }
    case "probability": {
      const items = [
        {
          event: "mendapat sisi gambar saat satu koin adil dilempar",
          favorable: 1,
          total: 2,
        },
        {
          event: "mendapat angka 6 saat satu dadu biasa dilempar",
          favorable: 1,
          total: 6,
        },
        {
          event: "mendapat angka genap saat satu dadu biasa dilempar",
          favorable: 3,
          total: 6,
        },
        {
          event: "mengambil satu bola merah dari 3 bola merah dan 2 bola biru",
          favorable: 3,
          total: 5,
        },
        {
          event: "mendapat angka kurang dari 3 saat satu dadu biasa dilempar",
          favorable: 2,
          total: 6,
        },
      ];
      const item = items[index];
      question = `Berapa peluang ${item.event}?`;
      setFraction(item.favorable, item.total);
      steps = [
        `Hitung banyak hasil yang diinginkan: $${item.favorable}$.`,
        `Hitung seluruh hasil yang mungkin: $${item.total}$.`,
        `Peluang = hasil yang diinginkan dibagi semua hasil, yaitu ${answer}.`,
      ];
      explanationIntro =
        "Peluang sederhana ditulis sebagai pecahan dari hasil yang mendukung terhadap seluruh kemungkinan.";
      selfCheck = "Penyebut harus mencakup semua hasil yang mungkin terjadi.";
      break;
    }
  }

  return {
    question,
    answer,
    choices,
    steps,
    explanationIntro,
    selfCheck,
  };
}

const LESSON_ORDER = GRADE_6_LESSON_ID_GROUPS.flat();

export const GRADE_6_LESSONS = Object.fromEntries(
  LESSON_ORDER.map((lessonId, lessonIndex) => {
    const definition = LESSONS[lessonId];
    const guide = GUIDES[definition.kind];
    return [
      lessonId,
      {
        title: definition.title,
        summary: definition.summary,
        tip: definition.tip,
        focus: guide.focus,
        learningSteps: guide.learningSteps,
        examples: Array.from({ length: 5 }, (_, index) => ({
          difficulty: difficulty(index),
          ...generateExample(definition.kind, index),
        })),
      },
    ];
  }),
) as Record<Grade6LessonId, Grade6Lesson>;
