import type { TkaPredictionQuestion } from "./prediksiMatematika2026";

const single = (
  number: number,
  prompt: string,
  options: string[],
  answer: number,
  explanation: string,
  images?: string[],
  optionImages?: string[],
): TkaPredictionQuestion => ({
  kind: "single",
  number,
  prompt,
  options,
  answer,
  explanation,
  images,
  optionImages,
});

const multiple = (
  number: number,
  prompt: string,
  options: string[],
  answers: number[],
  explanation: string,
  images?: string[],
): TkaPredictionQuestion => ({
  kind: "multiple",
  number,
  prompt,
  options,
  answers,
  explanation,
  images,
});

const tf = (
  number: number,
  prompt: string,
  statements: string[],
  answers: boolean[],
  explanation: string,
  images?: string[],
): TkaPredictionQuestion => ({
  kind: "true-false",
  number,
  prompt,
  statements,
  answers,
  explanation,
  images,
});

const img = (n: number) => `/tka-math-2225/image${n}.png`;

export const tryOut10QuestionsSource: TkaPredictionQuestion[] = [
  {
    kind: "multiple",
    number: 1,
    prompt:
      "Bola merah bernilai −2, bola kuning bernilai 2, dan bola hijau bernilai 5. Setiap pengambilan bola dikalikan skor warnanya, kemudian hasilnya dijumlahkan. Manakah pernyataan yang benar?",
    table: {
      headers: ["Kelompok", "Merah", "Kuning", "Hijau", "Skor akhir"],
      rows: [
        ["1", "4", "3", "3", "13"],
        ["2", "3", "5", "2", "14"],
        ["3", "3", "4", "3", "17"],
        ["4", "4", "4", "2", "10"],
      ],
    },
    options: [
      "Kelompok 4 memperoleh skor akhir paling rendah.",
      "Selisih skor kelompok 2 dan kelompok 4 adalah 7.",
      "Kelompok 3 memperoleh skor akhir paling tinggi.",
      "Skor akhir kelompok 1 adalah 14.",
    ],
    answers: [0, 2],
    explanation:
      "Skor akhir dihitung dengan menjumlahkan hasil kali banyak bola dan skornya. Kelompok 1: $4(-2)+3(2)+3(5)=13$; kelompok 2: $3(-2)+5(2)+2(5)=14$; kelompok 3: $3(-2)+4(2)+3(5)=17$; kelompok 4: $4(-2)+4(2)+2(5)=10$. Jadi kelompok 4 mendapat skor terendah, kelompok 3 tertinggi, dan jawaban benar A dan C.",
  },
  single(2, "Gambar menunjukkan diskon bertingkat: diskon 30% diberikan terlebih dahulu, kemudian diskon tambahan 20% dihitung dari harga setelah diskon pertama. Berdasarkan gambar tersebut, harga akhir yang harus dibayar adalah ....", ["Rp140.000,00", "Rp160.000,00", "Rp175.000,00", "Rp185.000,00"], 0, "Harga setelah diskon 30% adalah Rp250.000,00 × 70% = Rp175.000,00. Diskon tambahan 20% diterapkan pada harga tersebut: Rp175.000,00 × 80% = Rp140.000,00.", [img(1)]),
  single(3, "Apabila diketahui berat bola besi 7 kg dan diameter 14 cm, massa jenis bola besi tersebut adalah ....", ["4,9 × 10⁻³ kg/cm³", "2,4 × 10⁻³ kg/cm³", "4,8 × 10⁻⁹ kg/cm³", "2,4 × 10⁻⁹ kg/cm³"], 0, "Volume bola = 4/3 × 22/7 × 7³ ≈ 1.437 cm³, sehingga massa jenis = 7 kg ÷ 1.437 cm³ ≈ 4,87 × 10⁻³ kg/cm³ ≈ 4,9 × 10⁻³ kg/cm³.", [img(2)]),
  single(4, "Apabila Conan akan bermain ke rumah Nobita, jarak yang ditempuh adalah .... (√2 = 1,414; √3 = 1,732; √5 = 2,236)", ["4,00 km", "5,60 km", "6,92 km", "8,96 km"], 2, "Segitiga rumah Conan–rumah Nobita–sekolah siku-siku di rumah Nobita dengan sisi miring 8 km dan satu kaki 4 km, sehingga jarak = √(8² − 4²) = √48 = 4√3 ≈ 6,92 km.", [img(3)]),
  tf(5, "Perhatikan gambar denah rumah berikut ini. Keterangan: angka pada denah menunjukkan ukuran sebenarnya dalam sentimeter (cm) dengan skala 1 : 100. Berdasarkan denah rumah di atas, nyatakan Benar atau Salah untuk setiap pernyataan berikut!", ["Ukuran keseluruhan rumah tersebut adalah $7\\text{ m} \\times 10,5\\text{ m}$.", "Pemilik rumah ingin memperluas area dapur ke sisa tanah bagian belakang seperti pada gambar (area berarsir) dengan konsep open kitchen. Luas area dapur setelah diperluas adalah $6\\text{ m}^2$.", "Luas teras rumah tersebut (tidak termasuk tangga) adalah $7,5\\text{ m}^2$."], [true, false, true], "Ukuran keseluruhan: lebar $=200+300+200=700$ cm $=7$ m dan panjang $=150+150+300+300+150=1.050$ cm $=10,5$ m, jadi pernyataan pertama benar. Luas dapur setelah perluasan $=300\\times(150+150)=90.000$ cm² $=9$ m², bukan 6 m², jadi pernyataan kedua salah. Teras tanpa tangga berukuran $500\\times150=75.000$ cm² $=7,5$ m², jadi pernyataan ketiga benar. Jawaban: Benar, Salah, Benar.", [img(4)]),
  single(6, "Jarak yang ditempuh mobil selama 6 jam adalah ....", ["230 km", "235 km", "240 km", "250 km"], 2, "Grafik menunjukkan perjalanan 400 km dalam 10 jam. Laju tetapnya $400\\div10=40$ km/jam; dalam 6 jam jarak yang ditempuh $=40\\times6=240$ km.", [img(5)]),
  single(7, "Sawah Paman berbentuk persegi panjang dengan panjang 12 meter lebihnya dari lebar. Kelilingnya 88 meter. Luas sawah Paman adalah ....", ["384 m²", "448 m²", "484 m²", "896 m²"], 1, "Misalkan lebar x, panjang x+12, sehingga 2(x+x+12)=88.", ["/tka-math-2225/soal-7.png"]),
  single(8, "Selesaian pertidaksamaan -7x + 3 ≤ 28 ditunjukkan oleh garis bilangan ....", ["", "", "", ""], 2, "−7x ≤ 25, sehingga x ≥ −25/7; arah pertidaksamaan dibalik.", undefined, ["/tka-math-2225/image6.png", "/tka-math-2225/image7.png", "/tka-math-2225/image8.png", "/tka-math-2225/image9.png"]),
  single(9, "Diketahui 3a + 2b = 16 dan 2a + b = 9. Nilai 2a − b adalah ....", ["−3", "−1", "1", "3"], 1, "Dari 2a+b=9 diperoleh b=9−2a; substitusi menghasilkan a=2 dan b=5."),
  multiple(10, "Dua tiang bendera ditanam. Pada tiang 1, bagian yang terlihat di atas tanah adalah 5 kali panjang bagian yang tertanam di dalam tanah. Pada tiang 2, bagian yang terlihat di atas tanah adalah 3 kali panjang bagian yang tertanam. Jika jumlah panjang kedua tiang adalah 16 meter dan jumlah bagian yang tertanam keduanya adalah 3 meter seperti gambar berikut, tentukan pernyataan yang benar! (Jawaban benar lebih dari satu)", ["Panjang tiang pertama adalah 12 meter.", "Panjang tiang kedua adalah 4 meter.", "Panjang bagian tertanam tiang pertama adalah 1 meter.", "Panjang bagian yang terlihat di atas tanah pada tiang kedua adalah 3 meter."], [0, 1, 3], "Misalkan bagian tertanam tiang 1 = x meter dan tiang 2 = y meter. Panjang total tiang 1 adalah x + 5x = 6x, sedangkan panjang total tiang 2 adalah y + 3y = 4y. Diketahui 6x + 4y = 16 dan x + y = 3. Kalikan persamaan kedua dengan 4: 4x + 4y = 12. Kurangkan dari persamaan pertama, diperoleh 2x = 4 sehingga x = 2; maka y = 1. Jadi panjang tiang 1 = 6(2) = 12 m dan tiang 2 = 4(1) = 4 m. Bagian tertanam tiang 1 adalah 2 m, sedangkan bagian tiang 2 yang terlihat = 3(1) = 3 m. Pernyataan yang benar adalah 1, 2, dan 4."),
  single(11, "Bentuk sederhana dari 5(2a+3b)−4(a−b) adalah ....", ["6a + 19b", "6a + 7b", "6a + 11b", "14a + 11b"], 0, "Distribusikan kedua faktor, lalu gabungkan suku sejenis."),
  multiple(12, "Fungsi f memetakan x anggota A ke y anggota B. Manakah pernyataan yang benar?", ["Nilai a+b = −1", "Rumus f(x)=4x−3", "f(3x+2)=12x+5", "Nilai p=6"], [1, 2], "Dari 3→9 dan 4→13, gradien $a=(13-9)\\div(4-3)=4$. Substitusi 3→9 ke $f(x)=ax+b$ memberi $9=4(3)+b$, jadi $b=-3$ dan $f(x)=4x-3$. Maka $f(3x+2)=4(3x+2)-3=12x+5$. Untuk p→33, $4p-3=33$, sehingga $p=9$.", [img(11)]),
  single(13, "WETON. Weton adalah sistem penanggalan dalam budaya Jawa yang menggabungkan hari dalam seminggu (Saptawara) dan hari pasaran (Pancawara). Urutan Saptawara: Senin → Selasa → Rabu → Kamis → Jumat → Sabtu → Minggu. Urutan Pancawara: Legi → Pahing → Pon → Wage → Kliwon. Weton ditentukan dari kombinasi hari dan pasaran saat seseorang lahir. Contoh: jika seseorang lahir pada Senin Pon, hari berikutnya adalah Selasa Wage. Rifky lahir 72 hari yang lalu. Jika hari ini Minggu Kliwon, weton Rifky adalah ....", ["Minggu Kliwon", "Sabtu Wage", "Jumat Pon", "Selasa Pahing"], 2, "Kata “72 hari yang lalu” berarti menghitung mundur. Untuk hari, 72 dibagi 7 bersisa 2; mundur 2 hari dari Minggu menjadi Jumat. Untuk pasaran, 72 dibagi 5 bersisa 2; mundur 2 pasaran dari Kliwon menjadi Pon. Jadi weton Rifky adalah Jumat Pon, opsi C.", [img(11).replace("image11", "image11")]),
  multiple(14, "Berdasarkan pola pada gambar, pernyataan yang sesuai adalah ....", ["Banyak persegi kuning pola ke-6 adalah 30", "Banyak persegi biru pola ke-6 adalah 42", "Selisih persegi kuning dan biru pola ke-6 adalah 12", "Jumlah persegi kuning dan biru pola ke-6 adalah 72"], [0, 1, 2, 3], "Pola pada gambar menghasilkan kuning 30, biru 42 pada pola ke-6.", [img(12)]),
  single(15, "Nilai x adalah ....", ["150°", "140°", "110°", "100°"], 3, "Sudut dalam yang berseberangan dengan sudut 110° adalah sudut pelurusnya, yaitu $180°-110°=70°$. Sudut luar segitiga $x$ sama dengan jumlah dua sudut dalam yang tidak berdekatan: $x=30°+70°=100°$.", [img(13)]),
  single(16, "Anggap jarak mendatar Mamat ke pohon adalah 8 m. Garis pandang Mamat ke puncak pohon panjangnya 17 m. Tinggi pohon adalah ....", ["12 m", "13 m", "15 m", "16 m"], 2, "Jarak mendatar, tinggi pohon, dan garis pandang membentuk segitiga siku-siku. Tinggi pohon $=\\sqrt{17^2-8^2}=\\sqrt{289-64}=\\sqrt{225}=15$ m, opsi C.", [img(14)]),
  single(17, "Perhatikan gambar di bawah ini! Sebuah foto ditempelkan pada karton seperti pada gambar. Di kiri dan kanan foto masih terdapat sisa karton selebar 3 cm. Sisa karton di atas dan bawah foto belum diketahui ukurannya. Foto dan karton sebangun. Luas karton yang tidak tertutup foto adalah ....", ["323 cm²", "332 cm²", "423 cm²", "432 cm²"], 3, "Lebar foto $=30-3-3=24$ cm. Karena foto dan karton sebangun, tinggi foto $=\\frac{24}{30}\\times40=32$ cm. Luas karton $=30\\times40=1.200$ cm² dan luas foto $=24\\times32=768$ cm². Jadi luas karton yang tidak tertutup foto $=1.200-768=432$ cm², opsi D.", [img(15)]),
  single(18, "Luas minimal kertas manila yang diperlukan adalah ....", ["2.942,5 cm²", "2.842,5 cm²", "2.280 cm²", "1.980 cm²"], 0, "Jari-jari tabung 9 cm, jari-jari luar brim 17,5 cm, dan tinggi tabung 35 cm. Luas kertas $=2\\pi(9)(35)+\\pi(9^2)+\\pi(17,5^2-9^2)=936,25\\pi=2.942,5$ cm² dengan $\\pi=22/7$.", [img(16)]),
  single(19, "Bayangan akhir segitiga ABC adalah ....", ["A″(−10,−11); B″(−14,−4); C″(−7,−1)", "A″(−10,−5); B″(−14,−4); C″(−7,−1)", "A″(−5,−10); B″(−4,−14); C″(−1,−7)", "A″(−5,−11); B″(−4,−12); C″(−1,−7)"], 1, "Dari grafik, $A=(5,3)$, $B=(9,4)$, dan $C=(2,7)$. Refleksi sumbu Y menghasilkan $A'=(-5,3)$, $B'=(-9,4)$, $C'=(-2,7)$. Translasi $(-5,-8)$ memberi $A''=(-10,-5)$, $B''=(-14,-4)$, dan $C''=(-7,-1)$, yaitu opsi B.", [img(17)]),
  single(20, "Perhatikan gambar berikut! Pak Dadang dan Pak Asep memiliki tanah sawah. Pak Dadang menanam jagung di tanah sawah miliknya seperti pada gambar. Luas tanah sawah milik Pak Dadang adalah ....", ["156 m²", "150 m²", "132 m²", "84 m²"], 2, "Misalkan panjang satu ruas bertanda sama adalah $t$. Karena kedua tepi sungai sejajar, segitiga siku-siku yang terbentuk sebangun: $\\frac{12}{20-4}=\\frac{12+t}{20}$, sehingga $\\frac34=\\frac{12+t}{20}$ dan $t=3$ m. Luas segitiga hijau atas $=\\frac12(4)(3)=6$ m². Luas segitiga besar bawah sungai $=\\frac12(20)(15)=150$ m². Segitiga putih Pak Asep dengan alas 8 m memiliki tinggi $\\frac34(8)=6$ m, sehingga luasnya $\\frac12(8)(6)=24$ m². Luas sawah Pak Dadang di bagian bawah $=150-24=126$ m². Total luas $=6+126=132$ m², opsi C.", [img(18)]),
  single(21, "Rudi memiliki kertas berbentuk persegi panjang ABCD yang dipotong seperti pada gambar. Diketahui $AB=DC=24$ cm, $AD=BC=20$ cm, $DG=9$ cm, $EG=GC$, dan $AE=FC$. Keliling bangun datar ABFGE adalah ....", ["72 cm", "76 cm", "80 cm", "84 cm"], 1, "Karena $DC=24$ cm dan $DG=9$ cm, $GC=24-9=15$ cm. Diketahui $EG=GC$, jadi $EG=15$ cm. Pada segitiga siku-siku EDG, $DE=\\sqrt{15^2-9^2}=12$ cm, sehingga $AE=20-12=8$ cm. Karena $AE=FC$, maka $FC=8$ cm dan $BF=20-8=12$ cm. Pada segitiga siku-siku GCF, $GF=\\sqrt{15^2+8^2}=17$ cm. Keliling ABFGE $=24+12+17+15+8=76$ cm, opsi B.", [img(19)]),
  single(22, "Perhatikan gambar berikut! Diketahui $AB=AG=10$ cm, $BC=31$ cm, tinggi trapesium $ABCG=8$ cm, $GO=OD=8$ cm, $FC\\perp GD$ di titik $O$, dan $OFED$ berbentuk persegi panjang. Luas bangun datar di atas adalah ....", ["356 cm²", "378 cm²", "392 cm²", "412 cm²"], 0, "Luas trapesium $ABCG=\\frac12(10+31)(8)=164$ cm². Segitiga siku-siku dengan sisi miring $AB=10$ cm dan tinggi 8 cm memiliki alas $\\sqrt{10^2-8^2}=6$ cm, sehingga proyeksi mendatar $GC$ adalah $31-6-10=15$ cm. Maka $GC=\\sqrt{15^2+8^2}=17$ cm. Karena $GO=OD=8$ cm, $GD=16$ cm. Pada segitiga siku-siku $GOC$, $OC=\\sqrt{17^2-8^2}=15$ cm; pada segitiga siku-siku $GOF$, $OF=\\sqrt{10^2-8^2}=6$ cm. Luas $GCD=\\frac12(16)(15)=120$ cm², luas $GOF=\\frac12(8)(6)=24$ cm², dan luas persegi panjang $OFED=(8)(6)=48$ cm². Total luas $=164+120+24+48=356$ cm², opsi A.", [img(20)]),
  single(23, "Tiga buah taman berbentuk lingkaran identik dengan jari-jari $r$ saling berpotongan sedemikian rupa sehingga masing-masing lingkaran melalui titik pusat dua lingkaran lainnya. Panjang jalan lintasan di sekeliling taman tersebut adalah ....", ["3πr", "4πr", "5πr", "6πr"], 0, "Tiga lingkaran identik membentuk segitiga sama sisi pada titik pusatnya. Bagian dalam pada setiap lingkaran berukuran 180°, sehingga bagian luar yang membentuk lintasan juga berukuran 180°. Setiap lingkaran menyumbang satu busur luar sepanjang πr dan total lintasan adalah 3πr.", [img(21)]),
  single(24, "Perhatikan gambar berikut! Sebuah wadah berbentuk balok dengan alas persegi bersisi 6 cm dan tinggi 20 cm berisi air setinggi $\\frac34$ dari tingginya. Semua air dimasukkan ke dalam balok besar dengan panjang 24 cm dan lebar 10 cm. Ketinggian air di balok besar adalah ....", ["1,5 cm", "2,25 cm", "2,75 cm", "3,25 cm"], 1, "Tinggi air pada wadah kecil $=\\frac34\\times20=15$ cm. Volume airnya $=6\\times6\\times15=540$ cm³. Setelah dipindahkan, luas alas balok besar $=24\\times10=240$ cm². Karena volume air tetap, tinggi air $=540\\div240=\\frac94=2,25$ cm, opsi B.", [img(22)]),
  single(25, "Perhatikan gambar. Pak Reza mempunyai 10 kolam ikan berbentuk tabung dengan diameter 4,2 meter dan tinggi 1 meter. Gunakan $\\pi=\\frac{22}{7}$. Volume maksimal sebuah kolam ikan yang dimiliki Pak Reza adalah ....", ["1.386 liter", "5.544 liter", "13.860 liter", "55.440 liter"], 2, "Yang ditanyakan volume sebuah kolam, jadi tidak dikalikan 10. Ubah satuan ke desimeter: jari-jari $r=4,2\\div2=2,1$ m $=21$ dm dan tinggi $t=1$ m $=10$ dm. Volume tabung $=\\frac{22}{7}\\times21^2\\times10=13.860$ dm³. Karena $1$ dm³ $=1$ liter, volumenya $13.860$ liter, opsi C.", [img(23)]),
  single(26, "Perhatikan gambar. Bangun tersebut terdiri dari limas dan kubus. Diketahui panjang $AB=18$ cm dan $TP=15$ cm. Titik $O$ adalah pusat bidang atas kubus dan $P$ titik tengah rusuk $FG$. Volume bangun tersebut adalah ....", ["6.804 cm³", "7.046 cm³", "7.128 cm³", "7.452 cm³"], 2, "Panjang rusuk kubus $s=AB=18$ cm. Karena $O$ pusat bidang atas dan $P$ titik tengah rusuknya, $OP=18\\div2=9$ cm. Segitiga siku-siku $TOP$ memberi tinggi limas $TO=\\sqrt{TP^2-OP^2}=\\sqrt{15^2-9^2}=12$ cm. Volume kubus $=18^3=5.832$ cm³ dan volume limas $=\\frac13(18\\times18)(12)=1.296$ cm³. Jumlah volumenya $=5.832+1.296=7.128$ cm³, opsi C.", [img(24)]),
  single(27, "Volume pelampung pancingan tersebut adalah ....", ["1.215π mm³", "1.458π mm³", "1.701π mm³", "1.944π mm³"], 1, "Jari-jari 9 mm; tinggi kerucut = 45 − 9 = 36 mm. Volume = 1/3 π 9² 36 + 2/3 π 9³ = 972π + 486π = 1.458π mm³.", [img(25)]),
  tf(28, "Berdasarkan tabel APM di Provinsi DIY, nyatakan benar atau salah pernyataan berikut.", ["Kenaikan tertinggi terjadi pada tahun 2013–2014.", "APM jenjang SMP selalu meningkat dari tahun 2012 sampai 2018.", "APM SMP mengalami kenaikan 1,3% dari tahun 2017 sampai 2018."], [true, true, false], "Kenaikan 2012–2013 $=75,8-72,6=3,2$ poin; 2013–2014 $=82,2-75,8=6,4$ poin, terbesar. Nilai setelahnya naik berurutan: 82,9; 83,1; 83,3; 83,6. Kenaikan 2017–2018 hanya $83,6-83,3=0,3$ poin, bukan 1,3. Jadi Benar, Benar, Salah.", [img(26)]),
  single(29, "Kartu bernomor 1 sampai 30 diundi. Seorang murid mendapat doorprize jika nomor kartunya kelipatan 3 atau bilangan prima. Peluang seorang murid mendapat doorprize adalah ....", ["10/30", "19/30", "20/30", "21/30"], 1, "Ada 10 kelipatan 3 dan 10 bilangan prima dari 1 sampai 30. Keduanya beririsan pada nomor 3, jadi banyak nomor yang memenuhi $=10+10-1=19$. Peluangnya $\\frac{19}{30}$, opsi B.", [img(27)]),
  single(30, "Pada survei pertama, 36 dari 60 murid membawa bekal. Pada survei kedua, 30 dari 50 murid membawa bekal. Frekuensi relatif murid yang membawa bekal dari seluruh siswa yang disurvei adalah ....", ["0,59", "0,60", "0,61", "0,62"], 1, "Jumlah murid yang membawa bekal $=36+30=66$ dari total $60+50=110$ murid. Frekuensi relatif $=66\\div110=0,60$, opsi B.",),
];
