export const GRADE_4_LESSON_ID_GROUPS = [
  [
    "g4-number-10000",
    "g4-number-100000",
    "g4-place-value",
    "g4-compare-order",
    "g4-rounding",
  ],
  [
    "g4-add-large",
    "g4-subtract-large",
    "g4-multiply-large",
    "g4-long-division",
    "g4-operation-properties",
    "g4-mixed-operations",
  ],
  ["g4-multiples", "g4-factors", "g4-primes", "g4-common-factors-multiples"],
  ["g4-picture-patterns", "g4-number-patterns", "g4-next-term"],
  [
    "g4-fraction-value",
    "g4-equivalent-fractions",
    "g4-simplifying-fractions",
    "g4-compare-fractions",
    "g4-add-fractions",
    "g4-subtract-fractions",
    "g4-mixed-fractions",
  ],
  [
    "g4-measure-units",
    "g4-unit-conversion",
    "g4-time-duration",
    "g4-area-concept",
    "g4-area-square-units",
    "g4-volume-cubes",
  ],
  [
    "g4-polygon-features",
    "g4-perimeter",
    "g4-rectangle-area",
    "g4-triangle-area",
  ],
  ["g4-organize-data", "g4-pictogram", "g4-bar-chart", "g4-read-data"],
] as const;

export type Grade4LessonId = (typeof GRADE_4_LESSON_ID_GROUPS)[number][number];

type ExampleKind =
  | "number"
  | "place"
  | "compare"
  | "round"
  | "add"
  | "subtract"
  | "multiply"
  | "divide"
  | "properties"
  | "mixed"
  | "multiples"
  | "factors"
  | "prime"
  | "common"
  | "pattern"
  | "fraction"
  | "equivalent"
  | "simplify"
  | "fraction-compare"
  | "fraction-add"
  | "fraction-subtract"
  | "mixed-fraction"
  | "measure"
  | "conversion"
  | "time"
  | "area-concept"
  | "area"
  | "volume"
  | "shape"
  | "perimeter"
  | "triangle-area"
  | "data"
  | "pictogram"
  | "bar-chart"
  | "read-data";

export type Grade4Example = {
  difficulty: "Mudah" | "Sedang" | "Sulit";
  question: string;
  explanationIntro: string;
  steps: string[];
  selfCheck: string;
  answer: string;
  choices: string[];
};

export type Grade4LearningGuide = {
  focus: string;
  learningSteps: [string, string, string];
  coaching: string;
  reflection: string;
};

export type Grade4Lesson = {
  title: string;
  summary: string;
  tip: string;
  kind: ExampleKind;
  focus: string;
  learningSteps: [string, string, string];
  examples: Grade4Example[];
};

type LessonDefinition = Omit<
  Grade4Lesson,
  "examples" | "focus" | "learningSteps"
>;

const LEARNING_GUIDES: Record<ExampleKind, Grade4LearningGuide> = {
  number: {
    focus:
      "Bilangan tersusun seperti rumah bertingkat: setiap digit punya tempat dan nilai sendiri. Kita membaca dan menyusun angka dengan melihat urutannya, bukan dengan menebak.",
    learningSteps: [
      "Amati banyak digit dan tentukan tempat paling kiri yang terisi.",
      "Baca atau susun angka berurutan dari nilai terbesar ke terkecil.",
      "Periksa kembali dengan menguraikan bilangan menjadi nilai tempatnya.",
    ],
    coaching:
      "Jangan buru-buru menyebut nama bilangannya. Tunjuk setiap posisi dari kiri ke kanan agar angka nol tidak membuat tempat lain bergeser.",
    reflection:
      "Cek jawaban dengan menguraikan kembali setiap digit menurut nilai tempatnya.",
  },
  place: {
    focus:
      "Nilai tempat menjelaskan posisi angka, sedangkan nilai angka menyatakan banyaknya satuan yang diwakili posisi itu. Karena itu, angka $5$ bisa berarti $5$, $50$, $500$, atau lebih.",
    learningSteps: [
      "Temukan angka yang ditanyakan di dalam bilangan.",
      "Baca nama tempatnya: satuan, puluhan, ratusan, ribuan, atau puluh ribuan.",
      "Kalikan angka dengan nilai tempat untuk memperoleh nilainya.",
    ],
    coaching:
      "Pisahkan dulu dua pertanyaan ini: angka mana yang dilihat, dan ia duduk di tempat apa? Jawab keduanya sebelum menghitung.",
    reflection:
      "Pastikan nilai angka sesuai dengan tempatnya, bukan hanya menyalin digitnya.",
  },
  compare: {
    focus:
      "Membandingkan bilangan seperti membandingkan dua susunan balok. Mulailah dari tempat terbesar; satu perbedaan di sebelah kiri sudah cukup untuk menentukan bilangan yang lebih besar.",
    learningSteps: [
      "Samakan perhatian pada tempat yang sama di kedua bilangan.",
      "Bandingkan dari kiri ke kanan dan berhenti pada digit pertama yang berbeda.",
      "Gunakan tanda $<$, $>$, atau $=$, lalu urutkan bilangan bila diminta.",
    ],
    coaching:
      "Jangan terpancing oleh digit satuan. Dalam bilangan besar, puluh ribuan dan ribuan diperiksa lebih dahulu.",
    reflection:
      "Baca kembali tanda perbandingan dari sisi kiri: apakah benar menunjukkan bilangan yang lebih kecil?",
  },
  round: {
    focus:
      "Pembulatan adalah cara membuat bilangan lebih mudah diperkirakan tanpa mengubahnya menjadi hitungan yang asal. Kita memilih kelipatan terdekat dari puluhan, ratusan, atau ribuan.",
    learningSteps: [
      "Tentukan nilai tempat tujuan pembulatan.",
      "Lihat digit tepat di sebelah kanannya sebagai penentu arah.",
      "Naikkan atau pertahankan digit tujuan, lalu ubah digit di kanannya menjadi nol.",
    ],
    coaching:
      "Sebutkan dulu tempat yang menjadi tujuan. Aturan melihat digit kanan baru dipakai setelah tujuan pembulatan jelas.",
    reflection:
      "Pastikan hasilnya merupakan kelipatan dari tempat tujuan dan jaraknya paling dekat dengan bilangan awal.",
  },
  add: {
    focus:
      "Penjumlahan menggabungkan dua kelompok jumlah. Menyusun bilangan berdasarkan nilai tempat menjaga agar satuan bertemu satuan, puluhan bertemu puluhan, dan seterusnya.",
    learningSteps: [
      "Tulis bilangan bersusun dengan kolom nilai tempat sejajar.",
      "Jumlahkan dari satuan ke kiri dan pindahkan setiap simpanan.",
      "Baca hasil lalu periksa dengan perkiraan atau hitung ulang.",
    ],
    coaching:
      "Sebelum menjumlahkan, bayangkan setiap kolom sebagai wadah berbeda. Sepuluh satuan dapat ditukar menjadi satu puluhan.",
    reflection:
      "Periksa apakah angka simpanan sudah ikut dijumlahkan pada kolom berikutnya.",
  },
  subtract: {
    focus:
      "Pengurangan dapat menceritakan berapa yang tersisa atau seberapa jauh jarak dua jumlah. Proses meminjam hanyalah menukar satu kelompok besar menjadi sepuluh kelompok kecil di sebelah kanannya.",
    learningSteps: [
      "Tentukan bilangan awal dan bagian yang akan diambil.",
      "Kurangkan dari satuan; lakukan pertukaran jika digit atas belum cukup.",
      "Periksa selisih dengan menambahkan hasil pada bilangan pengurang.",
    ],
    coaching:
      "Saat meminjam, satu puluhan berubah menjadi sepuluh satuan; jumlah keseluruhan tetap sama.",
    reflection:
      "Gunakan operasi kebalikan: hasil pengurangan ditambah bilangan pengurang harus kembali ke bilangan awal.",
  },
  multiply: {
    focus:
      "Perkalian membantu menghitung kelompok-kelompok yang berisi sama banyak. Pengali dua angka dapat dipecah menjadi puluhan dan satuan supaya perkaliannya lebih mudah diikuti.",
    learningSteps: [
      "Kenali bilangan yang diulang dan berapa banyak kelompoknya.",
      "Kalikan mulai dari satuan pengali, lalu lanjutkan ke puluhan.",
      "Gabungkan hasil bagian-bagian dan periksa dengan perkiraan.",
    ],
    coaching:
      "Jika pengali memiliki dua digit, pecah menjadi puluhan dan satuan. Ingat bahwa hasil perkalian puluhan bernilai puluhan.",
    reflection:
      "Periksa apakah hasil masuk akal: perkalian dengan bilangan lebih dari satu seharusnya memperbesar jumlah awal.",
  },
  divide: {
    focus:
      "Pembagian bersusun membagi jumlah menjadi kelompok sama besar. Setiap langkah kecil mengikuti pola yang sama: bagi, kalikan, kurangkan, lalu turunkan digit berikutnya.",
    learningSteps: [
      "Mulai dari digit kiri yang cukup besar untuk dibagi.",
      "Tulis hasil bagi, kalikan kembali, lalu kurangkan sisanya.",
      "Turunkan digit berikutnya dan ulangi sampai tidak ada digit tersisa.",
    ],
    coaching:
      "Jangan melompati langkah mengurangkan. Sisa setelah pengurangan menjadi bagian dari hitungan berikutnya.",
    reflection:
      "Kalikan hasil bagi dengan pembagi; untuk pembagian tanpa sisa, hasilnya harus sama dengan bilangan yang dibagi.",
  },
  properties: {
    focus:
      "Sifat operasi memberi jalan pintas yang tetap benar. Pada penjumlahan dan perkalian, urutan atau pengelompokan dapat diubah tanpa mengubah hasil.",
    learningSteps: [
      "Kenali operasi yang sedang digunakan.",
      "Tentukan apakah yang berubah adalah urutan atau pengelompokan bilangan.",
      "Coba hitung kedua bentuk untuk memastikan nilainya sama.",
    ],
    coaching:
      "Bedakan sifat komutatif (menukar urutan) dan asosiatif (mengubah kelompok). Keduanya tidak berlaku untuk pengurangan dan pembagian.",
    reflection:
      "Cek lagi jenis operasinya sebelum memakai sifat; aturan tambah tidak otomatis berlaku pada kurang.",
  },
  mixed: {
    focus:
      "Operasi campuran punya urutan kerja supaya setiap orang mendapatkan jawaban yang sama. Tanda kurung didahulukan, disusul perkalian atau pembagian, kemudian penjumlahan atau pengurangan.",
    learningSteps: [
      "Lingkari bagian yang berada di dalam tanda kurung.",
      "Kerjakan perkalian dan pembagian dari kiri ke kanan.",
      "Selesaikan penjumlahan atau pengurangan yang tersisa.",
    ],
    coaching:
      "Tandai operasi yang harus dikerjakan lebih dahulu sebelum menghitung. Jangan hanya membaca ekspresi dari kiri ke kanan.",
    reflection:
      "Masukkan kembali hasil sementara ke ekspresi awal untuk mengecek bahwa tidak ada operasi yang terlewat.",
  },
  multiples: {
    focus:
      "Kelipatan muncul saat kita melompat dengan jarak yang tetap pada garis bilangan. Daftarnya juga dapat dibentuk dengan mengalikan bilangan itu dengan $1, 2, 3, \\ldots$.",
    learningSteps: [
      "Tentukan bilangan yang akan dicari kelipatannya.",
      "Tambahkan bilangan itu berulang atau kalikan dengan bilangan asli.",
      "Susun hasil dengan jarak tetap dan periksa pola loncatannya.",
    ],
    coaching:
      "Perhatikan apakah daftar dimulai dari bilangan itu sendiri atau dari kelipatan tertentu yang diminta soal.",
    reflection:
      "Kurangkan dua kelipatan yang berurutan; selisihnya harus sama dengan bilangan asal.",
  },
  factors: {
    focus:
      "Faktor membagi suatu bilangan secara tepat tanpa sisa. Pasangan perkalian membantu menemukan faktor kecil dan pasangannya sekaligus.",
    learningSteps: [
      "Mulai mencoba pembagi dari $1$ ke atas.",
      "Catat hanya pembagi yang menghasilkan sisa $0$.",
      "Pasangkan faktor agar tidak ada yang tertinggal atau tercatat dua kali.",
    ],
    coaching:
      "Saat mencoba faktor, tanyakan apakah perkaliannya menghasilkan bilangan yang sedang diperiksa.",
    reflection:
      "Kalikan pasangan faktor untuk memastikan setiap pasangan kembali menghasilkan bilangan asal.",
  },
  prime: {
    focus:
      "Bilangan prima hanya bisa dibagi rata oleh $1$ dan dirinya sendiri. Menguji beberapa pembagi kecil membantu kita mengenali bilangan yang memiliki faktor lain.",
    learningSteps: [
      "Pastikan bilangan yang diuji lebih besar dari $1$.",
      "Coba bagi dengan bilangan kecil selain $1$ dan dirinya.",
      "Simpulkan prima jika tidak ada pembagi lain yang menghasilkan sisa $0$.",
    ],
    coaching:
      "Bilangan $1$ bukan prima karena hanya mempunyai satu faktor positif, bukan dua.",
    reflection:
      "Tuliskan faktor-faktornya: tepat dua faktor berarti prima; lebih dari dua berarti komposit.",
  },
  common: {
    focus:
      "Faktor persekutuan adalah faktor yang muncul pada kedua bilangan, sedangkan kelipatan persekutuan muncul di kedua daftar kelipatan. KPK adalah kelipatan bersama paling kecil.",
    learningSteps: [
      "Tentukan apakah soal meminta faktor bersama atau kelipatan bersama.",
      "Buat daftar untuk kedua bilangan dengan cara yang sesuai.",
      "Pilih semua nilai yang sama, atau nilai bersama terkecil untuk KPK.",
    ],
    coaching:
      "FPB dicari dari daftar faktor, sementara KPK dicari dari daftar kelipatan. Nama yang mirip tidak berarti langkahnya sama.",
    reflection:
      "Pastikan jawaban dapat membagi kedua bilangan (FPB) atau habis dibagi keduanya (KPK).",
  },
  pattern: {
    focus:
      "Pola adalah susunan yang mengikuti aturan. Pada pola bertambah atau berkurang, perubahan antara suku-suku berdekatan menjadi petunjuk untuk melanjutkannya.",
    learningSteps: [
      "Amati beberapa gambar atau bilangan yang sudah tersedia.",
      "Bandingkan dua langkah berurutan untuk menemukan perubahan.",
      "Uji aturan pada susunan berikutnya sebelum menyatakan jawabannya.",
    ],
    coaching:
      "Jangan hanya menebak dari satu pasangan. Pastikan aturan yang sama cocok untuk seluruh bagian pola.",
    reflection:
      "Terapkan kembali aturan pada dua suku terakhir untuk memastikan suku berikutnya konsisten.",
  },
  fraction: {
    focus:
      "Pecahan menunjukkan bagian dari satu keseluruhan yang dibagi sama besar. Penyebut memberi tahu banyak seluruh bagian; pembilang memberi tahu banyak bagian yang sedang kita lihat.",
    learningSteps: [
      "Tentukan satu benda utuh dan bagi menjadi bagian yang sama besar.",
      "Hitung jumlah seluruh bagian sebagai penyebut.",
      "Hitung bagian yang dipilih sebagai pembilang.",
    ],
    coaching:
      "Kalau potongannya tidak sama besar, pecahan tidak dapat dibaca hanya dengan menghitung jumlah potongan.",
    reflection:
      "Pastikan pembilang tidak melebihi penyebut jika yang ditunjukkan hanya sebagian dari satu benda utuh.",
  },
  equivalent: {
    focus:
      "Pecahan senilai adalah nama berbeda untuk bagian yang sama. Membagi atau mengalikan pembilang dan penyebut dengan bilangan yang sama tidak mengubah besar bagiannya.",
    learningSteps: [
      "Catat pembilang dan penyebut pecahan awal.",
      "Lakukan operasi yang sama pada keduanya.",
      "Bandingkan nilainya dengan pecahan awal, bukan hanya tampilan angkanya.",
    ],
    coaching:
      "Mengubah pembilang saja akan mengubah jumlah bagian yang dipilih; penyebut juga harus berubah dengan faktor yang sama.",
    reflection:
      "Sederhanakan pecahan baru atau cocokkan dengan gambar untuk melihat bahwa nilainya tetap.",
  },
  simplify: {
    focus:
      "Menyederhanakan pecahan berarti menulis bagian yang sama dengan angka lebih kecil. Kita membagi pembilang dan penyebut dengan faktor persekutuan yang sama.",
    learningSteps: [
      "Cari bilangan yang dapat membagi pembilang dan penyebut sekaligus.",
      "Bagi keduanya dengan bilangan yang sama.",
      "Ulangi sampai tidak ada lagi faktor bersama selain $1$.",
    ],
    coaching:
      "Pecahan belum paling sederhana jika pembilang dan penyebut masih bisa dibagi oleh bilangan yang sama.",
    reflection:
      "Kalikan pembilang dan penyebut hasil dengan faktor pembagi untuk memastikan bentuk awal kembali.",
  },
  "fraction-compare": {
    focus:
      "Pecahan dapat dibandingkan jika ukuran bagiannya dibuat sebanding. Penyebut sama membuat perbandingan mudah; untuk penyebut berbeda, gunakan pecahan senilai atau perkalian silang.",
    learningSteps: [
      "Periksa apakah penyebut kedua pecahan sudah sama.",
      "Jika berbeda, samakan penyebut atau bandingkan hasil kali silang.",
      "Gunakan tanda perbandingan, lalu susun pecahan sesuai urutan yang diminta.",
    ],
    coaching:
      "Pembilang yang lebih besar belum tentu membuat pecahan lebih besar jika penyebutnya juga berbeda.",
    reflection:
      "Cek kembali bahwa tanda perbandingan menghadap ke pecahan dengan nilai lebih besar.",
  },
  "fraction-add": {
    focus:
      "Menjumlahkan pecahan berpenyebut sama seperti menggabungkan potongan dengan ukuran yang seragam. Jumlah potongan berubah, tetapi ukuran setiap potongannya tetap.",
    learningSteps: [
      "Pastikan kedua pecahan mempunyai penyebut yang sama.",
      "Jumlahkan pembilang untuk menggabungkan banyak bagiannya.",
      "Pertahankan penyebut dan sederhanakan hasil bila memungkinkan.",
    ],
    coaching:
      "Jangan menjumlahkan penyebut pada soal ini. Penyebut menjelaskan ukuran potongan yang tetap sama.",
    reflection:
      "Cocokkan hasil dengan banyak potongan yang digabung dan periksa apakah pecahan bisa disederhanakan.",
  },
  "fraction-subtract": {
    focus:
      "Mengurangi pecahan berpenyebut sama berarti mengambil beberapa potongan yang ukurannya sama. Banyak potongan berkurang, sementara ukuran tiap potongan tidak berubah.",
    learningSteps: [
      "Pastikan ukuran potongan sama dengan memeriksa penyebut.",
      "Kurangkan pembilang untuk mengetahui sisa potongan.",
      "Pertahankan penyebut dan sederhanakan jika masih ada faktor bersama.",
    ],
    coaching:
      "Pastikan jumlah yang diambil tidak melebihi bagian yang tersedia.",
    reflection:
      "Periksa bahwa hasil tidak lebih besar dari pecahan awal dan tidak bernilai negatif untuk soal mengambil bagian.",
  },
  "mixed-fraction": {
    focus:
      "Pecahan campuran menggabungkan satu atau lebih benda utuh dengan sebagian benda. Mengubahnya ke pecahan biasa memudahkan kita melakukan perhitungan tanpa kehilangan bagian utuhnya.",
    learningSteps: [
      "Kenali bilangan bulat, pembilang, dan penyebut.",
      "Kalikan bilangan bulat dengan penyebut, lalu tambahkan pembilang.",
      "Gunakan hasil sebagai pembilang baru dan pertahankan penyebut.",
    ],
    coaching:
      "Bilangan bulat menunjukkan kelompok penuh; jangan menjumlahkannya langsung dengan pembilang.",
    reflection:
      "Bagi pembilang hasil dengan penyebut untuk melihat kembali bilangan bulat dan sisa pecahannya.",
  },
  measure: {
    focus:
      "Satuan membantu kita menyampaikan panjang dan berat dengan ukuran yang disepakati. Memilih satuan yang pas membuat hasil pengukuran lebih mudah dibayangkan.",
    learningSteps: [
      "Tentukan apakah yang diukur adalah panjang atau berat.",
      "Pilih satuan yang sesuai dengan ukuran benda.",
      "Catat hasil bersama satuannya dan bandingkan dalam satuan yang sama.",
    ],
    coaching:
      "Angka tanpa satuan belum menjelaskan ukuran. Selalu tulis cm, m, g, atau kg sesuai yang diukur.",
    reflection:
      "Tanyakan apakah hasilnya masuk akal untuk benda tersebut dan apakah satuannya sudah tepat.",
  },
  conversion: {
    focus:
      "Konversi mengubah nama satuan sambil mempertahankan ukuran yang sama. Mengubah ke satuan lebih kecil membuat angka bertambah; mengubah ke satuan lebih besar membuat angka mengecil.",
    learningSteps: [
      "Tulis ukuran awal dan satuan yang diminta.",
      "Gunakan hubungan antarsatuan sebagai faktor pengali atau pembagi.",
      "Hitung lalu pastikan satuan hasil sesuai dengan pertanyaan.",
    ],
    coaching:
      "Jangan menjumlahkan meter dengan sentimeter sebelum keduanya diubah ke satuan yang sama.",
    reflection:
      "Lakukan konversi balik secara sederhana untuk melihat apakah ukuran awal tetap setara.",
  },
  time: {
    focus:
      "Waktu bergerak melewati menit dan jam. Untuk mencari waktu selesai, kita dapat menambahkan durasi sedikit demi sedikit sambil melewati batas satu jam.",
    learningSteps: [
      "Catat waktu mulai dan durasi kegiatan.",
      "Tambahkan menit sampai mencapai satu jam penuh bila perlu.",
      "Tambahkan sisa menit dan tulis waktu selesai dengan format jam-menit.",
    ],
    coaching:
      "Satu jam berisi $60$ menit, bukan $100$ menit. Perhatikan saat menit melewati $60$.",
    reflection:
      "Hitung selisih waktu selesai dan mulai; hasilnya harus sama dengan durasi yang diberikan.",
  },
  "area-concept": {
    focus:
      "Luas mengukur permukaan yang tertutup, seperti karpet yang menutupi lantai. Petak satuan membantu melihat dan membandingkan luas tanpa menumpuk atau menyisakan ruang.",
    learningSteps: [
      "Pilih petak satuan yang sama besar.",
      "Tutupi permukaan dengan petak tanpa celah dan tanpa tumpang tindih.",
      "Hitung seluruh petak untuk membandingkan luas permukaan.",
    ],
    coaching:
      "Petak yang tidak sama ukuran membuat perbandingan luas menjadi tidak adil.",
    reflection:
      "Hitung ulang baris dan kolom; setiap petak harus menutup bagian permukaan tepat satu kali.",
  },
  area: {
    focus:
      "Pada persegi panjang, petak-petak tersusun dalam baris dan kolom. Karena tiap baris memiliki banyak petak yang sama, luas dapat dihitung dengan perkalian, bukan menghitung satu per satu.",
    learningSteps: [
      "Tentukan panjang dan lebar dalam satuan yang sama.",
      "Kalikan banyak satuan pada baris dan kolom.",
      "Tuliskan hasil dengan satuan persegi.",
    ],
    coaching:
      "Luas menghitung petak di dalam permukaan, sehingga satuannya berbentuk persegi seperti $\\text{cm}^2$.",
    reflection:
      "Bayangkan petak-petak di dalam bangun: hasil perkalian harus sesuai dengan jumlah baris dan kolom.",
  },
  volume: {
    focus:
      "Volume menunjukkan banyak ruang di dalam bangun. Kubus satuan dapat ditata menjadi lapisan; menghitung banyak kubus per lapisan lalu mengalikan banyak lapisan membuat hitungan lebih teratur.",
    learningSteps: [
      "Hitung kubus pada satu lapisan dengan melihat baris dan kolom.",
      "Hitung berapa lapisan yang ditumpuk.",
      "Kalikan kubus tiap lapisan dengan jumlah lapisan.",
    ],
    coaching:
      "Perhatikan kedalaman dan lapisan yang tertutup oleh kubus di bagian depan.",
    reflection:
      "Pastikan setiap lapisan memiliki susunan yang sama sebelum mengalikan jumlahnya.",
  },
  shape: {
    focus:
      "Segi banyak dikenali dari batasnya yang tertutup dan tersusun dari garis lurus. Menghitung sisi serta titik sudut membuat nama bangun lebih mudah ditentukan.",
    learningSteps: [
      "Pastikan garis-garisnya bertemu sehingga bangun tertutup.",
      "Hitung sisi lurus dan titik sudut satu per satu.",
      "Gunakan jumlah sisi untuk menyebut nama segi banyak.",
    ],
    coaching:
      "Lingkaran bukan segi banyak karena batasnya melengkung, sedangkan bentuk terbuka belum membatasi daerah.",
    reflection:
      "Mulai dari satu titik dan telusuri keliling bangun agar tidak menghitung sisi yang sama dua kali.",
  },
  perimeter: {
    focus:
      "Keliling adalah panjang lintasan yang mengitari tepi bangun, seperti pagar di sekeliling taman. Karena semua sisi luar dilalui, setiap panjang sisi perlu dihitung.",
    learningSteps: [
      "Tandai seluruh sisi yang menjadi batas luar bangun.",
      "Samakan satuan, lalu jumlahkan panjang sisi-sisinya.",
      "Tulis hasil sebagai satuan panjang, bukan satuan persegi.",
    ],
    coaching:
      "Jangan tertukar antara keliling yang mengitari tepi dan luas yang menutupi bagian dalam.",
    reflection:
      "Telusuri kembali sisi-sisi bangun untuk memastikan tidak ada sisi yang terlewat atau dihitung dua kali.",
  },
  "triangle-area": {
    focus:
      "Segitiga menutupi setengah permukaan persegi panjang yang alas dan tingginya sama. Itulah sebabnya perhitungan luas segitiga memakai faktor setengah.",
    learningSteps: [
      "Temukan alas dan tinggi yang saling tegak lurus.",
      "Kalikan alas dengan tinggi untuk memperoleh luas persegi panjang pembanding.",
      "Ambil setengah hasil tersebut dan tulis satuan persegi.",
    ],
    coaching:
      "Tinggi bukan selalu sisi miring. Tinggi harus membentuk sudut siku-siku dengan alas.",
    reflection:
      "Bandingkan hasil dengan luas persegi panjang pembanding; luas segitiga harus setengahnya.",
  },
  data: {
    focus:
      "Data adalah kumpulan informasi untuk menjawab pertanyaan. Mengelompokkan jawaban ke kategori yang jelas membuat jumlah tiap kelompok mudah dihitung dan dibandingkan.",
    learningSteps: [
      "Tentukan pertanyaan dan informasi apa yang perlu dikumpulkan.",
      "Catat setiap jawaban pada kategori yang sesuai.",
      "Hitung kembali jumlah seluruh catatan dan ringkas hasilnya.",
    ],
    coaching:
      "Kategori harus jelas dan tidak tumpang tindih agar satu jawaban tidak dihitung dua kali.",
    reflection:
      "Jumlah setiap kategori seharusnya sama dengan jumlah data yang dikumpulkan.",
  },
  pictogram: {
    focus:
      "Piktogram mengubah jumlah menjadi gambar agar data cepat dikenali. Kunci membacanya adalah memperhatikan legenda, karena satu gambar bisa mewakili lebih dari satu benda.",
    learningSteps: [
      "Baca legenda untuk mengetahui nilai setiap gambar.",
      "Hitung gambar pada tiap kategori dan kalikan dengan nilai lambangnya.",
      "Jumlahkan atau bandingkan hasil sesuai pertanyaan.",
    ],
    coaching:
      "Jangan langsung menghitung gambar sebagai satu benda sebelum membaca keterangannya.",
    reflection:
      "Cocokkan kembali jumlah gambar dan legenda sebelum menyimpulkan total data.",
  },
  "bar-chart": {
    focus:
      "Diagram batang menampilkan jumlah sebagai tinggi atau panjang batang. Skala yang teratur membuat kita dapat membandingkan kategori dan membaca selisihnya.",
    learningSteps: [
      "Baca judul, nama kategori, dan skala pada sumbu.",
      "Temukan nilai setiap batang dengan mengikuti garis skalanya.",
      "Bandingkan atau jumlahkan nilai sesuai hal yang ditanyakan.",
    ],
    coaching:
      "Jarak garis skala tidak selalu bernilai satu; baca angka pada sumbu sebelum menghitung batang.",
    reflection:
      "Cek apakah jawaban sesuai tinggi batang dan skala yang tertulis pada diagram.",
  },
  "read-data": {
    focus:
      "Membaca data berarti mencari informasi tertentu dari tabel, piktogram, atau diagram. Pertanyaannya bisa meminta jumlah, selisih, nilai terbanyak, atau kategori tertentu.",
    learningSteps: [
      "Baca judul dan keterangan untuk memahami data yang ditampilkan.",
      "Cari kategori atau nilai yang diminta pertanyaan.",
      "Hitung total atau selisih dan tulis jawaban dengan jelas.",
    ],
    coaching:
      "Tandai dulu kata kunci seperti 'jumlah seluruhnya', 'selisih', atau 'paling banyak'.",
    reflection:
      "Baca ulang pertanyaannya; pastikan kamu menjawab jenis informasi yang diminta.",
  },
};

const definitions: Record<Grade4LessonId, LessonDefinition> = {
  "g4-number-10000": {
    title: "Bilangan sampai 10.000",
    summary:
      "Bilangan empat angka tersusun dari ribuan, ratusan, puluhan, dan satuan. Baca dari nilai tempat terbesar; angka nol tetap menjaga posisi angka lain.",
    tip: "Mulai membaca dari tempat terbesar, lalu bergerak ke kanan.",
    kind: "number",
  },
  "g4-number-100000": {
    title: "Bilangan sampai 100.000",
    summary:
      "Bilangan sampai seratus ribu memiliki tempat puluh ribuan hingga satuan. Memecah bilangan berdasarkan nilai tempat membuatnya lebih mudah dibaca dan ditulis.",
    tip: "Titik pada penulisan bilangan membantu memisahkan kelompok ribuan.",
    kind: "number",
  },
  "g4-place-value": {
    title: "Nilai tempat dan nilai angka",
    summary:
      "Posisi angka menentukan nilainya. Pada bilangan $58.432$, angka $8$ bernilai $8.000$ karena menempati tempat ribuan.",
    tip: "Angka yang sama bisa memiliki nilai berbeda jika tempatnya berubah.",
    kind: "place",
  },
  "g4-compare-order": {
    title: "Membandingkan dan mengurutkan bilangan",
    summary:
      "Bandingkan angka dari tempat paling kiri. Jika nilainya sama, periksa tempat berikutnya sampai ada angka yang berbeda.",
    tip: "Pastikan jumlah digitnya, lalu bandingkan dari kiri ke kanan.",
    kind: "compare",
  },
  "g4-rounding": {
    title: "Pembulatan bilangan",
    summary:
      "Pembulatan membantu membuat perkiraan yang cepat. Lihat angka tepat di sebelah kanan tempat yang ingin dibulatkan: angka $5$ atau lebih membuatnya naik.",
    tip: "Tentukan dulu pembulatan ke puluhan, ratusan, atau ribuan.",
    kind: "round",
  },
  "g4-add-large": {
    title: "Penjumlahan bilangan besar",
    summary:
      "Susun angka menurut nilai tempat, lalu jumlahkan mulai dari satuan. Jika jumlahnya mencapai $10$, simpan satu ke kolom berikutnya.",
    tip: "Luruskan titik ribuan dan setiap kolom sebelum mulai menghitung.",
    kind: "add",
  },
  "g4-subtract-large": {
    title: "Pengurangan bilangan besar",
    summary:
      "Pengurangan mencari selisih atau sisa. Kurangi dari satuan; jika angka atas kurang, pinjam satu kelompok dari tempat di sebelah kiri.",
    tip: "Periksa jawaban dengan menambahkan hasil dan bilangan pengurang.",
    kind: "subtract",
  },
  "g4-multiply-large": {
    title: "Perkalian bilangan besar",
    summary:
      "Kalikan dari satuan pengali, lalu lanjutkan ke puluhan jika pengalinya dua angka. Nilai simpanan ikut ditambahkan pada langkah selanjutnya.",
    tip: "Pecah pengali dua angka, misalnya $12=10+2$, untuk memeriksa hasil.",
    kind: "multiply",
  },
  "g4-long-division": {
    title: "Pembagian bersusun",
    summary:
      "Pembagian bersusun mencari berapa kali pembagi masuk ke bagian bilangan yang sedang diperiksa. Kalikan, kurangkan, lalu turunkan angka berikutnya.",
    tip: "Cek hasil dengan hubungan pembagian: hasil bagi dikali pembagi.",
    kind: "divide",
  },
  "g4-operation-properties": {
    title: "Sifat-sifat operasi hitung",
    summary:
      "Pada penjumlahan dan perkalian, menukar urutan bilangan tidak mengubah hasil. Pengelompokan juga dapat diubah pada operasi tersebut.",
    tip: "Sifat komutatif berlaku untuk tambah dan kali, bukan untuk kurang atau bagi.",
    kind: "properties",
  },
  "g4-mixed-operations": {
    title: "Operasi hitung campuran",
    summary:
      "Kerjakan operasi dalam kurung lebih dahulu, kemudian perkalian atau pembagian, lalu penjumlahan atau pengurangan.",
    tip: "Jangan menghitung semuanya dari kiri tanpa memeriksa urutan operasinya.",
    kind: "mixed",
  },
  "g4-multiples": {
    title: "Kelipatan bilangan",
    summary:
      "Kelipatan didapat dengan menjumlahkan bilangan yang sama berulang kali. Kelipatan $4$ misalnya $4, 8, 12, 16, \\ldots$.",
    tip: "Melompat pada garis bilangan membantu menemukan kelipatan.",
    kind: "multiples",
  },
  "g4-factors": {
    title: "Faktor bilangan",
    summary:
      "Faktor adalah bilangan yang membagi habis suatu bilangan. Pasangkan perkalian yang hasilnya sama untuk menemukan semua faktor.",
    tip: "Jika $a\\times b=n$, maka $a$ dan $b$ adalah faktor dari $n$.",
    kind: "factors",
  },
  "g4-primes": {
    title: "Bilangan prima",
    summary:
      "Bilangan prima lebih besar dari $1$ dan hanya memiliki dua faktor, yaitu $1$ dan bilangan itu sendiri. Bilangan $1$ bukan bilangan prima.",
    tip: "Coba bagi dengan bilangan prima kecil untuk memeriksa.",
    kind: "prime",
  },
  "g4-common-factors-multiples": {
    title: "Faktor persekutuan dan kelipatan persekutuan",
    summary:
      "Faktor persekutuan dimiliki bersama oleh dua bilangan. Kelipatan persekutuan muncul pada daftar kelipatan keduanya.",
    tip: "Tulis daftar faktor atau kelipatan kedua bilangan, lalu cari yang sama.",
    kind: "common",
  },
  "g4-picture-patterns": {
    title: "Pola gambar",
    summary:
      "Pola gambar tersusun dari bagian yang berulang atau bertambah. Amati apa yang berubah dari satu gambar ke gambar berikutnya.",
    tip: "Cari bagian yang berulang dan hitung pertambahan setiap langkah.",
    kind: "pattern",
  },
  "g4-number-patterns": {
    title: "Pola bilangan",
    summary:
      "Pola bilangan mengikuti aturan tertentu, misalnya selalu bertambah atau berkurang dengan jumlah yang sama.",
    tip: "Bandingkan dua suku yang berdekatan untuk menemukan aturannya.",
    kind: "pattern",
  },
  "g4-next-term": {
    title: "Menentukan suku berikutnya",
    summary:
      "Untuk mencari suku berikutnya, temukan aturan perubahan pada suku-suku sebelumnya, lalu terapkan aturan yang sama.",
    tip: "Uji aturan pada lebih dari satu pasangan suku agar tidak terkecoh.",
    kind: "pattern",
  },
  "g4-fraction-value": {
    title: "Mengenal pecahan dan nilai pecahan",
    summary:
      "Pecahan menunjukkan bagian yang sama besar dari satu keseluruhan. Penyebut menyatakan jumlah bagian, sedangkan pembilang menyatakan bagian yang dipilih.",
    tip: "Bagian pada gambar harus sama besar sebelum ditulis sebagai pecahan.",
    kind: "fraction",
  },
  "g4-equivalent-fractions": {
    title: "Pecahan senilai",
    summary:
      "Pecahan senilai tampak berbeda, tetapi menunjukkan nilai yang sama. Kalikan atau bagi pembilang dan penyebut dengan bilangan yang sama.",
    tip: "Apa pun yang dilakukan pada pembilang, lakukan juga pada penyebut.",
    kind: "equivalent",
  },
  "g4-simplifying-fractions": {
    title: "Menyederhanakan pecahan",
    summary:
      "Pecahan disederhanakan dengan membagi pembilang dan penyebut oleh faktor yang sama sampai tidak dapat diperkecil lagi.",
    tip: "Hasil paling sederhana tidak memiliki faktor persekutuan selain $1$.",
    kind: "simplify",
  },
  "g4-compare-fractions": {
    title: "Membandingkan dan mengurutkan pecahan",
    summary:
      "Untuk penyebut sama, pecahan dengan pembilang lebih besar nilainya lebih besar. Jika penyebut berbeda, samakan penyebut atau bandingkan dengan gambar.",
    tip: "Samakan penyebut sebelum mengurutkan pecahan yang berbeda-beda.",
    kind: "fraction-compare",
  },
  "g4-add-fractions": {
    title: "Penjumlahan pecahan berpenyebut sama",
    summary:
      "Jika penyebutnya sama, jumlahkan pembilangnya dan pertahankan penyebut. Sederhanakan hasil jika masih bisa.",
    tip: "Penyebut tetap sama karena ukuran bagian tidak berubah.",
    kind: "fraction-add",
  },
  "g4-subtract-fractions": {
    title: "Pengurangan pecahan berpenyebut sama",
    summary:
      "Jika penyebutnya sama, kurangkan pembilangnya dan pertahankan penyebut. Pastikan bagian yang dikurangi tidak lebih besar dari bagian awal.",
    tip: "Kurangi banyaknya bagian, bukan ukuran tiap bagian.",
    kind: "fraction-subtract",
  },
  "g4-mixed-fractions": {
    title: "Pecahan campuran dan penerapannya",
    summary:
      "Pecahan campuran memiliki bilangan bulat dan pecahan biasa. Untuk menghitung, ubah ke pecahan biasa atau gunakan gambar bagian utuh dan bagian pecahan.",
    tip: "Satu bilangan utuh dapat ditulis sebagai pecahan dengan pembilang sama dengan penyebut.",
    kind: "mixed-fraction",
  },
  "g4-measure-units": {
    title: "Satuan panjang dan berat",
    summary:
      "Pilih satuan yang sesuai dengan benda. Panjang dapat diukur dengan mm, cm, m, atau km; berat dapat dinyatakan dalam g dan kg.",
    tip: "Selalu tulis satuannya, bukan hanya angkanya.",
    kind: "measure",
  },
  "g4-unit-conversion": {
    title: "Mengubah satuan",
    summary:
      "Konversi mengubah cara menulis ukuran, bukan ukuran bendanya. Samakan satuan sebelum menjumlahkan atau membandingkan.",
    tip: "$1\\text{ m}=100\\text{ cm}$ dan $1\\text{ kg}=1.000\\text{ g}$.",
    kind: "conversion",
  },
  "g4-time-duration": {
    title: "Satuan waktu dan durasi",
    summary:
      "Waktu dapat dinyatakan dalam jam dan menit. Durasi adalah jarak waktu dari mulai hingga selesai.",
    tip: "$1$ jam sama dengan $60$ menit; gunakan garis waktu saat melewati pergantian jam.",
    kind: "time",
  },
  "g4-area-concept": {
    title: "Konsep luas",
    summary:
      "Luas menunjukkan seberapa besar permukaan yang tertutup. Kita dapat membandingkannya dengan menutup permukaan memakai petak persegi tanpa celah atau tumpang tindih.",
    tip: "Gunakan petak satuan yang sama besar supaya perbandingan adil.",
    kind: "area-concept",
  },
  "g4-area-square-units": {
    title: "Luas dengan satuan persegi",
    summary:
      "Luas persegi panjang dapat ditemukan dengan menghitung petak satuan. Banyak petak sama dengan jumlah baris dikali jumlah kolom.",
    tip: "Luas memakai satuan persegi seperti $\\text{cm}^2$, bukan satuan panjang biasa.",
    kind: "area",
  },
  "g4-volume-cubes": {
    title: "Konsep volume dengan kubus satuan",
    summary:
      "Volume menyatakan banyak ruang yang ditempati benda. Bangun ruang dapat diisi kubus satuan dan volumenya dihitung dengan menjumlahkan seluruh kubus.",
    tip: "Jangan lupa menghitung lapisan yang tersembunyi di belakang.",
    kind: "volume",
  },
  "g4-polygon-features": {
    title: "Ciri-ciri bangun datar (segi banyak)",
    summary:
      "Segi banyak adalah bangun datar tertutup yang dibatasi garis-garis lurus. Sisi, sudut, dan titik sudut membantu kita mengelompokkan bentuk.",
    tip: "Bentuk harus tertutup dan sisinya lurus agar termasuk segi banyak.",
    kind: "shape",
  },
  "g4-perimeter": {
    title: "Keliling bangun datar",
    summary:
      "Keliling adalah panjang seluruh sisi yang membatasi bangun. Jumlahkan panjang setiap sisi dengan satuan yang sama.",
    tip: "Keliling adalah jarak mengitari bangun, bukan luas bagian dalamnya.",
    kind: "perimeter",
  },
  "g4-rectangle-area": {
    title: "Luas persegi dan persegi panjang",
    summary:
      "Luas persegi panjang ditemukan dari panjang dikali lebar. Pada persegi, semua sisinya sama sehingga luasnya sisi dikali sisi.",
    tip: "Pastikan panjang dan lebar memakai satuan yang sama.",
    kind: "area",
  },
  "g4-triangle-area": {
    title: "Luas segitiga sederhana",
    summary:
      "Luas segitiga adalah setengah dari luas persegi panjang yang memiliki alas dan tinggi sama. Tinggi harus tegak lurus terhadap alas.",
    tip: "Ingat faktor setengah: $L=\\frac{1}{2}\\times a\\times t$.",
    kind: "triangle-area",
  },
  "g4-organize-data": {
    title: "Mengumpulkan dan mengorganisir data",
    summary:
      "Data dikumpulkan untuk menjawab pertanyaan. Kelompokkan jawaban dengan kategori yang jelas, lalu hitung banyak data pada tiap kategori.",
    tip: "Pastikan setiap jawaban tercatat satu kali dan masuk ke kategori yang tepat.",
    kind: "data",
  },
  "g4-pictogram": {
    title: "Menyajikan data dalam piktogram",
    summary:
      "Piktogram memakai gambar sebagai lambang jumlah. Keterangan harus menjelaskan nilai setiap gambar agar pembaca dapat menghitung dengan benar.",
    tip: "Periksa apakah satu gambar mewakili satu benda atau beberapa benda.",
    kind: "pictogram",
  },
  "g4-bar-chart": {
    title: "Menyajikan data dalam diagram batang",
    summary:
      "Diagram batang membandingkan jumlah pada beberapa kategori. Tinggi batang menunjukkan frekuensi dan semua batang memakai skala yang sama.",
    tip: "Mulai skala dari nol dan beri nama pada sumbu serta kategori.",
    kind: "bar-chart",
  },
  "g4-read-data": {
    title: "Membaca data",
    summary:
      "Data pada tabel, piktogram, atau diagram batang dapat digunakan untuk mencari jumlah, selisih, nilai terbanyak, dan informasi lainnya.",
    tip: "Baca judul, kategori, skala, dan keterangan sebelum menjawab.",
    kind: "read-data",
  },
};

const formatNumber = (value: number) => value.toLocaleString("id-ID");
const difficulty = (index: number): Grade4Example["difficulty"] =>
  index < 2 ? "Mudah" : index < 4 ? "Sedang" : "Sulit";
const numericChoices = (answer: number, unit = "") => [
  `${formatNumber(answer)}${unit}`,
  `${formatNumber(answer + Math.max(1, Math.round(answer * 0.1)))}${unit}`,
  `${formatNumber(Math.max(0, answer - Math.max(1, Math.round(answer * 0.1))))}${unit}`,
];
const fractionText = (numerator: number, denominator: number) =>
  `\\frac{${numerator}}{${denominator}}`;
const PLACE_NAMES = [
  "satuan",
  "puluhan",
  "ratusan",
  "ribuan",
  "puluh ribuan",
  "ratus ribuan",
];

function explainAddition(a: number, b: number) {
  const first = String(a).split("").reverse().map(Number);
  const second = String(b).split("").reverse().map(Number);
  const steps: string[] = [];
  let carry = 0;
  for (
    let place = 0;
    place < Math.max(first.length, second.length) || carry;
    place++
  ) {
    const left = first[place] ?? 0;
    const right = second[place] ?? 0;
    const total = left + right + carry;
    const nextCarry = Math.floor(total / 10);
    steps.push(
      `${PLACE_NAMES[place]}: $${left}+${right}${carry ? `+${carry}` : ""}=${total}$. ` +
        `Tulis $${total % 10}${nextCarry ? `$, lalu simpan $${nextCarry}$ ke tempat berikutnya.` : "$ tanpa menyimpan."}`,
    );
    carry = nextCarry;
  }
  return steps;
}

function explainSubtraction(a: number, b: number) {
  const first = String(a).split("").reverse().map(Number);
  const second = String(b).split("").reverse().map(Number);
  const steps: string[] = [];
  let borrow = 0;
  for (let place = 0; place < first.length; place++) {
    const original = first[place] ?? 0;
    const top = original - borrow;
    const bottom = second[place] ?? 0;
    if (top < bottom) {
      const exchanged = top + 10;
      steps.push(
        `${PLACE_NAMES[place]}: $${top}$ belum cukup untuk dikurangi $${bottom}$. Tukar $1$ dari tempat di kiri sehingga menjadi $${exchanged}-${bottom}=${exchanged - bottom}$.`,
      );
      borrow = 1;
    } else {
      steps.push(`${PLACE_NAMES[place]}: $${top}-${bottom}=${top - bottom}$.`);
      borrow = 0;
    }
  }
  return steps;
}

function explainLongDivision(dividend: number, divisor: number) {
  const steps: string[] = [];
  let remainder = 0;
  for (const digit of String(dividend)) {
    const partial = remainder * 10 + Number(digit);
    const quotientDigit = Math.floor(partial / divisor);
    const product = quotientDigit * divisor;
    const nextRemainder = partial - product;
    steps.push(
      `Turunkan digit $${digit}$: bilangan sementara $${remainder}\\times10+${digit}=${partial}$. ` +
        `Bagi $${partial}\\div${divisor}=${quotientDigit}$, lalu kurangi $${partial}-${product}=${nextRemainder}$.`,
    );
    remainder = nextRemainder;
  }
  return steps;
}

function makeExamples(kind: ExampleKind, seed: number): Grade4Example[] {
  return Array.from({ length: 5 }, (_, index) => {
    const n = index + seed;
    const easy = difficulty(index);
    let question = "";
    let steps: string[] = [];
    let answer = "";
    let choices: string[] = [];

    switch (kind) {
      case "number": {
        const value = seed === 0 ? 2_304 + index * 1_103 : 23_045 + n * 4_011;
        const digits = value
          .toString()
          .padStart(value < 10_000 ? 4 : 5, "0")
          .split("")
          .map(Number);
        const name =
          value < 10_000
            ? `${digits[0]} ribuan, ${digits[1]} ratusan, ${digits[2]} puluhan, dan ${digits[3]} satuan`
            : `${digits[0]} puluh ribuan, ${digits[1]} ribuan, ${digits[2]} ratusan, ${digits[3]} puluhan, dan ${digits[4]} satuan`;
        question = `Tuliskan lambang bilangan yang terdiri dari ${name}.`;
        answer = formatNumber(value);
        steps = [
          `Tempatkan setiap angka pada urutannya: $${digits.join("")}$.`,
          `Baca dari tempat terbesar; bilangan yang terbentuk adalah $${answer}$.`,
        ];
        choices = [
          answer,
          formatNumber(value + 100),
          formatNumber(Math.max(0, value - 10)),
        ];
        break;
      }
      case "place": {
        const value = 24_516 + n * 1_321;
        const digit = Math.floor(value / 1_000) % 10;
        const result = digit * 1_000;
        question = `Berapa nilai angka $${digit}$ pada bilangan $${formatNumber(value)}$?`;
        answer = formatNumber(result);
        steps = [
          `Angka $${digit}$ berada pada tempat ribuan.`,
          `Nilainya adalah $${digit}\\times1.000=${answer}$.`,
        ];
        choices = numericChoices(result);
        break;
      }
      case "compare": {
        const a = 34_215 + n * 313;
        const b = a + (n % 2 === 0 ? 270 : -170);
        const relation = a < b ? "<" : ">";
        question = `Lengkapi perbandingan berikut: $${formatNumber(a)}\\;\\square\\;${formatNumber(b)}$.`;
        answer = `${formatNumber(a)} ${relation} ${formatNumber(b)}`;
        steps = [
          `Bandingkan angka dari tempat puluh ribuan ke kanan.`,
          `Pada tempat pertama yang berbeda, ${a < b ? "angka di bilangan pertama lebih kecil" : "angka di bilangan pertama lebih besar"}.`,
          `Jadi, $${formatNumber(a)}${relation}${formatNumber(b)}$.`,
        ];
        choices = [
          answer,
          `${formatNumber(a)} ${relation === "<" ? ">" : "<"} ${formatNumber(b)}`,
          `${formatNumber(a)} = ${formatNumber(b)}`,
        ];
        break;
      }
      case "round": {
        const value = 18_347 + n * 1_127;
        const base = index < 2 ? 10 : 100;
        const result = Math.round(value / base) * base;
        const digit = Math.floor(value / (base / 10)) % 10;
        question = `Bulatkan $${formatNumber(value)}$ ke ${base === 10 ? "puluhan" : "ratusan"} terdekat.`;
        answer = formatNumber(result);
        steps = [
          `Periksa angka di sebelah kanan tempat tujuan: $${digit}$.`,
          `${digit >= 5 ? "Karena nilainya minimal 5, naikkan" : "Karena nilainya kurang dari 5, pertahankan"} angka pada tempat tujuan.`,
          `Hasil pembulatan adalah $${answer}$.`,
        ];
        choices = numericChoices(result);
        break;
      }
      case "add": {
        const a = 12_438 + n * 1_203;
        const b = 3_576 + n * 317;
        const result = a + b;
        question = `Hitung $${formatNumber(a)}+${formatNumber(b)}$.`;
        answer = formatNumber(result);
        steps = [
          ...explainAddition(a, b),
          `Gabungkan semua digit hasil sesuai nilai tempatnya: $${formatNumber(a)}+${formatNumber(b)}=${formatNumber(result)}$.`,
          `Jadi, jumlah kedua bilangan adalah $${answer}$.`,
        ];
        choices = numericChoices(result);
        break;
      }
      case "subtract": {
        const a = 45_210 + n * 2_107;
        const b = 8_634 + n * 503;
        const result = a - b;
        question = `Hitung $${formatNumber(a)}-${formatNumber(b)}$.`;
        answer = formatNumber(result);
        steps = [
          ...explainSubtraction(a, b),
          `Setelah semua kolom dikurangkan, selisihnya adalah $${formatNumber(a)}-${formatNumber(b)}=${formatNumber(result)}$.`,
          `Jadi, hasil pengurangannya $${answer}$.`,
        ];
        choices = numericChoices(result);
        break;
      }
      case "multiply": {
        const a = 124 + n * 17;
        const b = index < 3 ? 4 + (n % 5) : 12 + (n % 4);
        const result = a * b;
        question = `Hitung $${a}\\times${b}$.`;
        answer = formatNumber(result);
        if (b < 10) {
          steps = [
            `Artinya ada $${b}$ kelompok, dan setiap kelompok berisi $${a}$.`,
            `Kelompokkan dengan perkalian: $${a}\\times${b}=${formatNumber(result)}$.`,
            `Jadi, jumlah seluruhnya adalah $${answer}$.`,
          ];
        } else {
          const tens = Math.floor(b / 10) * 10;
          const ones = b % 10;
          const tensProduct = a * tens;
          const onesProduct = a * ones;
          steps = [
            `Uraikan pengali: $${b}=${tens}+${ones}$.`,
            `Kalikan bagian puluhan: $${a}\\times${tens}=${formatNumber(tensProduct)}$.`,
            `Kalikan bagian satuan: $${a}\\times${ones}=${formatNumber(onesProduct)}$.`,
            `Jumlahkan hasil bagian: $${formatNumber(tensProduct)}+${formatNumber(onesProduct)}=${formatNumber(result)}$.`,
            `Jadi, hasil perkaliannya adalah $${answer}$.`,
          ];
        }
        choices = numericChoices(result);
        break;
      }
      case "divide": {
        const divisor = 3 + (n % 7);
        const quotient = 126 + n * 13;
        const dividend = divisor * quotient;
        question = `Selesaikan pembagian bersusun $${formatNumber(dividend)}\\div${divisor}$.`;
        answer = formatNumber(quotient);
        steps = [
          `Mulai dari digit paling kiri. Pada setiap langkah, bagi bilangan sementara dengan $${divisor}$.`,
          ...explainLongDivision(dividend, divisor),
          `Periksa dengan perkalian kebalikan: $${quotient}\\times${divisor}=${formatNumber(dividend)}$.`,
          `Jadi, hasil bagi dari $${formatNumber(dividend)}\\div${divisor}$ adalah $${answer}$.`,
        ];
        choices = numericChoices(quotient);
        break;
      }
      case "properties": {
        const a = 12 + n;
        const b = 7 + (n % 5);
        const c = 3 + (n % 4);
        const operation = index % 2 === 0 ? "+" : "\\times";
        const result = operation === "+" ? a + b + c : a * b * c;
        question = `Lengkapi dengan sifat pengelompokan: $(${a}${operation}${b})${operation}${c}=${a}${operation}(${b}${operation}\\square)$. Angka apa yang mengisi kotak?`;
        answer = `${c}`;
        steps = [
          `Sifat asosiatif mengubah pengelompokan, bukan urutan bilangannya.`,
          `Kedua sisi tetap memakai bilangan $${a}$, $${b}$, dan $${c}$.`,
          `Hasilnya sama-sama $${result}$; kotaknya berisi $${c}$.`,
        ];
        choices = [`${c}`, `${b}`, `${a}`];
        break;
      }
      case "mixed": {
        const a = 8 + n;
        const b = 4 + (n % 3);
        const c = 3 + (n % 4);
        const result = a + b * c;
        question = `Hitung $${a}+${b}\\times${c}$.`;
        answer = `${result}`;
        steps = [
          `Kerjakan perkalian terlebih dahulu: $${b}\\times${c}=${b * c}$.`,
          `Lanjutkan penjumlahan: $${a}+${b * c}=${result}$.`,
          `Jadi, hasilnya $${result}$.`,
        ];
        choices = numericChoices(result);
        break;
      }
      case "multiples": {
        const value = 3 + n;
        const start = 2 + (index % 2);
        const result = Array.from({ length: 5 }, (_, i) => value * (start + i));
        question = `Tuliskan lima kelipatan pertama dari $${value}$ mulai dari $${value * start}$.`;
        answer = result.join(", ");
        steps = [
          `Tambahkan $${value}$ setiap kali.`,
          result
            .slice(1)
            .map((item, i) => `$${result[i]}+${value}=${item}$`)
            .join("; ") + ".",
          `Lima kelipatannya adalah $${answer.replaceAll(", ", ", ")}$.`,
        ];
        choices = [
          answer,
          result.map((item, i) => (i === 2 ? item + value : item)).join(", "),
          result.map((item) => item + value).join(", "),
        ];
        break;
      }
      case "factors": {
        const value = [18, 24, 28, 36, 40][index];
        const result = Array.from({ length: value }, (_, i) => i + 1).filter(
          (candidate) => value % candidate === 0,
        );
        question = `Sebutkan semua faktor positif dari $${value}$.`;
        answer = result.join(", ");
        steps = [
          `Cari pasangan perkalian yang hasilnya $${value}$.`,
          result
            .slice(0, Math.ceil(result.length / 2))
            .map((item) => `$${item}\\times${value / item}=${value}$`)
            .join("; ") + ".",
          `Gabungkan pasangan tanpa mengulang: $${answer}$.`,
        ];
        choices = [answer, result.slice(0, -1).join(", "), `1, 2, ${value}`];
        break;
      }
      case "prime": {
        const candidates = [29, 35, 41, 49, 53];
        const value = candidates[index];
        const isPrime = [true, false, true, false, true][index];
        answer = isPrime ? "Prima" : "Bukan prima";
        question = `Apakah $${value}$ merupakan bilangan prima?`;
        steps = [
          `Bilangan prima memiliki tepat dua faktor positif: $1$ dan dirinya sendiri.`,
          isPrime
            ? `Tidak ada bilangan selain $1$ dan $${value}$ yang membagi habis $${value}$.`
            : `$${value}=${isPrime ? "" : index === 1 ? "5\\times7" : "7\\times7"}$, jadi ada faktor selain $1$ dan dirinya.`,
          `Kesimpulan: $${value}$ ${isPrime ? "prima" : "bukan prima"}.`,
        ];
        choices = ["Prima", "Bukan prima", "Tidak dapat ditentukan"];
        break;
      }
      case "common": {
        const pairs = [
          [12, 18],
          [16, 24],
          [20, 30],
          [18, 27],
          [24, 36],
        ];
        const [a, b] = pairs[index];
        const commonFactors = Array.from(
          { length: Math.min(a, b) },
          (_, i) => i + 1,
        ).filter((x) => a % x === 0 && b % x === 0);
        const lcm = (a * b) / commonFactors[commonFactors.length - 1];
        const wantLcm = index % 2 === 1;
        answer = `${wantLcm ? lcm : commonFactors.join(", ")}`;
        question = wantLcm
          ? `Tentukan KPK dari $${a}$ dan $${b}$.`
          : `Tentukan faktor persekutuan dari $${a}$ dan $${b}$.`;
        steps = [
          `Faktor persekutuan kedua bilangan adalah $${commonFactors.join(", ")}$.`,
          wantLcm
            ? `Kelipatan bersama terkecilnya adalah $${lcm}$.`
            : `Daftar faktor yang sama adalah $${commonFactors.join(", ")}$.`,
          `Jadi, jawabannya $${answer}$.`,
        ];
        choices = [
          answer,
          `${wantLcm ? lcm + commonFactors[commonFactors.length - 1] : commonFactors.slice(0, -1).join(", ")}`,
          `${wantLcm ? a * b : commonFactors[0]}`,
        ];
        break;
      }
      case "pattern": {
        const start = 4 + n * 2;
        const change = index % 2 === 0 ? 3 + n : -(2 + (n % 3));
        const sequence = Array.from(
          { length: 5 },
          (_, i) => start + i * change,
        );
        const next = sequence[4] + change;
        question = `Perhatikan pola $${sequence.join(", ")},\\ldots$. Berapa suku berikutnya?`;
        answer = `${next}`;
        steps = [
          `Selisih setiap dua suku berurutan adalah $${change}$.`,
          `Terapkan aturan yang sama: $${sequence[4]}${change >= 0 ? "+" : ""}${change}=${next}$.`,
          `Suku berikutnya adalah $${next}$.`,
        ];
        choices = numericChoices(next);
        break;
      }
      case "fraction": {
        const denominator = 4 + (index % 4);
        const numerator = 1 + (index % (denominator - 1));
        question = `Satu kue dipotong menjadi $${denominator}$ bagian sama besar. Jika dimakan $${numerator}$ bagian, pecahan yang dimakan adalah berapa?`;
        answer = fractionText(numerator, denominator);
        steps = [
          `Penyebut menyatakan seluruh bagian sama besar: $${denominator}$.`,
          `Pembilang menyatakan bagian yang dimakan: $${numerator}$.`,
          `Pecahannya adalah $${answer}$.`,
        ];
        choices = [
          answer,
          fractionText(denominator, numerator),
          fractionText(numerator, denominator + 1),
        ];
        break;
      }
      case "equivalent": {
        const numerator = 1 + index;
        const denominator = numerator + 2;
        const factor = 2 + (index % 3);
        const result = fractionText(numerator * factor, denominator * factor);
        question = `Tentukan pecahan yang senilai dengan $${fractionText(numerator, denominator)}$ dengan mengalikan kedua bagiannya dengan $${factor}$.`;
        answer = result;
        steps = [
          `Kalikan pembilang: $${numerator}\\times${factor}=${numerator * factor}$.`,
          `Kalikan penyebut dengan bilangan yang sama: $${denominator}\\times${factor}=${denominator * factor}$.`,
          `Pecahan senilainya adalah $${result}$.`,
        ];
        choices = [
          result,
          fractionText(numerator * factor, denominator),
          fractionText(numerator, denominator * factor),
        ];
        break;
      }
      case "simplify": {
        const pairs = [
          [6, 8],
          [9, 12],
          [10, 15],
          [12, 18],
          [15, 20],
        ];
        const [numerator, denominator] = pairs[index];
        const divisor = [2, 3, 5, 6, 5][index];
        const result = fractionText(numerator / divisor, denominator / divisor);
        question = `Sederhanakan pecahan $${fractionText(numerator, denominator)}$.`;
        answer = result;
        steps = [
          `Pembilang dan penyebut sama-sama dapat dibagi $${divisor}$.`,
          `$${numerator}\\div${divisor}=${numerator / divisor}$ dan $${denominator}\\div${divisor}=${denominator / divisor}$.`,
          `Bentuk sederhananya adalah $${result}$.`,
        ];
        choices = [
          result,
          fractionText(numerator / 2, denominator),
          fractionText(numerator, denominator / 2),
        ];
        break;
      }
      case "fraction-compare": {
        const pairs = [
          [2, 5, 3, 5],
          [3, 8, 3, 4],
          [1, 3, 2, 5],
          [4, 6, 5, 8],
          [3, 7, 4, 9],
        ];
        const [a, b, c, d] = pairs[index];
        const relation = a * d < c * b ? "<" : a * d > c * b ? ">" : "=";
        question = `Bandingkan $${fractionText(a, b)}$ dan $${fractionText(c, d)}$.`;
        answer = `${fractionText(a, b)} ${relation} ${fractionText(c, d)}`;
        steps = [
          `Kalikan silang: $${a}\\times${d}=${a * d}$ dan $${c}\\times${b}=${c * b}$.`,
          `Bandingkan hasilnya untuk menentukan tanda $${relation}$.`,
          `Jadi, $${answer}$.`,
        ];
        choices = [
          answer,
          `${fractionText(a, b)} ${relation === "<" ? ">" : "<"} ${fractionText(c, d)}`,
          `${fractionText(a, b)} = ${fractionText(c, d)}`,
        ];
        break;
      }
      case "fraction-add":
      case "fraction-subtract": {
        const den = 8 + index * 2;
        const first = 2 + (index % 3);
        const second = kind === "fraction-add" ? 1 + (index % 2) : 1;
        const numerator =
          kind === "fraction-add" ? first + second : first - second;
        question =
          kind === "fraction-add"
            ? `Hitung $${fractionText(first, den)}+${fractionText(second, den)}$.`
            : `Hitung $${fractionText(first, den)}-${fractionText(second, den)}$.`;
        answer = fractionText(numerator, den);
        steps = [
          `Penyebut sama, jadi penyebut tetap $${den}$.`,
          `$${first}${kind === "fraction-add" ? "+" : "-"}${second}=${numerator}$ pada pembilang.`,
          `Hasilnya $${answer}$.`,
        ];
        choices = [
          answer,
          fractionText(numerator, den * 2),
          fractionText(first + second, den),
        ];
        break;
      }
      case "mixed-fraction": {
        const whole = 1 + (index % 4);
        const numerator = 1 + (index % 3);
        const denominator = numerator + 2;
        const result = whole * denominator + numerator;
        question = `Ubah $${whole}\\ ${fractionText(numerator, denominator)}$ menjadi pecahan biasa.`;
        answer = fractionText(result, denominator);
        steps = [
          `Kalikan bilangan bulat dengan penyebut: $${whole}\\times${denominator}=${whole * denominator}$.`,
          `Tambahkan pembilang: $${whole * denominator}+${numerator}=${result}$.`,
          `Pecahan biasanya adalah $${answer}$.`,
        ];
        choices = [
          answer,
          fractionText(whole + numerator, denominator),
          fractionText(result, denominator + 1),
        ];
        break;
      }
      case "measure": {
        const amount = 2 + n;
        const isMass = index % 2 === 1;
        const result = amount * 1000;
        question = isMass
          ? `Ubah $${amount}\\text{ kg}$ menjadi gram.`
          : `Ubah $${amount}\\text{ m}$ menjadi sentimeter.`;
        answer = isMass
          ? `${formatNumber(result)} g`
          : `${formatNumber(result / 10)} cm`;
        const correct = isMass ? result : result / 10;
        steps = [
          `Gunakan hubungan $1\\text{ kg}=1.000\\text{ g}$ atau $1\\text{ m}=100\\text{ cm}$.`,
          `Kalikan nilai awal dengan faktor konversinya.`,
          `Hasilnya $${formatNumber(correct)}\\text{ ${isMass ? "g" : "cm"}}$.`,
        ];
        choices = numericChoices(correct, isMass ? " g" : " cm");
        break;
      }
      case "conversion": {
        const meters = 1 + (n % 4);
        const centimeters = 25 + index * 5;
        const result = meters * 100 + centimeters;
        question = `Berapa sentimeter panjang pita $${meters}\\text{ m }${centimeters}\\text{ cm}$?`;
        answer = `${result} cm`;
        steps = [
          `Ubah meter ke sentimeter: $${meters}\\text{ m}=${meters * 100}\\text{ cm}$.`,
          `Tambahkan sentimeter yang tersisa: $${meters * 100}+${centimeters}=${result}$.`,
          `Panjang pita adalah $${result}\\text{ cm}$.`,
        ];
        choices = numericChoices(result, " cm");
        break;
      }
      case "time": {
        const start = 8 * 60 + 15 + index * 7;
        const duration = 35 + index * 10;
        const finish = start + duration;
        const clock = (minutes: number) =>
          `${String(Math.floor(minutes / 60) % 24).padStart(2, "0")}.${String(minutes % 60).padStart(2, "0")}`;
        question = `Kegiatan dimulai pukul $${clock(start)}$ dan berlangsung $${duration}$ menit. Pukul berapa selesai?`;
        answer = `${clock(finish)}`;
        steps = [
          `Tambahkan $${duration}$ menit ke waktu mulai.`,
          `Lewati satu jam jika menit melewati $60$: waktu selesai menjadi $${clock(finish)}$.`,
          `Kegiatan selesai pukul $${answer}$.`,
        ];
        choices = [answer, clock(finish + 20), clock(finish - 15)];
        break;
      }
      case "area-concept": {
        const rows = 2 + (index % 4);
        const columns = 3 + (index % 3);
        const area = rows * columns;
        question = `Permukaan ditutup petak satuan dalam $${rows}$ baris dan $${columns}$ kolom. Berapa petak yang diperlukan?`;
        answer = `${area} petak satuan`;
        steps = [
          `Hitung banyak petak pada satu baris: $${columns}$.`,
          `Ada $${rows}$ baris, jadi $${rows}\\times${columns}=${area}$.`,
          `Diperlukan $${area}$ petak satuan.`,
        ];
        choices = numericChoices(area, " petak satuan");
        break;
      }
      case "area": {
        const length = 5 + n;
        const width = 3 + (index % 4);
        const area = length * width;
        question = `Sebuah persegi panjang memiliki panjang $${length}\\text{ cm}$ dan lebar $${width}\\text{ cm}$. Berapa luasnya?`;
        answer = `${area} cm²`;
        steps = [
          `Gunakan rumus $L=p\\times l$.`,
          `$L=${length}\\times${width}=${area}$.`,
          `Luasnya $${area}\\text{ cm}^2$.`,
        ];
        choices = numericChoices(area, " cm²");
        break;
      }
      case "volume": {
        const length = 2 + (index % 4);
        const width = 2 + ((index + 1) % 3);
        const height = 2 + (index % 3);
        const volume = length * width * height;
        question = `Kotak tersusun dari kubus satuan: panjang $${length}$, lebar $${width}$, dan tinggi $${height}$. Berapa kubus satuan yang mengisinya?`;
        answer = `${volume} kubus satuan`;
        steps = [
          `Hitung kubus pada satu lapisan: $${length}\\times${width}=${length * width}$.`,
          `Kalikan dengan banyak lapisan: $${length * width}\\times${height}=${volume}$.`,
          `Volumenya $${volume}$ kubus satuan.`,
        ];
        choices = numericChoices(volume, " kubus satuan");
        break;
      }
      case "shape": {
        const sides = 3 + index;
        const names = [
          "segitiga",
          "segi empat",
          "segi lima",
          "segi enam",
          "segi tujuh",
        ];
        const name = names[index];
        question = `Bangun tertutup memiliki $${sides}$ sisi lurus. Apa nama segi banyak tersebut?`;
        answer = name;
        steps = [
          `Hitung semua sisi lurusnya: ada $${sides}$.`,
          `Segi banyak dengan $${sides}$ sisi disebut ${name}.`,
          `Jadi, namanya ${name}.`,
        ];
        choices = [
          name,
          names[(index + 1) % names.length],
          names[(index + 2) % names.length],
        ];
        break;
      }
      case "perimeter": {
        const length = 7 + n;
        const width = 3 + (index % 4);
        const perimeter = 2 * (length + width);
        question = `Persegi panjang memiliki panjang $${length}\\text{ cm}$ dan lebar $${width}\\text{ cm}$. Berapa kelilingnya?`;
        answer = `${perimeter} cm`;
        steps = [
          `Keliling adalah jumlah semua sisi: $K=p+l+p+l$.`,
          `$K=2\\times(${length}+${width})=2\\times${length + width}=${perimeter}$.`,
          `Kelilingnya $${perimeter}\\text{ cm}$.`,
        ];
        choices = numericChoices(perimeter, " cm");
        break;
      }
      case "triangle-area": {
        const base = 6 + n * 2;
        const height = 3 + (index % 4);
        const area = (base * height) / 2;
        question = `Segitiga memiliki alas $${base}\\text{ cm}$ dan tinggi $${height}\\text{ cm}$. Berapa luasnya?`;
        answer = `${area} cm²`;
        steps = [
          `Gunakan rumus $L=\\frac{1}{2}\\times a\\times t$.`,
          `$L=\\frac{1}{2}\\times${base}\\times${height}=${area}$.`,
          `Luas segitiga adalah $${area}\\text{ cm}^2$.`,
        ];
        choices = numericChoices(area, " cm²");
        break;
      }
      case "data":
      case "pictogram":
      case "bar-chart":
      case "read-data": {
        const data = [4 + n, 7 + index, 5 + (n % 4)];
        const labels = ["Apel", "Jeruk", "Pisang"];
        const key = kind === "pictogram" ? 2 : 1;
        const total = data.reduce((sum, item) => sum + item, 0);
        const largest = Math.max(...data);
        const smallest = Math.min(...data);
        const wantsDifference =
          (kind === "bar-chart" || kind === "read-data") && index % 2 === 1;
        const result = wantsDifference ? largest - smallest : total;
        const resultLabel =
          kind === "pictogram" ? `${result * key} buah` : `${result} buah`;
        question =
          kind === "pictogram"
            ? `Pada piktogram, satu gambar mewakili $${key}$ buah. Ada $${data[0]}$, $${data[1]}$, dan $${data[2]}$ gambar untuk ${labels.join(", ")}. Berapa jumlah buah seluruhnya?`
            : kind === "bar-chart"
              ? `Diagram batang menunjukkan data ${labels.map((label, i) => `${label} $${data[i]}$`).join(", ")}. ${wantsDifference ? "Berapa selisih nilai terbesar dan terkecil?" : "Berapa jumlah seluruh data?"}`
              : kind === "read-data"
                ? `Tabel mencatat ${labels.map((label, i) => `${label} $${data[i]}$`).join(", ")}. ${wantsDifference ? "Berapa selisih data terbesar dan terkecil?" : "Berapa jumlah seluruh data?"}`
                : `Data pilihan buah adalah ${labels.map((label, i) => `${label} $${data[i]}$`).join(", ")}. Berapa jumlah seluruh pilihan?`;
        const rawResult = wantsDifference ? largest - smallest : total;
        answer = kind === "pictogram" ? `${total * key} buah` : resultLabel;
        const answerNumber = kind === "pictogram" ? total * key : rawResult;
        steps = [
          `${wantsDifference ? `Nilai terbesar $${largest}$ dikurangi nilai terkecil $${smallest}$.` : `Jumlahkan data kategori: $${data.join("+")}=${total}$.`}`,
          ...(kind === "pictogram"
            ? [
                `Setiap gambar mewakili $${key}$ buah, sehingga $${total}\\times${key}=${answerNumber}$.`,
              ]
            : []),
          `Jawabannya adalah $${answerNumber}$ buah.`,
        ];
        choices = numericChoices(answerNumber, " buah");
        break;
      }
    }

    const guide = LEARNING_GUIDES[kind];
    return {
      difficulty: easy,
      question,
      explanationIntro: `Sebelum mulai menghitung, baca soal sekali lagi dan tentukan informasi yang sudah diketahui. ${guide.coaching}`,
      steps,
      selfCheck: guide.reflection,
      answer,
      choices,
    };
  });
}

const lessonMap: Partial<Record<Grade4LessonId, Grade4Lesson>> = {};
const lessonIds = GRADE_4_LESSON_ID_GROUPS.flat();

lessonIds.forEach((lessonId, index) => {
  const lesson = definitions[lessonId];
  lessonMap[lessonId] = {
    ...lesson,
    ...LEARNING_GUIDES[lesson.kind],
    examples: makeExamples(lesson.kind, index % 7),
  };
});

function isCompleteLessonMap(
  candidate: Partial<Record<Grade4LessonId, Grade4Lesson>>,
): candidate is Record<Grade4LessonId, Grade4Lesson> {
  return lessonIds.every((lessonId) => candidate[lessonId] !== undefined);
}

if (!isCompleteLessonMap(lessonMap)) {
  throw new Error("A class-four lesson is missing its generated content.");
}

export const GRADE_4_LESSONS: Record<Grade4LessonId, Grade4Lesson> = lessonMap;
