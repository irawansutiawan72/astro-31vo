export const GRADE_5_LESSON_ID_GROUPS = [
  [
    "g5-read-write-100000",
    "g5-number-million",
    "g5-place-value-million",
    "g5-compare-round-million",
  ],
  ["g5-add-subtract", "g5-multiply", "g5-divide", "g5-mixed-operations"],
  [
    "g5-factor-prime-review",
    "g5-prime-factorization",
    "g5-lcm-prime",
    "g5-gcd-prime",
  ],
  [
    "g5-fraction-equivalent",
    "g5-fraction-compare",
    "g5-fraction-add",
    "g5-fraction-subtract",
    "g5-mixed-fraction",
    "g5-fraction-multiply",
    "g5-fraction-divide",
  ],
  [
    "g5-decimal-place",
    "g5-fraction-decimal",
    "g5-decimal-compare",
    "g5-percent",
    "g5-fraction-decimal-percent",
  ],
  [
    "g5-perimeter-rectangle",
    "g5-perimeter-polygons",
    "g5-area-rectangle",
    "g5-area-triangle",
    "g5-area-parallelogram",
    "g5-area-trapezoid-kite",
    "g5-combined-shapes",
  ],
  ["g5-angle-parts", "g5-angle-types", "g5-angle-measure", "g5-angle-draw"],
  [
    "g5-solid-features",
    "g5-cube-net",
    "g5-cuboid-net",
    "g5-volume-concept",
    "g5-cube-cuboid-volume",
  ],
  ["g5-organize-data", "g5-bar-line-charts", "g5-interpret-data"],
] as const;

export type Grade5LessonId = (typeof GRADE_5_LESSON_ID_GROUPS)[number][number];

type LessonKind =
  | "number"
  | "place"
  | "compare-round"
  | "add-subtract"
  | "multiply"
  | "divide"
  | "mixed"
  | "factor-review"
  | "factorization"
  | "lcm"
  | "gcd"
  | "fraction-equivalent"
  | "fraction-compare"
  | "fraction-add"
  | "fraction-subtract"
  | "mixed-fraction"
  | "fraction-multiply"
  | "fraction-divide"
  | "decimal-place"
  | "fraction-decimal"
  | "decimal-compare"
  | "percent"
  | "percent-convert"
  | "perimeter-rectangle"
  | "perimeter-polygon"
  | "area-rectangle"
  | "area-triangle"
  | "area-parallelogram"
  | "area-trapezoid-kite"
  | "combined-shapes"
  | "angle-parts"
  | "angle-types"
  | "angle-measure"
  | "angle-draw"
  | "solid-features"
  | "cube-net"
  | "cuboid-net"
  | "volume-concept"
  | "volume"
  | "data-organize"
  | "charts"
  | "interpret-data";

type LearningGuide = {
  focus: string;
  learningSteps: [string, string, string];
  coaching: string;
  reflection: string;
};

export type Grade5Example = {
  difficulty: "Mudah" | "Sedang" | "Sulit";
  question: string;
  explanationIntro: string;
  steps: string[];
  selfCheck: string;
  answer: string;
  choices: string[];
};

export type Grade5Lesson = {
  title: string;
  summary: string;
  tip: string;
  focus: string;
  learningSteps: [string, string, string];
  examples: Grade5Example[];
};

type LessonDefinition = {
  title: string;
  summary: string;
  tip: string;
  kind: LessonKind;
};

const LEARNING_GUIDES: Record<LessonKind, LearningGuide> = {
  number: {
    focus:
      "Bilangan besar lebih mudah dipahami jika dibaca berkelompok. Setiap kelompok tiga angka memiliki susunan nilai tempat yang tetap, dari satuan sampai ratus ribuan.",
    learningSteps: [
      "Kelompokkan angka dari kanan menjadi satuan, ribuan, lalu ratus ribuan.",
      "Baca nilai tempat dari kiri dan perhatikan kelompok yang memuat angka nol.",
      "Cocokkan bacaan dengan lambang bilangan agar tidak ada angka yang tertukar.",
    ],
    coaching:
      "Baca angka per kelompok, bukan digit satu per satu. Angka nol menjaga posisi, tetapi tidak selalu perlu disebut dalam nama bilangan.",
    reflection:
      "Baca kembali bilangan per kelompok dan cocokkan jumlah digit dengan lambangnya.",
  },
  place: {
    focus:
      "Nilai tempat menunjukkan posisi digit, sedangkan nilai angka menunjukkan besar nilainya. Pada bilangan enam digit, posisi paling kiri bernilai ratus ribuan.",
    learningSteps: [
      "Tandai digit yang ditanyakan.",
      "Sebutkan tempat digit itu, mulai dari satuan hingga ratus ribuan.",
      "Kalikan digit dengan nilai tempatnya untuk mendapatkan nilai angka.",
    ],
    coaching:
      "Jangan berhenti pada jawaban 'angkanya adalah ...'. Soal nilai angka meminta nilai digit setelah dikalikan dengan tempatnya.",
    reflection:
      "Pastikan banyak nol pada nilai angka sesuai dengan posisi digit yang ditandai.",
  },
  "compare-round": {
    focus:
      "Membandingkan dan membulatkan sama-sama membutuhkan perhatian pada nilai tempat. Saat membandingkan, cari digit pertama yang berbeda; saat membulatkan, amati digit di sebelah tempat tujuan.",
    learningSteps: [
      "Tentukan apakah soal meminta perbandingan, urutan, atau pembulatan.",
      "Bandingkan dari kiri ke kanan atau pilih tempat pembulatan yang diminta.",
      "Tuliskan tanda urutan atau hasil pembulatan, lalu periksa kewajarannya.",
    ],
    coaching:
      "Pisahkan dua pekerjaan ini: tanda perbandingan menunjukkan mana yang lebih besar, sedangkan pembulatan mencari nilai terdekat.",
    reflection: "Pastikan tanda dan nilai tempat sesuai dengan instruksi soal.",
  },
  "add-subtract": {
    focus:
      "Penjumlahan menggabungkan jumlah, sedangkan pengurangan mencari sisa atau selisih. Menyusun angka sesuai nilai tempat membuat setiap kolom bercerita tentang satuan yang sama.",
    learningSteps: [
      "Pilih tambah atau kurang dari cerita dan susun bilangan sejajar.",
      "Kerjakan satuan ke kiri; simpan atau tukar kelompok jika dibutuhkan.",
      "Periksa hasil dengan perkiraan dan operasi kebalikannya.",
    ],
    coaching:
      "Sepuluh satuan dapat ditukar menjadi satu puluhan; satu puluhan dapat ditukar menjadi sepuluh satuan. Nilai seluruh bilangan tidak berubah.",
    reflection:
      "Cek dengan operasi kebalikan: hasil tambah dapat dikurangi salah satu bilangan, dan hasil kurang dapat ditambah bilangan pengurangnya.",
  },
  multiply: {
    focus:
      "Perkalian bilangan besar dapat dipecah menjadi beberapa perkalian yang lebih sederhana. Nilai tempat pengali menentukan apakah hasil bagian bernilai satuan, puluhan, atau ratusan.",
    learningSteps: [
      "Tentukan bilangan yang dikalikan dan nilai setiap digit pengali.",
      "Kalikan per bagian nilai tempat, lalu catat simpanan dengan rapi.",
      "Jumlahkan hasil bagian dan taksir untuk memeriksa jawabannya.",
    ],
    coaching:
      "Saat mengalikan dengan digit puluhan, hasilnya bernilai puluhan. Pecah pengali agar posisi hasil tidak bergeser.",
    reflection:
      "Bandingkan hasil dengan perkiraan; hasil perkalian harus masuk akal terhadap ukuran kedua bilangan.",
  },
  divide: {
    focus:
      "Pembagian membagi suatu jumlah menjadi kelompok sama banyak. Pada cara bersusun, kita bekerja dari kiri ke kanan sambil mengulang pola bagi, kali, kurangi, dan turunkan.",
    learningSteps: [
      "Mulai dari bagian kiri yang cukup besar untuk dibagi.",
      "Tulis satu digit hasil bagi, kalikan kembali, lalu kurangi.",
      "Turunkan digit berikutnya, lanjutkan, dan periksa sisa akhirnya.",
    ],
    coaching:
      "Setiap digit hasil bagi harus dikalikan kembali dengan pembagi sebelum dikurangkan dari bilangan sementara.",
    reflection:
      "Gunakan hubungan pembagian: pembagi dikali hasil bagi, ditambah sisa, harus sama dengan bilangan yang dibagi.",
  },
  mixed: {
    focus:
      "Operasi campuran memiliki urutan agar hitungannya tidak berubah-ubah. Tanda kurung dikerjakan lebih dahulu, lalu perkalian atau pembagian, kemudian penjumlahan atau pengurangan.",
    learningSteps: [
      "Tandai bagian dalam tanda kurung.",
      "Kerjakan perkalian dan pembagian dari kiri ke kanan.",
      "Selesaikan tambah atau kurang dan cek kembali setiap tahap.",
    ],
    coaching:
      "Tuliskan hasil sementara setiap kali menyelesaikan satu operasi. Dengan begitu, kita tidak kehilangan bagian dari ekspresi.",
    reflection:
      "Periksa bahwa tanda kurung dan perkalian/pembagian telah dikerjakan sebelum tambah/kurang.",
  },
  "factor-review": {
    focus:
      "Faktor membagi habis, kelipatan terbentuk dari lompatan berulang, dan bilangan prima hanya memiliki dua faktor. Tiga gagasan ini saling terhubung melalui perkalian.",
    learningSteps: [
      "Kenali apakah soal meminta faktor, kelipatan, atau jenis bilangan.",
      "Gunakan pasangan perkalian atau daftar loncatan untuk menguji bilangan.",
      "Catat semua jawaban tanpa mengulang dan simpulkan dengan alasan.",
    ],
    coaching:
      "Faktor tidak lebih besar daripada bilangan asal, sedangkan kelipatan dapat terus bertambah.",
    reflection:
      "Uji lagi dengan perkalian atau pembagian untuk memastikan bilangan yang dipilih benar.",
  },
  factorization: {
    focus:
      "Faktorisasi prima memecah bilangan menjadi perkalian bilangan-bilangan prima. Pohon faktor membantu kita terus membagi sampai setiap cabangnya sudah prima.",
    learningSteps: [
      "Pilih bilangan prima terkecil yang membagi bilangan tersebut.",
      "Teruskan pemfaktoran pada hasil bagi sampai semua faktor prima.",
      "Tulis perkalian faktor prima dan periksa dengan mengalikannya kembali.",
    ],
    coaching:
      "Faktor akhir harus semuanya prima; jika masih komposit, pemfaktoran belum selesai.",
    reflection:
      "Kalikan semua faktor prima—termasuk yang berulang—untuk memperoleh bilangan asal.",
  },
  lcm: {
    focus:
      "KPK adalah kelipatan bersama paling kecil. Faktorisasi prima membantu kita memilih setiap faktor prima dengan pangkat yang paling besar dari dua bilangan.",
    learningSteps: [
      "Uraikan kedua bilangan menjadi faktor-faktor prima.",
      "Ambil semua jenis faktor prima yang muncul dengan pangkat terbesar.",
      "Kalikan faktor terpilih dan uji apakah hasilnya habis dibagi keduanya.",
    ],
    coaching:
      "Untuk KPK, jangan membuang faktor yang hanya muncul pada salah satu bilangan.",
    reflection:
      "Pastikan jawaban merupakan kelipatan kedua bilangan dan tidak ada kelipatan bersama yang lebih kecil.",
  },
  gcd: {
    focus:
      "FPB adalah faktor bersama yang nilainya paling besar. Dengan faktorisasi prima, ambil hanya faktor yang sama pada kedua bilangan dengan pangkat terkecil.",
    learningSteps: [
      "Faktorkan kedua bilangan menjadi perkalian faktor prima.",
      "Pilih faktor prima yang muncul pada keduanya.",
      "Gunakan pangkat yang lebih kecil lalu kalikan untuk memperoleh FPB.",
    ],
    coaching:
      "Berbeda dari KPK, FPB hanya menggunakan faktor yang benar-benar sama pada kedua bilangan.",
    reflection:
      "Coba bagi kedua bilangan dengan hasil FPB; keduanya harus habis dibagi.",
  },
  "fraction-equivalent": {
    focus:
      "Pecahan senilai menggambarkan bagian yang sama walau pembilang dan penyebutnya berbeda. Menyederhanakan pecahan berarti mencari bentuk paling ringkas dari bagian tersebut.",
    learningSteps: [
      "Temukan faktor yang sama pada pembilang dan penyebut.",
      "Bagi atau kalikan keduanya dengan bilangan yang sama.",
      "Cocokkan nilai pecahan sebelum dan sesudah diubah.",
    ],
    coaching:
      "Pecahan tidak berubah nilainya jika pembilang dan penyebut mendapat operasi yang sama.",
    reflection:
      "Kalikan silang atau buat gambar bagian untuk memastikan kedua pecahan senilai.",
  },
  "fraction-compare": {
    focus:
      "Pecahan yang penyebutnya berbeda memiliki ukuran potongan yang berbeda. Kita dapat menyamakan ukuran potongan dengan mencari penyebut bersama sebelum membandingkan.",
    learningSteps: [
      "Periksa pembilang dan penyebut setiap pecahan.",
      "Cari penyebut bersama dan ubah pecahan menjadi pecahan senilai.",
      "Bandingkan pembilang setelah penyebut sama, lalu urutkan.",
    ],
    coaching: "Jangan membandingkan pembilang saja ketika penyebutnya berbeda.",
    reflection:
      "Cek bahwa semua pecahan sudah memiliki penyebut sama sebelum menentukan urutan.",
  },
  "fraction-add": {
    focus:
      "Menjumlahkan pecahan berpenyebut berbeda berarti menyamakan ukuran potongan terlebih dahulu. Setelah penyebut sama, pembilang menyatakan banyak bagian yang digabung.",
    learningSteps: [
      "Cari kelipatan persekutuan dari kedua penyebut.",
      "Ubah setiap pecahan menjadi pecahan senilai dengan penyebut itu.",
      "Jumlahkan pembilang, pertahankan penyebut, lalu sederhanakan.",
    ],
    coaching:
      "Penyebut tidak langsung dijumlahkan. Samakan ukuran bagian terlebih dahulu.",
    reflection:
      "Periksa kembali pecahan senilai yang digunakan sebelum menjumlahkan pembilang.",
  },
  "fraction-subtract": {
    focus:
      "Pengurangan pecahan berpenyebut berbeda juga memerlukan ukuran potongan yang sama. Setelah penyebut disamakan, kita dapat mengambil bagian yang diminta dengan jelas.",
    learningSteps: [
      "Cari penyebut bersama agar ukuran bagian sama.",
      "Ubah kedua pecahan menjadi pecahan senilai.",
      "Kurangkan pembilang dan sederhanakan hasilnya.",
    ],
    coaching:
      "Pastikan pecahan pertama cukup besar untuk dikurangi; jika belum, samakan penyebut dan periksa lagi.",
    reflection:
      "Hasil harus lebih kecil daripada pecahan awal untuk pengurangan bagian positif.",
  },
  "mixed-fraction": {
    focus:
      "Pecahan campuran menyatakan beberapa bagian utuh ditambah sebagian lagi. Mengubahnya ke pecahan biasa membuat operasi pecahan lebih mudah dikerjakan.",
    learningSteps: [
      "Tandai bilangan bulat, pembilang, dan penyebut.",
      "Kalikan bilangan bulat dengan penyebut lalu tambahkan pembilang.",
      "Gunakan hasil sebagai pembilang baru dan pertahankan penyebut.",
    ],
    coaching:
      "Bilangan bulat tidak dijumlahkan langsung dengan pembilang; ubah nilainya ke pecahan dengan penyebut yang sama.",
    reflection:
      "Bagi kembali pembilang hasil dengan penyebut untuk melihat bilangan campuran semula.",
  },
  "fraction-multiply": {
    focus:
      "Perkalian pecahan menggabungkan bagian dari bagian. Kalikan pembilang dengan pembilang dan penyebut dengan penyebut, lalu sederhanakan hasilnya.",
    learningSteps: [
      "Tulis kedua pecahan dengan pembilang dan penyebut yang jelas.",
      "Kalikan pembilang dan penyebut secara terpisah.",
      "Sederhanakan hasil serta periksa bahwa nilainya masuk akal.",
    ],
    coaching:
      "Pada perkalian pecahan, penyebut tidak perlu disamakan seperti pada penjumlahan.",
    reflection:
      "Hasil perkalian dua pecahan kurang dari satu biasanya tidak lebih besar daripada kedua faktor pecahannya.",
  },
  "fraction-divide": {
    focus:
      "Membagi pecahan dapat dipahami sebagai mencari banyaknya ukuran pembagi di dalam pecahan pertama. Caranya, pertahankan pecahan pertama lalu kalikan dengan kebalikan pecahan kedua.",
    learningSteps: [
      "Salin pecahan pertama dan ubah tanda bagi menjadi kali.",
      "Balik pembilang dan penyebut pada pecahan kedua.",
      "Kalikan, sederhanakan, lalu tafsirkan hasilnya.",
    ],
    coaching: "Hanya pecahan kedua yang dibalik. Jangan membalik keduanya.",
    reflection:
      "Kalikan hasil dengan pecahan pembagi untuk menguji kembali hasil pembagian.",
  },
  "decimal-place": {
    focus:
      "Angka di kanan koma desimal menyatakan bagian dari satu satuan: persepuluhan, perseratusan, lalu perseribuan. Nilai tempat tetap penting, meskipun bentuk bilangannya berbeda.",
    learningSteps: [
      "Temukan koma desimal dan digit yang ditanyakan.",
      "Hitung posisinya: persepuluhan, perseratusan, atau perseribuan.",
      "Tulis nilai digit itu sebagai pecahan desimal atau bentuk pecahan.",
    ],
    coaching:
      "Digit yang sama dapat berarti nilai berbeda jika posisinya berpindah dari kiri ke kanan koma.",
    reflection:
      "Cocokkan banyak angka di belakang koma dengan penyebut persepuluhan atau perseratusan.",
  },
  "fraction-decimal": {
    focus:
      "Pecahan dan desimal dapat menunjukkan nilai yang sama. Pembagian pembilang oleh penyebut mengubah pecahan menjadi desimal, sedangkan nilai tempat membantu membaca hasilnya.",
    learningSteps: [
      "Tulis pembilang sebagai bilangan yang dibagi penyebut.",
      "Lakukan pembagian atau ubah ke penyebut $10$ atau $100$.",
      "Letakkan koma desimal sesuai nilai tempat hasilnya.",
    ],
    coaching:
      "Pastikan desimal berakhir tepat untuk pecahan yang dipilih; jangan memindahkan koma secara sembarang.",
    reflection:
      "Ubah desimal kembali menjadi pecahan untuk mengecek kesetaraan nilainya.",
  },
  "decimal-compare": {
    focus:
      "Desimal dapat dibandingkan dengan menyamakan banyak angka di belakang koma. Tambahkan nol di ujung kanan jika diperlukan; nilainya tetap sama.",
    learningSteps: [
      "Samakan jumlah angka di belakang koma dengan menambah nol di kanan.",
      "Bandingkan bagian bilangan bulat terlebih dahulu.",
      "Jika sama, bandingkan digit persepuluhan lalu perseratusan.",
    ],
    coaching:
      "Menambah nol di sebelah kanan desimal tidak mengubah nilai, misalnya $0{,}5=0{,}50$.",
    reflection:
      "Baca kembali desimal dengan koma sejajar sebelum mengurutkannya.",
  },
  percent: {
    focus:
      "Persen berarti banyak bagian dari setiap seratus bagian. Bentuk $25\\%$ sama dengan $\\frac{25}{100}$, sehingga dapat digunakan untuk membandingkan atau mencari bagian dari suatu jumlah.",
    learningSteps: [
      "Baca angka persen sebagai pembilang dari seratus.",
      "Ubah persen menjadi pecahan berpenyebut $100$.",
      "Kalikan dengan jumlah keseluruhan untuk mencari besar bagiannya.",
    ],
    coaching:
      "Persen selalu berkaitan dengan keseluruhan yang menjadi acuan. Pastikan jumlah acuannya jelas.",
    reflection:
      "Untuk persen kurang dari $100\\%$, bagian yang dicari tidak boleh melebihi keseluruhan.",
  },
  "percent-convert": {
    focus:
      "Pecahan, desimal, dan persen adalah tiga cara menulis nilai yang sama. Persen dapat diubah menjadi pecahan per seratus, sedangkan desimal dikalikan $100$ untuk menjadi persen.",
    learningSteps: [
      "Tentukan bentuk bilangan awal dan bentuk tujuan.",
      "Gunakan pecahan per seratus sebagai jembatan antar bentuk.",
      "Periksa hasil dengan mengubahnya kembali ke bentuk semula.",
    ],
    coaching:
      "Saat desimal diubah menjadi persen, nilainya dikali $100$; saat persen menjadi desimal, nilainya dibagi $100$.",
    reflection:
      "Pilih nilai sederhana seperti setengah atau seperempat untuk mengecek apakah hasil konversi masuk akal.",
  },
  "perimeter-rectangle": {
    focus:
      "Keliling adalah panjang lintasan di sepanjang tepi bangun. Persegi panjang memiliki dua pasang sisi yang sama panjang, sehingga sisi-sisi itu dapat dijumlahkan dengan lebih praktis.",
    learningSteps: [
      "Identifikasi panjang dan lebar, lalu samakan satuannya.",
      "Jumlahkan dua panjang dan dua lebar.",
      "Tulis hasil dengan satuan panjang dan cek sisi yang dihitung.",
    ],
    coaching:
      "Jangan hanya menjumlahkan panjang dan lebar sekali; keliling mengitari seluruh tepi.",
    reflection:
      "Bandingkan jawaban dengan panjang salah satu sisi; keliling harus lebih besar.",
  },
  "perimeter-polygon": {
    focus:
      "Keliling segitiga dan segi banyak diperoleh dengan menjumlahkan seluruh sisi luarnya. Bentuk sisi boleh berbeda, tetapi semuanya harus dihitung satu kali.",
    learningSteps: [
      "Telusuri batas bangun mulai dari satu titik.",
      "Catat panjang setiap sisi dan samakan satuannya.",
      "Jumlahkan semua sisi untuk memperoleh keliling.",
    ],
    coaching:
      "Jangan menganggap semua sisi sama panjang kecuali soal menyatakan atau menunjukkan hal itu.",
    reflection:
      "Telusuri kembali sisi bangun dengan jari untuk memastikan tidak ada sisi yang tertinggal.",
  },
  "area-rectangle": {
    focus:
      "Luas persegi panjang menyatakan banyak petak satuan yang menutupi permukaannya. Banyak baris dikali banyak kolom menghasilkan jumlah petak tanpa perlu menghitung satu per satu.",
    learningSteps: [
      "Tentukan panjang dan lebar dalam satuan yang sama.",
      "Kalikan panjang dengan lebar.",
      "Gunakan satuan persegi, misalnya $\\text{cm}^2$.",
    ],
    coaching:
      "Luas mengukur permukaan di dalam bangun, bukan panjang garis tepinya.",
    reflection:
      "Perkirakan jumlah baris dan kolom pada gambar untuk menguji hasil perkalian.",
  },
  "area-triangle": {
    focus:
      "Segitiga menutupi setengah luas persegi panjang pembanding yang memiliki alas dan tinggi sama. Karena itu rumusnya memuat faktor $\\frac{1}{2}$.",
    learningSteps: [
      "Tentukan alas dan tinggi yang tegak lurus.",
      "Kalikan alas dan tinggi.",
      "Ambil setengah hasil dan tulis satuan persegi.",
    ],
    coaching:
      "Tinggi tidak selalu sisi miring. Tinggi harus tegak lurus terhadap alas yang dipilih.",
    reflection:
      "Luas segitiga harus setengah luas persegi panjang pembandingnya.",
  },
  "area-parallelogram": {
    focus:
      "Jajar genjang dapat dipotong lalu digeser sehingga membentuk persegi panjang. Luasnya tetap, yaitu alas dikali tinggi tegak lurus.",
    learningSteps: [
      "Pilih alas dan tinggi yang saling tegak lurus.",
      "Kalikan kedua ukuran tersebut.",
      "Tulis hasil dalam satuan persegi dan jangan gunakan sisi miring sebagai tinggi.",
    ],
    coaching: "Sisi miring bukan tinggi, kecuali memang tegak lurus pada alas.",
    reflection:
      "Bayangkan potongan segitiga dipindahkan ke sisi lain; luas total tidak berubah.",
  },
  "area-trapezoid-kite": {
    focus:
      "Trapesium memiliki sepasang sisi sejajar; luasnya memakai rata-rata panjang kedua sisi sejajar dikali tinggi. Layang-layang menggunakan setengah hasil kali kedua diagonal.",
    learningSteps: [
      "Tentukan apakah bangunnya trapesium atau layang-layang.",
      "Pilih ukuran yang tepat: sisi sejajar dan tinggi, atau dua diagonal.",
      "Masukkan ukuran ke rumus dan tulis satuan persegi.",
    ],
    coaching:
      "Pada trapesium, tinggi adalah jarak tegak lurus antarsisi sejajar; pada layang-layang, ukur kedua diagonal.",
    reflection:
      "Periksa rumus yang digunakan cocok dengan nama bangun dan ukuran yang diketahui.",
  },
  "combined-shapes": {
    focus:
      "Bangun gabungan dapat dipisah menjadi bentuk sederhana atau dibayangkan sebagai bentuk besar yang sebagian sisinya dipotong. Menghitung per bagian membuat luas dan keliling lebih mudah dilacak.",
    learningSteps: [
      "Gambar garis bantu untuk memisahkan bentuk sederhana.",
      "Hitung luas bagian atau tandai sisi luar yang membentuk keliling.",
      "Gabungkan luas bagian atau jumlahkan seluruh sisi luar tanpa menghitung garis dalam.",
    ],
    coaching:
      "Garis pemisah di bagian dalam bukan bagian dari keliling luar bangun gabungan.",
    reflection:
      "Pastikan semua bagian dalam luas dihitung dan hanya sisi terluar yang masuk dalam keliling.",
  },
  "angle-parts": {
    focus:
      "Sudut terbentuk ketika dua sinar bertemu pada satu titik pangkal. Titik itu disebut titik sudut, sedangkan kedua sinar menjadi kaki sudut.",
    learningSteps: [
      "Temukan titik tempat dua sinar bertemu.",
      "Kenali kedua kaki yang membuka dari titik tersebut.",
      "Gunakan titik sudut sebagai huruf tengah saat menamai sudut.",
    ],
    coaching:
      "Pada nama sudut tiga huruf, huruf tengah menunjukkan titik sudut.",
    reflection:
      "Telusuri kedua kaki sudut dan pastikan keduanya bertemu di titik yang sama.",
  },
  "angle-types": {
    focus:
      "Besar sudut dibandingkan dengan sudut siku-siku sebesar $90^\\circ$. Sudut lebih kecil disebut lancip, sedangkan sudut lebih besar dari $90^\\circ$ dan kurang dari $180^\\circ$ disebut tumpul.",
    learningSteps: [
      "Perkirakan bukaan sudut terhadap sudut siku-siku.",
      "Baca ukurannya jika tersedia.",
      "Kelompokkan sebagai lancip, siku-siku, atau tumpul.",
    ],
    coaching:
      "Panjang kaki sudut tidak menentukan jenisnya; yang menentukan adalah besar bukaannya.",
    reflection:
      "Bandingkan kembali dengan patokan $90^\\circ$ sebelum memberi nama.",
  },
  "angle-measure": {
    focus:
      "Busur derajat mengukur besar bukaan sudut dalam derajat. Garis dasar busur harus tepat sejajar dengan salah satu kaki, sementara titik pusatnya berada di titik sudut.",
    learningSteps: [
      "Letakkan pusat busur tepat di titik sudut.",
      "Sejajarkan garis dasar dengan salah satu kaki sudut.",
      "Baca skala yang dimulai dari $0^\\circ$ pada kaki tersebut.",
    ],
    coaching:
      "Busur derajat memiliki dua skala. Pilih skala yang angka nolnya berada pada kaki awal.",
    reflection:
      "Taksir jenis sudutnya terlebih dahulu agar pembacaan skala tidak terbalik.",
  },
  "angle-draw": {
    focus:
      "Menggambar sudut berarti membuat dua kaki yang bertemu pada satu titik dengan bukaan tertentu. Busur derajat membantu menandai besar sudut secara tepat.",
    learningSteps: [
      "Gambar satu sinar sebagai kaki awal dan beri titik pangkal.",
      "Letakkan pusat busur pada titik pangkal dan sejajarkan garis dasar.",
      "Tandai ukuran sudut lalu tarik kaki kedua melalui tanda tersebut.",
    ],
    coaching: "Jangan memindahkan titik pangkal setelah kaki pertama dibuat.",
    reflection:
      "Ukur kembali sudut yang digambar dan pastikan tanda berada pada skala yang benar.",
  },
  "solid-features": {
    focus:
      "Bangun ruang mempunyai sisi, rusuk, dan titik sudut. Mengamati bagian-bagian itu membantu membedakan kubus, balok, prisma, dan limas.",
    learningSteps: [
      "Lihat bentuk sisi yang membatasi bangun.",
      "Hitung rusuk tempat dua sisi bertemu dan titik sudut tempat rusuk bertemu.",
      "Cocokkan cirinya dengan nama bangun ruang.",
    ],
    coaching:
      "Sisi adalah bidang, rusuk adalah garis pertemuan dua sisi, dan titik sudut adalah tempat beberapa rusuk bertemu.",
    reflection:
      "Bandingkan jumlah sisi, rusuk, dan titik sudut; jangan tertukar antara bidang dan garis.",
  },
  "cube-net": {
    focus:
      "Jaring-jaring kubus adalah enam persegi yang tersusun datar dan dapat dilipat menjadi enam sisi kubus. Letak persegi penting agar tidak saling menumpuk saat dilipat.",
    learningSteps: [
      "Pastikan ada enam persegi sama besar yang saling terhubung.",
      "Bayangkan satu persegi menjadi alas dan lipat persegi di sekelilingnya.",
      "Periksa bahwa setiap sisi kubus tertutup tepat satu kali.",
    ],
    coaching:
      "Enam persegi yang terhubung belum tentu menjadi jaring-jaring kubus jika saat dilipat ada sisi yang bertumpuk.",
    reflection:
      "Bayangkan lipatan dari alas: semua sisi harus bertemu tanpa celah dan tanpa bertindihan.",
  },
  "cuboid-net": {
    focus:
      "Jaring-jaring balok terdiri dari enam persegi panjang yang menjadi tiga pasang sisi berhadapan. Ukuran tiap pasangan sama agar balok dapat tertutup rapi.",
    learningSteps: [
      "Kenali tiga ukuran balok: panjang, lebar, dan tinggi.",
      "Pasangkan sisi-sisi yang berukuran sama.",
      "Bayangkan lipatan dan periksa apakah sisi bertemu tanpa bertumpuk.",
    ],
    coaching:
      "Balok tidak selalu memiliki enam persegi; sisi-sisinya berbentuk persegi panjang dan berpasangan sama ukuran.",
    reflection:
      "Pastikan tiga pasangan sisi berhadapan memiliki ukuran yang cocok.",
  },
  "volume-concept": {
    focus:
      "Volume mengukur banyak ruang yang ditempati bangun. Kubus satuan dapat disusun menjadi baris, kolom, dan lapisan untuk menunjukkan volume secara nyata.",
    learningSteps: [
      "Hitung kubus pada satu lapisan dengan melihat baris dan kolom.",
      "Tentukan banyak lapisan yang ditumpuk.",
      "Kalikan banyak kubus per lapisan dengan jumlah lapisan.",
    ],
    coaching:
      "Perhatikan kubus yang berada di belakang atau di bawah; bagian itu tetap termasuk volume.",
    reflection:
      "Jumlah kubus seluruhnya harus sama dengan jumlah kubus per lapisan dikali banyak lapisan.",
  },
  volume: {
    focus:
      "Volume kubus dihitung dari sisi dikali sisi dikali sisi. Volume balok dihitung dari panjang, lebar, dan tinggi; keduanya menghitung banyak kubus satuan yang mengisi ruang.",
    learningSteps: [
      "Tentukan bentuk kubus atau balok dan catat ukurannya.",
      "Kalikan tiga ukuran yang saling tegak lurus.",
      "Tulis hasil dalam satuan kubik, misalnya $\\text{cm}^3$.",
    ],
    coaching:
      "Jangan menggunakan rumus luas untuk mencari volume; volume membutuhkan tiga ukuran.",
    reflection:
      "Bayangkan banyak lapisan kubus dan periksa apakah ukuran hasilnya memakai satuan kubik.",
  },
  "data-organize": {
    focus:
      "Data mentah lebih mudah dibaca setelah dikelompokkan dan dihitung frekuensinya. Tabel frekuensi menunjukkan berapa kali setiap kategori muncul.",
    learningSteps: [
      "Tentukan kategori yang akan dicatat.",
      "Kelompokkan setiap jawaban dan hitung banyak kemunculannya.",
      "Jumlahkan frekuensi untuk mengecek banyak seluruh data.",
    ],
    coaching:
      "Setiap data harus masuk tepat satu kategori agar tidak terlewat atau dihitung dua kali.",
    reflection:
      "Jumlah frekuensi pada tabel harus sama dengan banyak data awal.",
  },
  charts: {
    focus:
      "Diagram batang membandingkan banyaknya data antar kategori, sedangkan diagram garis menunjukkan perubahan dari satu waktu ke waktu berikutnya. Judul, label, dan skala membantu kita membaca pesannya.",
    learningSteps: [
      "Baca judul, kategori, waktu, dan skala diagram.",
      "Catat nilai pada setiap batang atau titik garis.",
      "Bandingkan perubahan, nilai tertinggi, atau selisih sesuai pertanyaan.",
    ],
    coaching:
      "Untuk diagram garis, perhatikan urutan waktu; garis menghubungkan nilai yang berurutan.",
    reflection:
      "Cocokkan jawaban dengan label dan skala yang tepat, bukan hanya tinggi gambar.",
  },
  "interpret-data": {
    focus:
      "Menafsirkan data berarti mengubah angka pada tabel atau diagram menjadi jawaban yang bermakna. Kita dapat mencari jumlah, selisih, nilai tertinggi, atau perubahan.",
    learningSteps: [
      "Tandai kata kunci pada pertanyaan.",
      "Temukan kategori dan nilai yang diperlukan pada data.",
      "Lakukan hitungan yang sesuai lalu tuliskan kesimpulan dengan satuan.",
    ],
    coaching:
      "Kata 'selisih' meminta pengurangan, sedangkan 'seluruhnya' meminta penjumlahan.",
    reflection:
      "Baca pertanyaan sekali lagi dan pastikan kesimpulan menjawab apa yang diminta.",
  },
};

const definitions: Record<Grade5LessonId, LessonDefinition> = {
  "g5-read-write-100000": {
    title: "Membaca dan menulis bilangan sampai 100.000",
    summary:
      "Bilangan sampai $100.000$ dapat dibaca dengan mengelompokkan angka ke bagian ribuan dan satuan. Posisi nol perlu dijaga agar nama bilangan tetap cocok dengan lambangnya.",
    tip: "Baca kelompok ribuan lebih dahulu, lalu lanjutkan ke kelompok satuan.",
    kind: "number",
  },
  "g5-number-million": {
    title: "Bilangan sampai 1.000.000",
    summary:
      "Bilangan satu juta memiliki kelompok ratus ribuan, puluh ribuan, ribuan, ratusan, puluhan, dan satuan. Mengelompokkan angka tiga-tiga membantu kita membaca bilangan panjang dengan tenang.",
    tip: "Kelompokkan dari kanan; satu kelompok berisi paling banyak tiga digit.",
    kind: "number",
  },
  "g5-place-value-million": {
    title: "Nilai tempat dan nilai angka",
    summary:
      "Setiap digit menempati posisi tertentu dan memiliki nilai sesuai posisinya. Pada bilangan enam digit, digit $4$ di tempat ratus ribuan bernilai $400.000$.",
    tip: "Tanyakan dua hal: digit mana yang dicari dan berada di tempat apa?",
    kind: "place",
  },
  "g5-compare-round-million": {
    title: "Membandingkan, mengurutkan, dan membulatkan bilangan",
    summary:
      "Bandingkan bilangan besar dari digit paling kiri. Untuk membulatkan, pilih tempat tujuan lalu lihat digit tepat di sebelah kanannya.",
    tip: "Tentukan dulu apakah kamu sedang mencari urutan atau perkiraan.",
    kind: "compare-round",
  },
  "g5-add-subtract": {
    title: "Penjumlahan dan pengurangan bilangan besar",
    summary:
      "Susun bilangan menurut nilai tempat agar proses menyimpan dan meminjam mudah diikuti. Penjumlahan menggabungkan jumlah, sedangkan pengurangan mencari sisa atau selisih.",
    tip: "Sejajarkan satuan dengan satuan sebelum mulai menghitung.",
    kind: "add-subtract",
  },
  "g5-multiply": {
    title: "Perkalian bilangan besar",
    summary:
      "Bilangan besar dapat dikalikan dengan memecah pengali menurut nilai tempatnya. Hitung hasil tiap bagian, lalu gabungkan dengan posisi yang tepat.",
    tip: "Pecah pengali puluhan menjadi puluhan dan satuan untuk melihat setiap langkah.",
    kind: "multiply",
  },
  "g5-divide": {
    title: "Pembagian bilangan besar",
    summary:
      "Pembagian bersusun membantu membagi bilangan besar secara bertahap dari kiri. Setiap langkah memakai urutan bagi, kali, kurangi, dan turunkan.",
    tip: "Kalikan hasil bagi dengan pembagi untuk mengecek hasil.",
    kind: "divide",
  },
  "g5-mixed-operations": {
    title: "Operasi hitung campuran",
    summary:
      "Tanda kurung, perkalian, pembagian, penjumlahan, dan pengurangan memiliki urutan kerja. Menyelesaikan operasi sesuai urutan menjaga hasil tetap benar.",
    tip: "Kerjakan tanda kurung lebih dahulu, kemudian kali/bagi, lalu tambah/kurang.",
    kind: "mixed",
  },
  "g5-factor-prime-review": {
    title: "Faktor, kelipatan, dan bilangan prima",
    summary:
      "Faktor, kelipatan, dan bilangan prima berhubungan dengan perkalian dan pembagian. Memahami ketiganya menjadi bekal untuk menemukan KPK dan FPB.",
    tip: "Faktor membagi habis; kelipatan muncul dari perkalian berulang.",
    kind: "factor-review",
  },
  "g5-prime-factorization": {
    title: "Faktorisasi prima",
    summary:
      "Faktorisasi prima menulis sebuah bilangan sebagai perkalian bilangan prima. Pohon faktor dapat membantu memecah bilangan sampai semua ujungnya prima.",
    tip: "Berhenti hanya ketika semua faktor di ujung sudah prima.",
    kind: "factorization",
  },
  "g5-lcm-prime": {
    title: "KPK dengan faktorisasi prima",
    summary:
      "KPK adalah kelipatan bersama terkecil. Dengan faktorisasi prima, kita mengambil setiap faktor prima yang muncul menggunakan pangkat terbesar.",
    tip: "KPK memuat semua faktor prima yang dibutuhkan oleh kedua bilangan.",
    kind: "lcm",
  },
  "g5-gcd-prime": {
    title: "FPB dengan faktorisasi prima",
    summary:
      "FPB adalah faktor bersama terbesar. Dari faktorisasi prima, pilih faktor yang muncul pada kedua bilangan dengan pangkat terkecil.",
    tip: "FPB hanya memakai faktor yang sama pada kedua bilangan.",
    kind: "gcd",
  },
  "g5-fraction-equivalent": {
    title: "Pecahan senilai dan penyederhanaan",
    summary:
      "Pecahan senilai memiliki nilai yang sama walaupun ditulis dengan angka berbeda. Kita dapat menyederhanakan pecahan dengan membagi pembilang dan penyebut oleh faktor yang sama.",
    tip: "Lakukan operasi yang sama pada pembilang dan penyebut.",
    kind: "fraction-equivalent",
  },
  "g5-fraction-compare": {
    title: "Membandingkan dan mengurutkan pecahan",
    summary:
      "Pecahan dengan penyebut berbeda memiliki ukuran bagian yang berbeda. Samakan penyebut agar ukuran bagiannya sebanding sebelum menentukan urutan.",
    tip: "Gunakan kelipatan persekutuan sebagai penyebut bersama.",
    kind: "fraction-compare",
  },
  "g5-fraction-add": {
    title: "Penjumlahan pecahan berpenyebut berbeda",
    summary:
      "Sebelum menjumlahkan, ubah pecahan menjadi pecahan senilai dengan penyebut yang sama. Setelah itu, gabungkan pembilangnya dan sederhanakan hasil jika memungkinkan.",
    tip: "Jangan menjumlahkan penyebut; samakan ukuran bagiannya terlebih dahulu.",
    kind: "fraction-add",
  },
  "g5-fraction-subtract": {
    title: "Pengurangan pecahan berpenyebut berbeda",
    summary:
      "Pengurangan pecahan berpenyebut berbeda dimulai dengan menyamakan penyebut. Dengan ukuran bagian yang sama, pembilang dapat dikurangkan seperti menghitung banyak potongan.",
    tip: "Periksa pecahan awal cukup besar untuk dikurangi.",
    kind: "fraction-subtract",
  },
  "g5-mixed-fraction": {
    title: "Pecahan campuran",
    summary:
      "Pecahan campuran menyatukan beberapa benda utuh dengan sebagian benda. Mengubahnya menjadi pecahan biasa membantu kita menghitung tanpa kehilangan bagian utuh.",
    tip: "Kalikan bilangan bulat dengan penyebut, lalu tambahkan pembilang.",
    kind: "mixed-fraction",
  },
  "g5-fraction-multiply": {
    title: "Perkalian pecahan",
    summary:
      "Perkalian pecahan dapat dibayangkan sebagai mengambil sebagian dari bagian yang sudah ada. Kalikan pembilang dan penyebut, kemudian sederhanakan hasilnya.",
    tip: "Tidak perlu menyamakan penyebut untuk mengalikan pecahan.",
    kind: "fraction-multiply",
  },
  "g5-fraction-divide": {
    title: "Pembagian pecahan",
    summary:
      "Membagi pecahan mencari berapa banyak ukuran pembagi yang termuat dalam pecahan pertama. Ubah pembagian menjadi perkalian dengan kebalikan pecahan kedua.",
    tip: "Balik pecahan kedua saja, lalu kalikan.",
    kind: "fraction-divide",
  },
  "g5-decimal-place": {
    title: "Mengenal pecahan desimal",
    summary:
      "Angka di belakang koma menunjukkan persepuluhan, perseratusan, dan seterusnya. Nilai digit bergantung pada posisinya, sama seperti bilangan cacah.",
    tip: "Satu angka di belakang koma menunjukkan persepuluhan; dua angka menunjukkan perseratusan.",
    kind: "decimal-place",
  },
  "g5-fraction-decimal": {
    title: "Mengubah pecahan ke desimal dan sebaliknya",
    summary:
      "Pecahan dan desimal bisa menunjukkan bagian yang sama. Bagi pembilang dengan penyebut, atau ubah penyebut menjadi $10$ maupun $100$ jika memungkinkan.",
    tip: "Cek hasil dengan mengubah desimal kembali menjadi pecahan.",
    kind: "fraction-decimal",
  },
  "g5-decimal-compare": {
    title: "Membandingkan dan mengurutkan desimal",
    summary:
      "Desimal dapat dibandingkan dengan menyamakan banyak digit di belakang koma. Nol tambahan di sebelah kanan tidak mengubah nilai desimal.",
    tip: "Sejajarkan koma sebelum membandingkan digit.",
    kind: "decimal-compare",
  },
  "g5-percent": {
    title: "Mengenal persen",
    summary:
      "Persen berarti bagian dari setiap seratus. Persen sering digunakan untuk menyatakan bagian dari kelompok, hasil survei, atau potongan harga.",
    tip: "$25\\%$ berarti $25$ dari setiap $100$ bagian.",
    kind: "percent",
  },
  "g5-fraction-decimal-percent": {
    title: "Mengubah pecahan, desimal, dan persen",
    summary:
      "Pecahan, desimal, dan persen merupakan bentuk berbeda dari nilai yang sama. Kita dapat berpindah bentuk dengan memakai pecahan berpenyebut $100$ sebagai jembatan.",
    tip: "Desimal menjadi persen dikali $100$; persen menjadi desimal dibagi $100$.",
    kind: "percent-convert",
  },
  "g5-perimeter-rectangle": {
    title: "Keliling persegi dan persegi panjang",
    summary:
      "Keliling adalah panjang seluruh sisi luar. Pada persegi, keempat sisi sama panjang; pada persegi panjang, sisi berhadapan sama panjang.",
    tip: "Keliling memakai satuan panjang seperti cm atau m.",
    kind: "perimeter-rectangle",
  },
  "g5-perimeter-polygons": {
    title: "Keliling segitiga dan segi banyak",
    summary:
      "Untuk menemukan keliling, telusuri semua sisi luar bangun dan jumlahkan panjangnya. Pastikan setiap sisi dihitung satu kali.",
    tip: "Jangan menganggap sisi-sisinya sama panjang jika tidak disebutkan.",
    kind: "perimeter-polygon",
  },
  "g5-area-rectangle": {
    title: "Luas persegi dan persegi panjang",
    summary:
      "Luas menunjukkan banyaknya petak persegi yang menutupi permukaan. Pada persegi panjang, kalikan panjang dengan lebar; pada persegi, kalikan sisi dengan sisi.",
    tip: "Gunakan satuan persegi seperti $\\text{cm}^2$.",
    kind: "area-rectangle",
  },
  "g5-area-triangle": {
    title: "Luas segitiga",
    summary:
      "Luas segitiga adalah setengah dari luas persegi panjang dengan alas dan tinggi yang sama. Tinggi harus tegak lurus terhadap alas.",
    tip: "$L=\\frac{1}{2}\\times a\\times t$.",
    kind: "area-triangle",
  },
  "g5-area-parallelogram": {
    title: "Luas jajar genjang",
    summary:
      "Jajar genjang dapat dipotong dan digeser menjadi persegi panjang tanpa mengubah luasnya. Karena itu, luas dihitung dari alas kali tinggi.",
    tip: "Gunakan tinggi yang tegak lurus pada alas, bukan sisi miring.",
    kind: "area-parallelogram",
  },
  "g5-area-trapezoid-kite": {
    title: "Luas trapesium dan layang-layang",
    summary:
      "Luas trapesium menggunakan dua sisi sejajar dan tinggi. Luas layang-layang menggunakan dua diagonal yang saling berpotongan.",
    tip: "Pastikan ukuran yang dimasukkan sesuai dengan rumus bangunnya.",
    kind: "area-trapezoid-kite",
  },
  "g5-combined-shapes": {
    title: "Luas dan keliling gabungan bangun sederhana",
    summary:
      "Bangun gabungan bisa dipecah menjadi beberapa bentuk sederhana. Untuk luas, gabungkan atau kurangi bagian; untuk keliling, hitung hanya sisi terluar.",
    tip: "Garis pembatas di bagian dalam bukan bagian dari keliling luar.",
    kind: "combined-shapes",
  },
  "g5-angle-parts": {
    title: "Mengenal sudut dan bagian-bagiannya",
    summary:
      "Sudut terbentuk dari dua sinar yang bertemu pada satu titik. Kita dapat mengenali titik sudut, kaki sudut, dan daerah bukaan sudut.",
    tip: "Pada nama sudut tiga huruf, huruf tengah adalah titik sudut.",
    kind: "angle-parts",
  },
  "g5-angle-types": {
    title: "Jenis sudut",
    summary:
      "Besar sudut dibandingkan dengan sudut siku-siku sebesar $90^\\circ$. Sudut lancip lebih kecil, sedangkan sudut tumpul lebih besar dari $90^\\circ$ dan kurang dari $180^\\circ$.",
    tip: "Panjang kaki tidak menentukan jenis sudut; besar bukaannya yang menentukan.",
    kind: "angle-types",
  },
  "g5-angle-measure": {
    title: "Mengukur sudut dengan busur derajat",
    summary:
      "Busur derajat mengukur bukaan sudut dalam satuan derajat. Titik pusat busur ditempatkan di titik sudut dan garis dasarnya disejajarkan dengan salah satu kaki.",
    tip: "Gunakan skala yang dimulai dari nol pada kaki awal sudut.",
    kind: "angle-measure",
  },
  "g5-angle-draw": {
    title: "Menggambar sudut",
    summary:
      "Untuk menggambar sudut, buat satu kaki terlebih dahulu lalu gunakan busur derajat untuk menandai besar bukaan. Kaki kedua ditarik melalui tanda tersebut.",
    tip: "Jaga titik pangkal tetap di pusat busur saat membuat tanda.",
    kind: "angle-draw",
  },
  "g5-solid-features": {
    title: "Ciri-ciri bangun ruang",
    summary:
      "Kubus, balok, prisma, dan limas memiliki sisi, rusuk, serta titik sudut dengan susunan berbeda. Menghitung bagian-bagian tersebut membantu mengenali bentuknya.",
    tip: "Sisi berupa bidang, rusuk berupa garis, dan titik sudut berupa titik pertemuan rusuk.",
    kind: "solid-features",
  },
  "g5-cube-net": {
    title: "Jaring-jaring kubus",
    summary:
      "Jaring-jaring kubus terdiri dari enam persegi yang terhubung. Jika dilipat dengan tepat, setiap persegi menjadi satu sisi kubus.",
    tip: "Bayangkan lipatan sebelum memutuskan apakah persegi akan menumpuk.",
    kind: "cube-net",
  },
  "g5-cuboid-net": {
    title: "Jaring-jaring balok",
    summary:
      "Jaring-jaring balok terdiri dari enam persegi panjang yang membentuk tiga pasang sisi berhadapan. Ukurannya harus cocok agar balok dapat tertutup.",
    tip: "Sisi berhadapan pada balok memiliki ukuran yang sama.",
    kind: "cuboid-net",
  },
  "g5-volume-concept": {
    title: "Konsep volume",
    summary:
      "Volume menunjukkan banyak ruang yang ditempati bangun. Kubus satuan dapat disusun dalam baris, kolom, dan lapisan untuk menghitung isi bangun.",
    tip: "Hitung juga kubus yang tertutup di lapisan belakang.",
    kind: "volume-concept",
  },
  "g5-cube-cuboid-volume": {
    title: "Volume kubus dan balok",
    summary:
      "Volume kubus dihitung dengan mengalikan panjang sisi sebanyak tiga kali. Volume balok diperoleh dengan mengalikan panjang, lebar, dan tinggi.",
    tip: "Tuliskan satuan kubik, misalnya $\\text{cm}^3$.",
    kind: "volume",
  },
  "g5-organize-data": {
    title: "Mengumpulkan dan mengorganisir data",
    summary:
      "Data yang terkumpul perlu dikelompokkan agar mudah dihitung. Tabel frekuensi merangkum berapa kali setiap jawaban atau kategori muncul.",
    tip: "Jumlah semua frekuensi harus sama dengan banyak data yang dikumpulkan.",
    kind: "data-organize",
  },
  "g5-bar-line-charts": {
    title: "Diagram batang dan garis",
    summary:
      "Diagram batang membantu membandingkan kategori, sedangkan diagram garis menunjukkan perubahan berurutan, misalnya dari hari ke hari.",
    tip: "Baca judul, label, dan skala sebelum menafsirkan tinggi batang atau titik garis.",
    kind: "charts",
  },
  "g5-interpret-data": {
    title: "Membaca dan menafsirkan data",
    summary:
      "Tabel dan diagram menyimpan informasi tentang jumlah, perbedaan, nilai terbesar, atau perubahan. Kata-kata pada pertanyaan memberi petunjuk tentang hitungan yang diperlukan.",
    tip: "Tandai kata kunci seperti 'seluruhnya', 'selisih', atau 'terbanyak'.",
    kind: "interpret-data",
  },
};

const formatNumber = (value: number) => value.toLocaleString("id-ID");
const fraction = (numerator: number, denominator: number) =>
  `\\frac{${numerator}}{${denominator}}`;
const gcd = (a: number, b: number): number =>
  b === 0 ? Math.abs(a) : gcd(b, a % b);
const lcm = (a: number, b: number) => (a * b) / gcd(a, b);
const difficulty = (index: number): Grade5Example["difficulty"] =>
  index < 2 ? "Mudah" : index < 4 ? "Sedang" : "Sulit";
const numericChoices = (answer: number, unit = "") => {
  const step = Math.max(1, Math.round(answer * 0.1));
  const values = new Set([answer, answer + step, Math.max(0, answer - step)]);
  for (let multiplier = 2; values.size < 3; multiplier++) {
    values.add(answer + step * multiplier);
  }
  return [...values].map((value) => `${formatNumber(value)}${unit}`);
};
const latexAnswer = (value: string) => {
  if (!/\\frac|\d/.test(value) || value.startsWith("$")) return value;
  if (/^[A-Za-z]/.test(value)) {
    return value.replace(/\d[\d.]*/g, (number) => `$${number}$`);
  }
  const grouped = value
    .replace(/\d{4,}/g, (digits) => formatNumber(Number(digits)))
    .replace(/(?<=\d)\.(?=\d{3}(?:\D|$))/g, "{.}")
    .replace(/(?<=\d)[.,](?=\d)/g, "{,}")
    .replace(/cm²/g, "\\text{cm}^2")
    .replace(/cm³/g, "\\text{cm}^3")
    .replace(/°/g, "^{\\circ}")
    .replace(/( cm| m| km| mm| kg| g| buah| kubus satuan)$/g, "\\text{$1}");
  return `$${grouped}$`;
};

const smallWords = [
  "nol",
  "satu",
  "dua",
  "tiga",
  "empat",
  "lima",
  "enam",
  "tujuh",
  "delapan",
  "sembilan",
  "sepuluh",
  "sebelas",
];

function numberWords(value: number): string {
  if (value < 12) return smallWords[value];
  if (value < 20) return `${numberWords(value - 10)} belas`;
  if (value < 100) {
    const tens = Math.floor(value / 10);
    const ones = value % 10;
    return `${numberWords(tens)} puluh${ones ? ` ${numberWords(ones)}` : ""}`;
  }
  if (value < 200) {
    return `seratus${value % 100 ? ` ${numberWords(value % 100)}` : ""}`;
  }
  if (value < 1_000) {
    const hundreds = Math.floor(value / 100);
    return `${numberWords(hundreds)} ratus${value % 100 ? ` ${numberWords(value % 100)}` : ""}`;
  }
  if (value < 2_000) {
    return `seribu${value % 1_000 ? ` ${numberWords(value % 1_000)}` : ""}`;
  }
  if (value < 1_000_000) {
    const thousands = Math.floor(value / 1_000);
    return `${numberWords(thousands)} ribu${value % 1_000 ? ` ${numberWords(value % 1_000)}` : ""}`;
  }
  return value === 1_000_000 ? "satu juta" : "lebih dari satu juta";
}

const placeNames = [
  "satuan",
  "puluhan",
  "ratusan",
  "ribuan",
  "puluh ribuan",
  "ratus ribuan",
  "jutaan",
];

function additionSteps(a: number, b: number) {
  const left = String(a).split("").reverse().map(Number);
  const right = String(b).split("").reverse().map(Number);
  const steps: string[] = [];
  let carry = 0;
  for (
    let column = 0;
    column < Math.max(left.length, right.length) || carry;
    column++
  ) {
    const total = (left[column] ?? 0) + (right[column] ?? 0) + carry;
    const nextCarry = Math.floor(total / 10);
    steps.push(
      `${placeNames[column]}: jumlahkan digit dan simpanan, $${left[column] ?? 0}+${right[column] ?? 0}${carry ? `+${carry}` : ""}=${total}$. Tulis $${total % 10}${nextCarry ? `$, simpan $${nextCarry}$ ke kolom berikutnya.` : "$."}`,
    );
    carry = nextCarry;
  }
  return steps;
}

function subtractionSteps(a: number, b: number) {
  const left = String(a).split("").reverse().map(Number);
  const right = String(b).split("").reverse().map(Number);
  const steps: string[] = [];
  let borrow = 0;
  for (let column = 0; column < left.length; column++) {
    const top = left[column] - borrow;
    const bottom = right[column] ?? 0;
    if (top < bottom) {
      const exchanged = top + 10;
      steps.push(
        `${placeNames[column]}: tukar $1$ dari kolom di kiri agar menjadi $${exchanged}-${bottom}=${exchanged - bottom}$.`,
      );
      borrow = 1;
    } else {
      steps.push(`${placeNames[column]}: $${top}-${bottom}=${top - bottom}$.`);
      borrow = 0;
    }
  }
  return steps;
}

function divisionSteps(dividend: number, divisor: number) {
  const steps: string[] = [];
  let remainder = 0;
  for (const digit of String(dividend)) {
    const partial = remainder * 10 + Number(digit);
    const quotientDigit = Math.floor(partial / divisor);
    const product = quotientDigit * divisor;
    const nextRemainder = partial - product;
    steps.push(
      `Turunkan digit $${digit}$: bilangan sementara menjadi $${remainder}\\times10+${digit}=${partial}$. Lalu $${partial}\\div${divisor}=${quotientDigit}$ dan sisanya $${partial}-${product}=${nextRemainder}$.`,
    );
    remainder = nextRemainder;
  }
  return steps;
}

function primeFactors(value: number) {
  const factors: number[] = [];
  let remaining = value;
  for (let divisor = 2; divisor * divisor <= remaining; divisor++) {
    while (remaining % divisor === 0) {
      factors.push(divisor);
      remaining /= divisor;
    }
  }
  if (remaining > 1) factors.push(remaining);
  return factors;
}

function factorNotation(factors: number[]) {
  const powers = new Map<number, number>();
  factors.forEach((value) => powers.set(value, (powers.get(value) ?? 0) + 1));
  return [...powers.entries()]
    .map(([value, power]) => (power === 1 ? `${value}` : `${value}^{${power}}`))
    .join("\\times");
}

function makeExamples(kind: LessonKind, seed: number): Grade5Example[] {
  return Array.from({ length: 5 }, (_, index) => {
    const n = seed + index;
    const level = difficulty(index);
    let question = "";
    let steps: string[] = [];
    let answer = "";
    let choices: string[] = [];

    switch (kind) {
      case "number": {
        const value =
          seed === 0 ? 23_409 + index * 7_203 : 234_506 + index * 151_123;
        const words = numberWords(value);
        question = `Tuliskan lambang bilangan dari “${words}”.`;
        answer = formatNumber(value);
        steps = [
          `Pisahkan nama bilangan menjadi kelompok ribuan dan kelompok satuan.`,
          `Kelompok “${words}” menunjukkan jumlah $${formatNumber(value)}$.`,
          `Cocokkan setiap kelompok dengan tempatnya; lambangnya adalah $${answer}$.`,
        ];
        choices = [
          answer,
          formatNumber(value + 1_000),
          formatNumber(Math.max(0, value - 100)),
        ];
        break;
      }
      case "place": {
        const value = 456_218 + n * 10_137;
        const digit = Math.floor(value / 10_000) % 10;
        const placeValue = digit * 10_000;
        question = `Berapa nilai angka $${digit}$ pada tempat puluh ribuan dalam $${formatNumber(value)}$?`;
        answer = formatNumber(placeValue);
        steps = [
          `Tandai digit yang ditanyakan, yaitu $${digit}$.`,
          `Digit itu berada pada tempat puluh ribuan, jadi nilainya $${digit}\\times10.000$.`,
          `Hasilnya $${formatNumber(placeValue)}$.`,
        ];
        choices = numericChoices(placeValue);
        break;
      }
      case "compare-round": {
        const value = 243_568 + n * 10_127;
        if (index % 2 === 0) {
          const other = value + (n % 2 === 0 ? 2_300 : -1_500);
          const relation = value < other ? "<" : ">";
          question = `Bandingkan $${formatNumber(value)}$ dan $${formatNumber(other)}$ dengan tanda yang tepat.`;
          answer = `${formatNumber(value)} ${relation} ${formatNumber(other)}`;
          steps = [
            `Mulai dari digit paling kiri: kedua bilangan memiliki nilai ratus ribuan yang sama.`,
            `Teruskan ke kanan sampai menemukan digit yang berbeda; nilai tempat itu menentukan bilangan yang lebih besar.`,
            `Jadi, $${formatNumber(value)}${relation}${formatNumber(other)}$.`,
          ];
          choices = [
            answer,
            `${formatNumber(value)} ${relation === "<" ? ">" : "<"} ${formatNumber(other)}`,
            `${formatNumber(value)} = ${formatNumber(other)}`,
          ];
        } else {
          const target = index === 1 ? 1_000 : 10_000;
          const rounded = Math.round(value / target) * target;
          const nextDigit = Math.floor(value / (target / 10)) % 10;
          question = `Bulatkan $${formatNumber(value)}$ ke ${target === 1_000 ? "ribuan" : "puluh ribuan"} terdekat.`;
          answer = formatNumber(rounded);
          steps = [
            `Tempat tujuan adalah ${target === 1_000 ? "ribuan" : "puluh ribuan"}; lihat digit di sebelah kanannya, yaitu $${nextDigit}$.`,
            `${nextDigit >= 5 ? "Karena digitnya $5$ atau lebih, naikkan" : "Karena digitnya kurang dari $5$, pertahankan"} digit pada tempat tujuan.`,
            `Ganti digit di sebelah kanan dengan nol. Hasilnya $${answer}$.`,
          ];
          choices = numericChoices(rounded);
        }
        break;
      }
      case "add-subtract": {
        const a = 324_568 + n * 12_031;
        const b = 78_945 + n * 3_107;
        const isAddition = index % 2 === 0;
        const result = isAddition ? a + b : a - b;
        question = isAddition
          ? `Hitung $${formatNumber(a)}+${formatNumber(b)}$.`
          : `Hitung $${formatNumber(a)}-${formatNumber(b)}$.`;
        answer = formatNumber(result);
        steps = isAddition
          ? [
              ...additionSteps(a, b),
              `Gabungkan digit hasil sesuai kolomnya: $${formatNumber(a)}+${formatNumber(b)}=${formatNumber(result)}$.`,
              `Jadi, jumlahnya $${answer}$.`,
            ]
          : [
              ...subtractionSteps(a, b),
              `Gabungkan digit hasil dari satuan sampai ratus ribuan.`,
              `Selisihnya adalah $${formatNumber(a)}-${formatNumber(b)}=${formatNumber(result)}$.`,
            ];
        choices = numericChoices(result);
        break;
      }
      case "multiply": {
        const a = 1_234 + n * 121;
        const multiplier = index < 3 ? 4 + (n % 5) : 12 + (n % 8);
        const result = a * multiplier;
        question = `Hitung $${formatNumber(a)}\\times${multiplier}$.`;
        answer = formatNumber(result);
        if (multiplier < 10) {
          steps = [
            `Tafsirkan perkalian sebagai $${multiplier}$ kelompok yang masing-masing berisi $${formatNumber(a)}$.`,
            `Kalikan tiap nilai tempat dari kanan ke kiri dan teruskan simpanan jika ada.`,
            `$${formatNumber(a)}\\times${multiplier}=${formatNumber(result)}$. Jadi, hasilnya $${answer}$.`,
          ];
        } else {
          const tens = Math.floor(multiplier / 10) * 10;
          const ones = multiplier % 10;
          const tensProduct = a * tens;
          const onesProduct = a * ones;
          steps = [
            `Uraikan pengali menurut nilai tempat: $${multiplier}=${tens}+${ones}$.`,
            `Kalikan dengan puluhan: $${formatNumber(a)}\\times${tens}=${formatNumber(tensProduct)}$.`,
            `Kalikan dengan satuan: $${formatNumber(a)}\\times${ones}=${formatNumber(onesProduct)}$.`,
            `Jumlahkan hasil bagian: $${formatNumber(tensProduct)}+${formatNumber(onesProduct)}=${formatNumber(result)}$.`,
          ];
        }
        choices = numericChoices(result);
        break;
      }
      case "divide": {
        const divisor = 3 + (n % 7);
        const quotient = 1_234 + n * 53;
        const dividend = divisor * quotient;
        question = `Selesaikan pembagian bersusun $${formatNumber(dividend)}\\div${divisor}$.`;
        answer = formatNumber(quotient);
        steps = [
          `Mulai dari digit kiri yang cukup besar untuk dibagi oleh $${divisor}$.`,
          ...divisionSteps(dividend, divisor),
          `Periksa: $${formatNumber(quotient)}\\times${divisor}=${formatNumber(dividend)}$.`,
        ];
        choices = numericChoices(quotient);
        break;
      }
      case "mixed": {
        const a = 18 + n * 3;
        const b = 7 + (index % 4);
        const multiplier = 3 + (n % 4);
        const subtract = 5 + index;
        const result = (a + b) * multiplier - subtract;
        question = `Hitung $(${a}+${b})\\times${multiplier}-${subtract}$.`;
        answer = `${result}`;
        steps = [
          `Kerjakan tanda kurung: $${a}+${b}=${a + b}$.`,
          `Kalikan hasilnya: $${a + b}\\times${multiplier}=${(a + b) * multiplier}$.`,
          `Kurangkan terakhir: $${(a + b) * multiplier}-${subtract}=${result}$.`,
          `Jadi, hasil operasi campuran adalah $${result}$.`,
        ];
        choices = numericChoices(result);
        break;
      }
      case "factor-review": {
        const value = [18, 24, 35, 42, 49][index];
        if (index % 3 === 0) {
          const factors = Array.from({ length: value }, (_, i) => i + 1).filter(
            (factor) => value % factor === 0,
          );
          answer = factors.join(", ");
          question = `Tuliskan semua faktor positif dari $${value}$.`;
          steps = [
            `Cari pasangan perkalian yang hasilnya $${value}$.`,
            factors
              .slice(0, Math.ceil(factors.length / 2))
              .map((factor) => `$${factor}\\times${value / factor}=${value}$`)
              .join("; ") + ".",
            `Faktor positifnya adalah $${answer}$.`,
          ];
          choices = [answer, factors.slice(0, -1).join(", "), `1, 2, ${value}`];
        } else if (index % 3 === 1) {
          const multiples = Array.from(
            { length: 5 },
            (_, i) => value * (i + 1),
          );
          answer = multiples.join(", ");
          question = `Tuliskan lima kelipatan pertama dari $${value}$.`;
          steps = [
            `Mulai dari $${value}$ dan tambahkan $${value}$ setiap lompatan.`,
            multiples
              .slice(1)
              .map((item, i) => `$${multiples[i]}+${value}=${item}$`)
              .join("; ") + ".",
            `Lima kelipatannya adalah $${answer}$.`,
          ];
          choices = [
            answer,
            multiples
              .map((item, i) => (i === 0 ? item + value : item))
              .join(", "),
            multiples.map((item) => item + value).join(", "),
          ];
        } else {
          const primeValues = [35, 49, 77, 91, 143];
          const candidate = primeValues[index];
          answer = "Bukan prima";
          question = `Apakah $${candidate}$ bilangan prima?`;
          const factors = primeFactors(candidate);
          steps = [
            `Bilangan prima hanya memiliki faktor $1$ dan dirinya sendiri.`,
            `Bilangan $${candidate}$ dapat ditulis sebagai $${factorNotation(factors)}$, jadi memiliki faktor lain.`,
            `Kesimpulannya, $${candidate}$ bukan bilangan prima.`,
          ];
          choices = ["Prima", "Bukan prima", "Tidak dapat ditentukan"];
        }
        break;
      }
      case "factorization": {
        const value = [36, 48, 60, 72, 90][index];
        const factors = primeFactors(value);
        answer = factorNotation(factors);
        question = `Tuliskan faktorisasi prima dari $${value}$.`;
        let remaining = value;
        const factorSteps = factors.map((factor) => {
          const quotient = remaining / factor;
          const line = `$${remaining}\\div${factor}=${quotient}$.`;
          remaining = quotient;
          return line;
        });
        steps = [
          `Bagi berulang kali dengan bilangan prima terkecil yang dapat membagi habis.`,
          ...factorSteps,
          `Gabungkan faktor prima: $${value}=${answer}$.`,
        ];
        choices = [
          answer,
          factorNotation([...factors, factors[0]]),
          factorNotation(factors.slice(1)),
        ];
        break;
      }
      case "lcm":
      case "gcd": {
        const pairs = [
          [18, 24],
          [24, 36],
          [30, 45],
          [28, 42],
          [40, 60],
        ];
        const [a, b] = pairs[index];
        const common = gcd(a, b);
        const result = kind === "lcm" ? lcm(a, b) : common;
        const factorsA = factorNotation(primeFactors(a));
        const factorsB = factorNotation(primeFactors(b));
        answer = `${result}`;
        question = `Tentukan ${kind === "lcm" ? "KPK" : "FPB"} dari $${a}$ dan $${b}$ dengan faktorisasi prima.`;
        if (kind === "lcm") {
          steps = [
            `Faktorkan kedua bilangan: $${a}=${factorsA}$ dan $${b}=${factorsB}$.`,
            `Ambil setiap faktor prima dengan pangkat terbesar yang muncul.`,
            `Kalikan faktor terpilih; KPK dari $${a}$ dan $${b}$ adalah $${result}$.`,
          ];
        } else {
          steps = [
            `Faktorkan kedua bilangan: $${a}=${factorsA}$ dan $${b}=${factorsB}$.`,
            `Pilih faktor prima yang sama dengan pangkat terkecil.`,
            `Kalikan faktor bersama; FPB dari $${a}$ dan $${b}$ adalah $${result}$.`,
          ];
        }
        choices = numericChoices(result);
        break;
      }
      case "fraction-equivalent": {
        const pairs = [
          [6, 8],
          [10, 15],
          [12, 20],
          [14, 21],
          [18, 30],
        ];
        const [numerator, denominator] = pairs[index];
        const common = gcd(numerator, denominator);
        const result = fraction(numerator / common, denominator / common);
        answer = result;
        question = `Sederhanakan pecahan $${fraction(numerator, denominator)}$.`;
        steps = [
          `Cari faktor persekutuan terbesar dari $${numerator}$ dan $${denominator}$, yaitu $${common}$.`,
          `Bagi pembilang dan penyebut dengan bilangan yang sama: $${numerator}\\div${common}=${numerator / common}$ dan $${denominator}\\div${common}=${denominator / common}$.`,
          `Bentuk sederhananya adalah $${result}$.`,
        ];
        choices = [
          result,
          fraction(numerator / common, denominator),
          fraction(numerator, denominator / common),
        ];
        break;
      }
      case "fraction-compare": {
        const pairs = [
          [1, 2, 2, 3],
          [3, 4, 5, 8],
          [2, 5, 3, 10],
          [4, 9, 1, 2],
          [5, 6, 7, 9],
        ];
        const [a, b, c, d] = pairs[index];
        const relation = a * d < c * b ? "<" : a * d > c * b ? ">" : "=";
        answer = `${fraction(a, b)} ${relation} ${fraction(c, d)}`;
        question = `Bandingkan pecahan $${fraction(a, b)}$ dan $${fraction(c, d)}$.`;
        const commonDenominator = lcm(b, d);
        steps = [
          `Cari penyebut bersama, yaitu $${commonDenominator}$.`,
          `Ubah pecahan menjadi $${fraction((a * commonDenominator) / b, commonDenominator)}$ dan $${fraction((c * commonDenominator) / d, commonDenominator)}$.`,
          `Bandingkan pembilangnya; hasilnya $${answer}$.`,
        ];
        choices = [
          answer,
          `${fraction(a, b)} ${relation === "<" ? ">" : "<"} ${fraction(c, d)}`,
          `${fraction(a, b)} = ${fraction(c, d)}`,
        ];
        break;
      }
      case "fraction-add":
      case "fraction-subtract": {
        const addPairs = [
          [1, 2, 1, 3],
          [2, 3, 1, 4],
          [3, 5, 1, 4],
          [5, 6, 1, 8],
          [7, 10, 1, 6],
        ];
        const subtractPairs = [
          [4, 5, 1, 2],
          [5, 6, 1, 4],
          [7, 8, 1, 3],
          [5, 7, 1, 4],
          [11, 12, 2, 5],
        ];
        const [a, b, c, d] =
          kind === "fraction-add" ? addPairs[index] : subtractPairs[index];
        const commonDenominator = lcm(b, d);
        const left = (a * commonDenominator) / b;
        const right = (c * commonDenominator) / d;
        const isAddition = kind === "fraction-add";
        const rawNumerator = isAddition ? left + right : left - right;
        const reduceBy = gcd(rawNumerator, commonDenominator);
        const result = fraction(
          rawNumerator / reduceBy,
          commonDenominator / reduceBy,
        );
        answer = result;
        question = isAddition
          ? `Hitung $${fraction(a, b)}+${fraction(c, d)}$.`
          : `Hitung $${fraction(a, b)}-${fraction(c, d)}$.`;
        steps = [
          `Samakan penyebut dengan $${commonDenominator}$: $${fraction(a, b)}=${fraction(left, commonDenominator)}$ dan $${fraction(c, d)}=${fraction(right, commonDenominator)}$.`,
          `Kerjakan pembilang: $${left}${isAddition ? "+" : "-"}${right}=${rawNumerator}$. Penyebut tetap $${commonDenominator}$.`,
          reduceBy > 1
            ? `Sederhanakan $${fraction(rawNumerator, commonDenominator)}$ dengan membagi keduanya oleh $${reduceBy}$, sehingga diperoleh $${result}$.`
            : `Hasilnya sudah paling sederhana, yaitu $${result}$.`,
        ];
        choices = [
          result,
          reduceBy > 1
            ? fraction(rawNumerator, commonDenominator)
            : fraction(rawNumerator + 1, commonDenominator),
          fraction(left + right, commonDenominator + 1),
        ];
        break;
      }
      case "mixed-fraction": {
        const whole = 2 + (index % 4);
        const numerator = 1 + (index % 3);
        const denominator = numerator + 2;
        const improperNumerator = whole * denominator + numerator;
        answer = fraction(improperNumerator, denominator);
        question = `Ubah pecahan campuran $${whole}\\ ${fraction(numerator, denominator)}$ menjadi pecahan biasa.`;
        steps = [
          `Kalikan bilangan bulat dengan penyebut: $${whole}\\times${denominator}=${whole * denominator}$.`,
          `Tambahkan pembilang: $${whole * denominator}+${numerator}=${improperNumerator}$.`,
          `Gunakan hasil itu sebagai pembilang dan pertahankan penyebut: $${answer}$.`,
        ];
        choices = [
          answer,
          fraction(whole + numerator, denominator),
          fraction(improperNumerator, denominator + 1),
        ];
        break;
      }
      case "fraction-multiply": {
        const pairs = [
          [2, 3, 3, 4],
          [3, 5, 5, 6],
          [4, 7, 7, 8],
          [5, 8, 4, 5],
          [7, 9, 3, 7],
        ];
        const [a, b, c, d] = pairs[index];
        const numerator = a * c;
        const denominator = b * d;
        const reduceBy = gcd(numerator, denominator);
        answer = fraction(numerator / reduceBy, denominator / reduceBy);
        question = `Hitung $${fraction(a, b)}\\times${fraction(c, d)}$.`;
        steps = [
          `Kalikan pembilang: $${a}\\times${c}=${numerator}$.`,
          `Kalikan penyebut: $${b}\\times${d}=${denominator}$.`,
          `Sederhanakan $${fraction(numerator, denominator)}$ dengan membagi pembilang dan penyebut oleh $${reduceBy}$; hasilnya $${answer}$.`,
        ];
        choices = [
          answer,
          reduceBy > 1
            ? fraction(numerator, denominator)
            : fraction(numerator + 1, denominator),
          fraction(a * d, b * c),
        ];
        break;
      }
      case "fraction-divide": {
        const pairs = [
          [1, 2, 1, 4],
          [2, 3, 1, 6],
          [3, 4, 1, 2],
          [4, 5, 2, 3],
          [5, 6, 1, 3],
        ];
        const [a, b, c, d] = pairs[index];
        const numerator = a * d;
        const denominator = b * c;
        const reduceBy = gcd(numerator, denominator);
        answer =
          denominator / reduceBy === 1
            ? `${numerator / reduceBy}`
            : fraction(numerator / reduceBy, denominator / reduceBy);
        question = `Hitung $${fraction(a, b)}\\div${fraction(c, d)}$.`;
        steps = [
          `Salin pecahan pertama dan ubah tanda bagi menjadi kali.`,
          `Balik pecahan kedua: $${fraction(c, d)}$ menjadi $${fraction(d, c)}$.`,
          `Kalikan $${fraction(a, b)}\\times${fraction(d, c)}=${fraction(numerator, denominator)}$, lalu sederhanakan menjadi $${answer}$.`,
        ];
        choices = [
          answer,
          reduceBy > 1
            ? fraction(numerator, denominator)
            : fraction(numerator + 1, denominator),
          fraction(a * c, b * d),
        ];
        break;
      }
      case "decimal-place": {
        const whole = 2 + n;
        const tenths = 3 + (index % 6);
        const hundredths = 1 + ((index + 2) % 8);
        const digit = index % 2 === 0 ? tenths : hundredths;
        const place = index % 2 === 0 ? "persepuluhan" : "perseratusan";
        const decimal = `${whole}{,}${tenths}${hundredths}`;
        const value = index % 2 === 0 ? `0{,}${tenths}` : `0{,}0${hundredths}`;
        question = `Pada bilangan $${decimal}$, berapa nilai angka $${digit}$ yang berada di tempat ${place}?`;
        answer = `$${value}$`;
        steps = [
          `Digit di sebelah kanan koma menempati tempat persepuluhan.`,
          `Digit berikutnya menempati tempat perseratusan; posisinya bernilai $\\frac{1}{100}$.`,
          `Nilai angka yang ditanyakan adalah $${value}$.`,
        ];
        choices = [
          answer,
          `$${index % 2 === 0 ? `0{,}0${digit}` : `${digit}{,}0`}$`,
          `$${digit}$`,
        ];
        break;
      }
      case "fraction-decimal": {
        const conversions = [
          [1, 2, "0{,}5"],
          [1, 4, "0{,}25"],
          [3, 5, "0{,}6"],
          [7, 10, "0{,}7"],
          [9, 20, "0{,}45"],
        ] as const;
        const [numerator, denominator, decimal] = conversions[index];
        question = `Ubah pecahan $${fraction(numerator, denominator)}$ menjadi desimal.`;
        answer = `$${decimal}$`;
        steps = [
          `Pecahan menyatakan pembilang dibagi penyebut: $${numerator}\\div${denominator}$.`,
          `Lakukan pembagian tersebut; hasilnya ${decimal}.`,
          `Jadi, $${fraction(numerator, denominator)}=${decimal}$.`,
        ];
        choices = [
          answer,
          `$${index % 2 === 0 ? "0{,}05" : "0{,}52"}$`,
          `$${index % 2 === 0 ? "0{,}25" : "0{,}75"}$`,
        ];
        break;
      }
      case "decimal-compare": {
        const pairs = [
          [0.4, 0.35],
          [0.62, 0.7],
          [0.85, 0.805],
          [1.2, 1.18],
          [2.05, 2.5],
        ];
        const [a, b] = pairs[index];
        const decimalText = (value: number) =>
          value.toLocaleString("id-ID", { maximumFractionDigits: 3 });
        const relation = a < b ? "<" : ">";
        question = `Bandingkan $${decimalText(a)}$ dan $${decimalText(b)}$.`;
        answer = `$${decimalText(a)}${relation}${decimalText(b)}$`;
        const normalizedA = decimalText(a).replace(",", "{,}");
        const normalizedB = decimalText(b).replace(",", "{,}");
        answer = `$${normalizedA}${relation}${normalizedB}$`;
        steps = [
          `Samakan banyak angka di belakang koma: tambahkan nol di sebelah kanan jika diperlukan.`,
          `Bandingkan bagian bilangan bulat, lalu digit persepuluhan dan perseratusan.`,
          `Jadi, $${normalizedA}${relation}${normalizedB}$.`,
        ];
        choices = [
          answer,
          `$${normalizedA}${relation === "<" ? ">" : "<"}${normalizedB}$`,
          `$${normalizedA}=${normalizedB}$`,
        ];
        break;
      }
      case "percent": {
        const examples = [
          [10, 200],
          [25, 80],
          [50, 360],
          [15, 200],
          [35, 240],
        ];
        const [percent, total] = examples[index];
        const result = (percent * total) / 100;
        question = `Berapakah $${percent}\\%$ dari $${formatNumber(total)}$?`;
        answer = `${formatNumber(result)}`;
        steps = [
          `Ubah persen menjadi pecahan per seratus: $${percent}\\%=${fraction(percent, 100)}$.`,
          `Kalikan dengan jumlah keseluruhan: $${fraction(percent, 100)}\\times${total}=${result}$.`,
          `Jadi, $${percent}\\%$ dari $${total}$ adalah $${result}$.`,
        ];
        choices = numericChoices(result);
        break;
      }
      case "percent-convert": {
        const conversions = [
          [1, 2, "0{,}5", 50],
          [1, 4, "0{,}25", 25],
          [3, 5, "0{,}6", 60],
          [7, 20, "0{,}35", 35],
          [9, 10, "0{,}9", 90],
        ] as const;
        const [numerator, denominator, decimal, percent] = conversions[index];
        answer = `$${decimal}= ${percent}\\%$`;
        question = `Ubah $${fraction(numerator, denominator)}$ menjadi desimal dan persen.`;
        steps = [
          `Bagi pembilang dengan penyebut: $${numerator}\\div${denominator}=${decimal}$.`,
          `Kalikan desimal dengan $100$ untuk mendapatkan persen: $${decimal}\\times100=${percent}\\%$.`,
          `Jadi, $${fraction(numerator, denominator)}=${decimal}=${percent}\\%$.`,
        ];
        choices = [
          answer,
          `$${decimal}=${percent + 10}\\%$`,
          `$${decimal}=${Math.max(1, percent - 10)}\\%$`,
        ];
        break;
      }
      case "perimeter-rectangle": {
        const length = 12 + n;
        const width = 5 + (index % 5);
        const isSquare = index === 4;
        const side = 6 + n;
        const result = isSquare ? 4 * side : 2 * (length + width);
        question = isSquare
          ? `Sebuah persegi memiliki sisi $${side}\\text{ cm}$. Berapa kelilingnya?`
          : `Persegi panjang berukuran $${length}\\text{ cm}$ kali $${width}\\text{ cm}$. Berapa kelilingnya?`;
        answer = `${result} cm`;
        steps = isSquare
          ? [
              `Persegi memiliki empat sisi sama panjang.`,
              `Kelilingnya $K=4\\times s=4\\times${side}=${result}$.`,
              `Jadi, keliling persegi adalah $${result}\\text{ cm}$.`,
            ]
          : [
              `Persegi panjang memiliki dua sisi panjang dan dua sisi lebar.`,
              `$K=2\\times(p+l)=2\\times(${length}+${width})=2\\times${length + width}=${result}$.`,
              `Kelilingnya $${result}\\text{ cm}$.`,
            ];
        choices = numericChoices(result, " cm");
        break;
      }
      case "perimeter-polygon": {
        const sideSets = [
          [6, 7, 8],
          [5, 5, 5, 5],
          [4, 6, 3, 7, 5],
          [12, 9, 12, 9],
          [8, 8, 8, 8, 8, 8],
        ];
        const sides = sideSets[index];
        const result = sides.reduce((sum, side) => sum + side, 0);
        question = `Sebuah segi banyak memiliki sisi-sisi ${sides.map((side) => `$${side}\\text{ cm}$`).join(", ")}. Berapa kelilingnya?`;
        answer = `${result} cm`;
        steps = [
          `Keliling berarti mengukur seluruh batas luar bangun.`,
          `Jumlahkan panjang setiap sisi: $${sides.join("+")}=${result}$.`,
          `Keliling bangun tersebut adalah $${result}\\text{ cm}$.`,
        ];
        choices = numericChoices(result, " cm");
        break;
      }
      case "area-rectangle": {
        const length = 8 + n;
        const width = 4 + (index % 5);
        const result = length * width;
        question = `Persegi panjang memiliki panjang $${length}\\text{ cm}$ dan lebar $${width}\\text{ cm}$. Berapa luasnya?`;
        answer = `${formatNumber(result)} cm²`;
        steps = [
          `Gunakan rumus luas persegi panjang, $L=p\\times l$.`,
          `Masukkan ukurannya: $L=${length}\\times${width}=${result}$.`,
          `Luasnya adalah $${result}\\text{ cm}^2$.`,
        ];
        choices = numericChoices(result, " cm²");
        break;
      }
      case "area-triangle": {
        const base = 8 + n * 2;
        const height = 4 + (index % 5);
        const result = (base * height) / 2;
        question = `Segitiga memiliki alas $${base}\\text{ cm}$ dan tinggi $${height}\\text{ cm}$. Berapa luasnya?`;
        answer = `${formatNumber(result)} cm²`;
        steps = [
          `Tinggi harus tegak lurus terhadap alas.`,
          `Gunakan $L=\\frac{1}{2}\\times a\\times t$.`,
          `$L=\\frac{1}{2}\\times${base}\\times${height}=${result}\\text{ cm}^2$.`,
        ];
        choices = numericChoices(result, " cm²");
        break;
      }
      case "area-parallelogram": {
        const base = 9 + n;
        const height = 5 + (index % 4);
        const result = base * height;
        question = `Jajar genjang memiliki alas $${base}\\text{ cm}$ dan tinggi tegak lurus $${height}\\text{ cm}$. Berapa luasnya?`;
        answer = `${result} cm²`;
        steps = [
          `Gunakan alas dan tinggi tegak lurus, bukan sisi miring.`,
          `Luas jajar genjang adalah $L=a\\times t=${base}\\times${height}=${result}$.`,
          `Jadi, luasnya $${result}\\text{ cm}^2$.`,
        ];
        choices = numericChoices(result, " cm²");
        break;
      }
      case "area-trapezoid-kite": {
        if (index % 2 === 0) {
          const parallelA = 8 + n;
          const parallelB = 4 + (index % 4);
          const height = 5 + (index % 3);
          const result = ((parallelA + parallelB) * height) / 2;
          question = `Trapesium memiliki sisi sejajar $${parallelA}\\text{ cm}$ dan $${parallelB}\\text{ cm}$ serta tinggi $${height}\\text{ cm}$. Berapa luasnya?`;
          answer = `${result} cm²`;
          steps = [
            `Jumlahkan kedua sisi sejajar: $${parallelA}+${parallelB}=${parallelA + parallelB}$.`,
            `Kalikan jumlah itu dengan tinggi lalu ambil setengahnya: $\\frac{1}{2}\\times${parallelA + parallelB}\\times${height}=${result}$.`,
            `Luas trapesium adalah $${result}\\text{ cm}^2$.`,
          ];
        } else {
          const diagonalA = 8 + n;
          const diagonalB = 4 + (index % 4);
          const result = (diagonalA * diagonalB) / 2;
          question = `Layang-layang memiliki diagonal $${diagonalA}\\text{ cm}$ dan $${diagonalB}\\text{ cm}$. Berapa luasnya?`;
          answer = `${result} cm²`;
          steps = [
            `Gunakan dua diagonal, bukan sisi-sisi layang-layang.`,
            `Kalikan diagonal dan bagi dua: $L=\\frac{1}{2}\\times${diagonalA}\\times${diagonalB}=${result}$.`,
            `Luas layang-layang adalah $${result}\\text{ cm}^2$.`,
          ];
        }
        choices = numericChoices(Number.parseFloat(answer), " cm²");
        break;
      }
      case "combined-shapes": {
        const length = 12 + n;
        const width = 8 + (index % 3);
        const cutLength = 3 + (index % 2);
        const cutWidth = 2 + (index % 3);
        if (index % 2 === 0) {
          const result = length * width - cutLength * cutWidth;
          question = `Sebuah bangun berbentuk persegi panjang $${length}\\text{ cm}\\times${width}\\text{ cm}$ dipotong persegi panjang kecil berukuran $${cutLength}\\text{ cm}\\times${cutWidth}\\text{ cm}$. Berapa luas bagian yang tersisa?`;
          answer = `${result} cm²`;
          steps = [
            `Hitung luas bangun besar: $${length}\\times${width}=${length * width}\\text{ cm}^2$.`,
            `Hitung luas bagian yang dipotong: $${cutLength}\\times${cutWidth}=${cutLength * cutWidth}\\text{ cm}^2$.`,
            `Kurangkan bagian yang hilang: $${length * width}-${cutLength * cutWidth}=${result}\\text{ cm}^2$.`,
          ];
          choices = numericChoices(result, " cm²");
        } else {
          const result = 2 * (length + width);
          const remainingLength = length - cutLength;
          const remainingWidth = width - cutWidth;
          question = `Sebuah persegi panjang $${length}\\text{ cm}\\times${width}\\text{ cm}$ dipotong pada pojoknya sehingga membentuk bangun L. Berapa keliling bangun gabungan itu?`;
          answer = `${result} cm`;
          steps = [
            `Telusuri tepi luar bangun L: $${length}$, $${width - cutWidth}$, $${cutLength}$, $${cutWidth}$, $${remainingLength}$, dan $${width}$.`,
            `Jumlahkan seluruh sisi luar: $${length}+${remainingWidth}+${cutLength}+${cutWidth}+${remainingLength}+${width}=${result}$.`,
            `Keliling bangun gabungan adalah $${result}\\text{ cm}$. Garis potong di dalam tidak dihitung dua kali.`,
          ];
          choices = numericChoices(result, " cm");
        }
        break;
      }
      case "angle-parts": {
        const names = ["ABC", "DEF", "GHI", "JKL", "MNO"];
        const name = names[index];
        const vertex = name[1];
        answer = vertex;
        question = `Pada sudut $\\angle ${name}$, huruf manakah yang menunjukkan titik sudut?`;
        steps = [
          `Nama sudut terdiri dari tiga huruf yang menunjukkan dua kaki dan titik pertemuannya.`,
          `Huruf yang berada di tengah nama sudut menunjukkan titik tempat kedua kaki bertemu.`,
          `Jadi, titik sudut $\\angle ${name}$ adalah $${vertex}$.`,
        ];
        choices = [vertex, name[0], name[2]];
        break;
      }
      case "angle-types": {
        const degrees = [35, 90, 125, 72, 148][index];
        const type =
          degrees < 90 ? "Lancip" : degrees === 90 ? "Siku-siku" : "Tumpul";
        question = `Sudut berukuran $${degrees}^\\circ$. Termasuk jenis apakah sudut tersebut?`;
        answer = type;
        steps = [
          `Gunakan $90^\\circ$ sebagai patokan sudut siku-siku.`,
          degrees < 90
            ? `$${degrees}^\\circ$ lebih kecil dari $90^\\circ$.`
            : degrees === 90
              ? `Ukurannya tepat $90^\\circ$.`
              : `$${degrees}^\\circ$ lebih besar dari $90^\\circ$ dan kurang dari $180^\\circ$.`,
          `Sudut itu termasuk sudut ${type.toLowerCase()}.`,
        ];
        choices = ["Lancip", "Siku-siku", "Tumpul"];
        break;
      }
      case "angle-measure": {
        const degrees = [25, 40, 65, 90, 135][index];
        question = `Busur derajat menunjukkan bukaan sebesar $${degrees}^\\circ$. Berapa ukuran sudut tersebut?`;
        answer = `${degrees}°`;
        steps = [
          `Pastikan pusat busur tepat di titik sudut.`,
          `Baca skala yang dimulai dari $0^\\circ$ pada kaki awal.`,
          `Tanda sudut berada pada $${degrees}^\\circ$, jadi ukurannya $${degrees}^\\circ$.`,
        ];
        choices = numericChoices(degrees, "°");
        break;
      }
      case "angle-draw": {
        const angle = [40, 65, 90, 120, 145][index];
        const tasks = [
          "Apa yang sebaiknya digambar terlebih dahulu?",
          "Di manakah pusat busur derajat diletakkan?",
          "Bagian busur manakah yang disejajarkan dengan kaki awal?",
          "Apa yang dilakukan setelah tanda ukuran dibuat?",
          "Bagaimana cara memeriksa gambar sudut?",
        ];
        const correct = [
          "Satu sinar sebagai kaki awal",
          "Tepat pada titik pangkal sudut",
          "Garis dasar busur pada kaki awal",
          "Tarik kaki kedua melalui tanda ukuran",
          "Ukur kembali sudut dengan busur",
        ];
        question = `Kamu akan menggambar sudut $${angle}^\\circ$. ${tasks[index]}`;
        answer = correct[index];
        steps = [
          `Tentukan ukuran yang akan dibuat, yaitu $${angle}^\\circ$.`,
          `Gunakan langkah yang tepat: ${correct[index].toLowerCase()}.`,
          `Teruskan urutan menggambar sampai kedua kaki bertemu di titik pangkal.`,
        ];
        choices = [
          correct[index],
          correct[(index + 1) % correct.length],
          correct[(index + 2) % correct.length],
        ];
        break;
      }
      case "solid-features": {
        const shapes = [
          ["kubus", 6, 12, 8],
          ["balok", 6, 12, 8],
          ["prisma segitiga", 5, 9, 6],
          ["limas segi empat", 5, 8, 5],
          ["limas segitiga", 4, 6, 4],
        ] as const;
        const [name, faces, edges, vertices] = shapes[index];
        const measureIndex = index % 3;
        const labels = ["sisi", "rusuk", "titik sudut"];
        const counts = [faces, edges, vertices];
        answer = `${counts[measureIndex]}`;
        question = `Berapa banyak ${labels[measureIndex]} yang dimiliki bangun ${name}?`;
        steps = [
          `Ingat artinya: sisi berupa bidang, rusuk berupa garis, dan titik sudut berupa titik pertemuan rusuk.`,
          `Bangun ${name} memiliki $${faces}$ sisi, $${edges}$ rusuk, dan $${vertices}$ titik sudut.`,
          `Jadi, banyak ${labels[measureIndex]}nya adalah $${answer}$.`,
        ];
        choices = numericChoices(counts[measureIndex]);
        break;
      }
      case "cube-net":
      case "cuboid-net": {
        const cube = kind === "cube-net";
        const facts = cube
          ? [
              [
                "Berapa persegi yang diperlukan untuk menutup kubus?",
                "6 persegi sama besar",
              ],
              ["Apa bentuk setiap sisi kubus?", "Persegi yang sama besar"],
              [
                "Apa yang harus dicek saat jaring-jaring dilipat?",
                "Tidak ada sisi yang bertumpuk",
              ],
              [
                "Berapa sisi kubus yang bertemu pada setiap titik sudut?",
                "3 sisi",
              ],
              [
                "Apa syarat susunan persegi dapat menjadi jaring-jaring kubus?",
                "Enam persegi tersambung dan dapat menutup kubus",
              ],
            ]
          : [
              [
                "Berapa banyak bidang yang membentuk balok?",
                "6 persegi panjang",
              ],
              ["Bagaimana ukuran sisi yang saling berhadapan?", "Sama ukuran"],
              [
                "Apa yang harus dicek saat jaring-jaring dilipat?",
                "Sisi bertemu tanpa celah atau tumpang tindih",
              ],
              ["Berapa pasang sisi berhadapan pada balok?", "3 pasang"],
              ["Bagaimana bentuk sisi balok?", "Tiga pasang persegi panjang"],
            ];
        const distractors = cube
          ? [
              ["4 persegi", "5 persegi", "6 persegi sama besar"],
              ["Lingkaran", "Segitiga", "Persegi yang sama besar"],
              [
                "Semua sisi menumpuk",
                "Ada sisi terbuka",
                "Tidak ada sisi yang bertumpuk",
              ],
              ["2 sisi", "4 sisi", "3 sisi"],
              [
                "Empat persegi terpisah",
                "Lima persegi terhubung",
                "Enam persegi tersambung dan dapat menutup kubus",
              ],
            ]
          : [
              ["4 persegi panjang", "5 persegi panjang", "6 persegi panjang"],
              [
                "Selalu berbeda ukuran",
                "Tidak perlu berpasangan",
                "Sama ukuran",
              ],
              [
                "Sisi menumpuk",
                "Ada bidang terbuka",
                "Sisi bertemu tanpa celah atau tumpang tindih",
              ],
              ["2 pasang", "4 pasang", "3 pasang"],
              [
                "Enam segitiga",
                "Satu persegi dan lima segitiga",
                "Tiga pasang persegi panjang",
              ],
            ];
        [question, answer] = facts[index];
        steps = [
          `Mulai dari jumlah sisi dan bentuk bidang yang harus menutup bangun.`,
          `Bayangkan setiap bidang dilipat pada rusuknya dan bertemu dengan bidang tetangga.`,
          `Pilih susunan yang menutup bangun seluruhnya tanpa celah atau tumpang tindih: ${answer}.`,
        ];
        choices = distractors[index];
        break;
      }
      case "volume-concept": {
        const rows = 2 + (index % 3);
        const columns = 3 + (index % 4);
        const layers = 2 + (index % 3);
        const result = rows * columns * layers;
        question = `Sebuah susunan kubus satuan memiliki $${rows}$ baris, $${columns}$ kolom, dan $${layers}$ lapisan. Berapa kubus satuan seluruhnya?`;
        answer = `${result}`;
        steps = [
          `Hitung banyak kubus pada satu lapisan: $${rows}\\times${columns}=${rows * columns}$.`,
          `Kalikan dengan banyak lapisan: $${rows * columns}\\times${layers}=${result}$.`,
          `Jadi, susunan itu memuat $${result}$ kubus satuan.`,
        ];
        choices = numericChoices(result);
        break;
      }
      case "volume": {
        const isCube = index % 2 === 0;
        const side = 3 + n;
        const length = 5 + n;
        const width = 3 + (index % 4);
        const height = 2 + (index % 3);
        const result = isCube ? side ** 3 : length * width * height;
        question = isCube
          ? `Kubus memiliki panjang sisi $${side}\\text{ cm}$. Berapa volumenya?`
          : `Balok memiliki panjang $${length}\\text{ cm}$, lebar $${width}\\text{ cm}$, dan tinggi $${height}\\text{ cm}$. Berapa volumenya?`;
        answer = `${result} cm³`;
        steps = isCube
          ? [
              `Kubus memiliki tiga ukuran sisi yang sama.`,
              `$V=s\\times s\\times s=${side}\\times${side}\\times${side}=${result}$.`,
              `Volumenya $${result}\\text{ cm}^3$.`,
            ]
          : [
              `Catat tiga ukuran yang saling tegak lurus: panjang, lebar, dan tinggi.`,
              `$V=p\\times l\\times t=${length}\\times${width}\\times${height}=${result}$.`,
              `Volume balok adalah $${result}\\text{ cm}^3$.`,
            ];
        choices = numericChoices(result, " cm³");
        break;
      }
      case "data-organize": {
        const categories = [
          ["Apel", "Jeruk", "Pisang"],
          ["Merah", "Biru", "Hijau"],
          ["Sepeda", "Bus", "Jalan kaki"],
          ["Bola", "Buku", "Puzzle"],
          ["Membaca", "Menggambar", "Olahraga"],
        ][index];
        const counts = [4 + index, 6 + (index % 3), 3 + (index % 4)];
        const selected = index % 3;
        const result = counts[selected];
        question = `Tabel frekuensi menunjukkan ${categories.map((category, i) => `${category} $${counts[i]}$`).join(", ")}. Berapa data untuk kategori ${categories[selected]}?`;
        answer = `${result}`;
        steps = [
          `Cari baris kategori ${categories[selected]} pada tabel.`,
          `Baca frekuensinya, yaitu $${result}$.`,
          `Jumlah semua kategori adalah $${counts.reduce((sum, count) => sum + count, 0)}$, sesuai total data yang tercatat.`,
        ];
        choices = numericChoices(result);
        break;
      }
      case "charts": {
        const values = [
          [12, 15, 14, 18, 21],
          [20, 18, 23, 25, 22],
          [8, 11, 13, 12, 17],
          [30, 28, 32, 35, 40],
          [5, 9, 8, 14, 16],
        ][index];
        const change = values[values.length - 1] - values[0];
        const direction = change >= 0 ? "bertambah" : "berkurang";
        const amount = Math.abs(change);
        question = `Diagram garis menunjukkan nilai berurutan ${values.map((value) => `$${value}$`).join(", ")}. Berapa perubahan dari data pertama ke data terakhir?`;
        answer = `${direction} ${amount}`;
        steps = [
          `Baca nilai pertama, yaitu $${values[0]}$, dan nilai terakhir, yaitu $${values[values.length - 1]}$.`,
          `Cari selisihnya: $${values[values.length - 1]}-${values[0]}=${change}$.`,
          `Nilai ${direction} sebanyak $${amount}$.`,
        ];
        choices = [
          answer,
          `${direction === "bertambah" ? "berkurang" : "bertambah"} ${amount}`,
          `${direction} ${amount + 2}`,
        ];
        break;
      }
      case "interpret-data": {
        const values = [
          [7, 12, 9],
          [14, 10, 18],
          [22, 17, 25],
          [8, 13, 11],
          [19, 24, 16],
        ][index];
        const categories = ["Senin", "Selasa", "Rabu"];
        if (index % 3 === 0) {
          const total = values.reduce((sum, value) => sum + value, 0);
          answer = `${total}`;
          question = `Data pengunjung pada ${categories.map((day, i) => `${day} $${values[i]}$`).join(", ")}. Berapa jumlah seluruhnya?`;
          steps = [
            `Ambil nilai dari setiap hari: $${values.join(", ")}$.`,
            `Jumlahkan: $${values.join("+")}=${total}$.`,
            `Jumlah pengunjung seluruhnya adalah $${total}$.`,
          ];
        } else if (index % 3 === 1) {
          const difference = Math.max(...values) - Math.min(...values);
          answer = `${difference}`;
          question = `Data pada ${categories.map((day, i) => `${day} $${values[i]}$`).join(", ")}. Berapa selisih nilai terbesar dan terkecil?`;
          steps = [
            `Nilai terbesar adalah $${Math.max(...values)}$ dan nilai terkecil adalah $${Math.min(...values)}$.`,
            `Kurangkan: $${Math.max(...values)}-${Math.min(...values)}=${difference}$.`,
            `Selisihnya adalah $${difference}$.`,
          ];
        } else {
          const maximum = Math.max(...values);
          const category = categories[values.indexOf(maximum)];
          answer = category;
          question = `Data pada ${categories.map((day, i) => `${day} $${values[i]}$`).join(", ")}. Hari apa yang memiliki nilai tertinggi?`;
          steps = [
            `Bandingkan semua nilai: $${values.join(", ")}$.`,
            `Nilai paling besar adalah $${maximum}$.`,
            `Nilai itu tercatat pada hari ${category}.`,
          ];
        }
        choices =
          index % 3 === 2
            ? [
                answer,
                categories[(categories.indexOf(answer) + 1) % 3],
                categories[(categories.indexOf(answer) + 2) % 3],
              ]
            : numericChoices(Number(answer));
        break;
      }
    }

    const guide = LEARNING_GUIDES[kind];
    return {
      difficulty: level,
      question,
      explanationIntro: `Sebelum memilih operasi, baca apa yang diketahui dan apa yang diminta. ${guide.coaching}`,
      steps,
      selfCheck: guide.reflection,
      answer: latexAnswer(answer),
      choices: choices.map(latexAnswer),
    };
  });
}

const lessonMap: Partial<Record<Grade5LessonId, Grade5Lesson>> = {};
const lessonIds = GRADE_5_LESSON_ID_GROUPS.flat();

lessonIds.forEach((lessonId, index) => {
  const lesson = definitions[lessonId];
  lessonMap[lessonId] = {
    title: lesson.title,
    summary: lesson.summary,
    tip: lesson.tip,
    ...LEARNING_GUIDES[lesson.kind],
    examples: makeExamples(lesson.kind, index % 11),
  };
});

function isCompleteLessonMap(
  candidate: Partial<Record<Grade5LessonId, Grade5Lesson>>,
): candidate is Record<Grade5LessonId, Grade5Lesson> {
  return lessonIds.every((lessonId) => candidate[lessonId] !== undefined);
}

if (!isCompleteLessonMap(lessonMap)) {
  throw new Error("A class-five lesson is missing its generated content.");
}

export const GRADE_5_LESSONS: Record<Grade5LessonId, Grade5Lesson> = lessonMap;
