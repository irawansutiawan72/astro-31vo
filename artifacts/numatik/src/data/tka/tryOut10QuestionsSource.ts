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
  single(2, "Berdasarkan gambar tersebut, harga akhir yang harus dibayar adalah ....", ["Rp140.000,00", "Rp160.000,00", "Rp175.000,00", "Rp185.000,00"], 0, "Potongan bertingkat diterapkan pada harga Rp250.000,00.", [img(1)]),
  single(3, "Apabila diketahui berat bola besi 7 kg dan diameter 14 cm, massa jenis bola besi tersebut adalah ....", ["4,9 × 10⁻³ kg/cm³", "2,4 × 10⁻³ kg/cm³", "4,8 × 10⁻⁹ kg/cm³", "2,4 × 10⁻⁹ kg/cm³"], 0, "Volume bola = 4/3 × 22/7 × 7³ ≈ 1.437 cm³, sehingga massa jenis = 7 kg ÷ 1.437 cm³ ≈ 4,87 × 10⁻³ kg/cm³ ≈ 4,9 × 10⁻³ kg/cm³.", [img(2)]),
  single(4, "Apabila Conan akan bermain ke rumah Nobita, jarak yang ditempuh adalah .... (√2 = 1,414; √3 = 1,732; √5 = 2,236)", ["4,00 km", "5,60 km", "6,92 km", "8,96 km"], 2, "Segitiga rumah Conan–rumah Nobita–sekolah siku-siku di rumah Nobita dengan sisi miring 8 km dan satu kaki 4 km, sehingga jarak = √(8² − 4²) = √48 = 4√3 ≈ 6,92 km.", [img(3)]),
  tf(5, "Berdasarkan denah rumah di atas, nyatakan benar atau salah pernyataan berikut.", ["Ukuran rumah tersebut adalah 7 m × 10,5 m.", "Luas dapur setelah diperluas open kitchen adalah 6 m².", "Luas teras rumah tersebut adalah 7,5 m²."], [true, false, true], "Lebar rumah $=200+300+200=700$ cm $=7$ m dan tingginya $=150+150+300+300+150=1.050$ cm $=10,5$ m. Luas dapur $=300\\times(150+150)=90.000$ cm² $=9$ m², bukan 6 m². Luas teras $=500\\times150=75.000$ cm² $=7,5$ m². Jadi jawabannya Benar, Salah, Benar.", [img(4)]),
  single(6, "Jarak yang ditempuh mobil selama 6 jam adalah ....", ["230 km", "235 km", "240 km", "250 km"], 2, "Grafik menunjukkan perjalanan 400 km dalam 10 jam. Laju tetapnya $400\\div10=40$ km/jam; dalam 6 jam jarak yang ditempuh $=40\\times6=240$ km.", [img(5)]),
  single(7, "Sawah Paman berbentuk persegi panjang dengan panjang 12 meter lebihnya dari lebar. Kelilingnya 88 meter. Luas sawah Paman adalah ....", ["384 m²", "448 m²", "484 m²", "896 m²"], 1, "Misalkan lebar x, panjang x+12, sehingga 2(x+x+12)=88.", ["/tka-math-2225/soal-7.png"]),
  single(8, "Selesaian pertidaksamaan -7x + 3 ≤ 28 ditunjukkan oleh garis bilangan ....", ["", "", "", ""], 2, "−7x ≤ 25, sehingga x ≥ −25/7; arah pertidaksamaan dibalik.", undefined, ["/tka-math-2225/image6.png", "/tka-math-2225/image7.png", "/tka-math-2225/image8.png", "/tka-math-2225/image9.png"]),
  single(9, "Diketahui 3a + 2b = 16 dan 2a + b = 9. Nilai 2a − b adalah ....", ["−3", "−1", "1", "3"], 1, "Dari 2a+b=9 diperoleh b=9−2a; substitusi menghasilkan a=2 dan b=5."),
  multiple(10, "Sebagai asumsi editorial, anggap perbandingan bagian tiang pertama yang tampak dan tertanam adalah 3:1, bagian tiang kedua yang tampak dan tertanam adalah 2:1, dan perbandingan bagian tertanam tiang pertama dan kedua adalah 4:3. Jumlah panjang bagian tertanam kedua tiang 2,5 m. Pernyataan yang benar adalah ....", ["Panjang tiang pertama sekitar 5,71 meter.", "Panjang tiang kedua sekitar 3,21 meter.", "Bagian tertanam tiang pertama sekitar 1,43 meter.", "Bagian tertanam tiang kedua sekitar 1,07 meter."], [0, 1, 2, 3], "Bagian tertanam berbanding 4:3 dan jumlahnya 2,5 m, sehingga satu bagian = 2,5 ÷ 7 = 5/14 m. Bagian tertanam tiang pertama = 4 × 5/14 = 10/7 ≈ 1,43 m; tiang kedua = 3 × 5/14 = 15/14 ≈ 1,07 m. Karena rasio tampak:tertanam tiang pertama 3:1, panjang totalnya 4 × 10/7 ≈ 5,71 m. Tiang kedua memiliki rasio 2:1, sehingga panjang totalnya 3 × 15/14 ≈ 3,21 m. Keempat pernyataan benar.", [img(10)]),
  single(11, "Bentuk sederhana dari 5(2a+3b)−4(a−b) adalah ....", ["6a + 19b", "6a + 7b", "6a + 11b", "14a + 11b"], 0, "Distribusikan kedua faktor, lalu gabungkan suku sejenis."),
  multiple(12, "Fungsi f memetakan x anggota A ke y anggota B. Manakah pernyataan yang benar?", ["Nilai a+b = −1", "Rumus f(x)=4x−3", "f(3x+2)=12x+5", "Nilai p=6"], [1, 2], "Dari 3→9 dan 4→13, gradien $a=(13-9)\\div(4-3)=4$. Substitusi 3→9 ke $f(x)=ax+b$ memberi $9=4(3)+b$, jadi $b=-3$ dan $f(x)=4x-3$. Maka $f(3x+2)=4(3x+2)-3=12x+5$. Untuk p→33, $4p-3=33$, sehingga $p=9$.", [img(11)]),
  single(13, "Rifky lahir 72 hari yang lalu. Jika hari ini Minggu Kliwon, weton Rifky adalah ....", ["Minggu Kliwon", "Sabtu Wage", "Jumat Pon", "Selasa Pahing"], 2, "Satu siklus gabungan weton adalah 35 hari; hitung perpindahan yang sesuai dari hari ini.", [img(11).replace("image11", "image11")]),
  multiple(14, "Berdasarkan pola pada gambar, pernyataan yang sesuai adalah ....", ["Banyak persegi kuning pola ke-6 adalah 30", "Banyak persegi biru pola ke-6 adalah 42", "Selisih persegi kuning dan biru pola ke-6 adalah 12", "Jumlah persegi kuning dan biru pola ke-6 adalah 72"], [0, 1, 2, 3], "Pola pada gambar menghasilkan kuning 30, biru 42 pada pola ke-6.", [img(12)]),
  single(15, "Nilai x adalah ....", ["150°", "140°", "110°", "100°"], 3, "Sudut dalam yang berseberangan dengan sudut 110° adalah sudut pelurusnya, yaitu $180°-110°=70°$. Sudut luar segitiga $x$ sama dengan jumlah dua sudut dalam yang tidak berdekatan: $x=30°+70°=100°$.", [img(13)]),
  single(16, "Anggap jarak mendatar Mamat ke pohon adalah 8 m. Garis pandang Mamat ke puncak pohon panjangnya 17 m. Tinggi pohon adalah ....", ["12 m", "13 m", "15 m", "16 m"], 2, "Jarak mendatar, tinggi pohon, dan garis pandang membentuk segitiga siku-siku. Tinggi pohon $=\\sqrt{17^2-8^2}=\\sqrt{289-64}=\\sqrt{225}=15$ m, opsi C.", [img(14)]),
  single(17, "Luas karton yang tidak tertutup foto adalah ....", ["323 cm²", "332 cm²", "423 cm²", "432 cm²"], 3, "Foto dan karton sebangun; tentukan ukuran foto lalu kurangkan luasnya dari luas karton.", [img(15)]),
  single(18, "Luas minimal kertas manila yang diperlukan adalah ....", ["2.942,5 cm²", "2.842,5 cm²", "2.280 cm²", "1.980 cm²"], 0, "Jari-jari tabung 9 cm, jari-jari luar brim 17,5 cm, dan tinggi tabung 35 cm. Luas kertas $=2\\pi(9)(35)+\\pi(9^2)+\\pi(17,5^2-9^2)=936,25\\pi=2.942,5$ cm² dengan $\\pi=22/7$.", [img(16)]),
  single(19, "Bayangan akhir segitiga ABC adalah ....", ["A″(−10,−11); B″(−14,−4); C″(−7,−1)", "A″(−10,−5); B″(−14,−4); C″(−7,−1)", "A″(−5,−10); B″(−4,−14); C″(−1,−7)", "A″(−5,−11); B″(−4,−12); C″(−1,−7)"], 1, "Dari grafik, $A=(5,3)$, $B=(9,4)$, dan $C=(2,7)$. Refleksi sumbu Y menghasilkan $A'=(-5,3)$, $B'=(-9,4)$, $C'=(-2,7)$. Translasi $(-5,-8)$ memberi $A''=(-10,-5)$, $B''=(-14,-4)$, dan $C''=(-7,-1)$, yaitu opsi B.", [img(17)]),
  single(20, "Luas tanah sawah milik Pak Dadang adalah ....", ["156 m²", "150 m²", "132 m²", "84 m²"], 0, "Hitung luas bagian sawah Pak Dadang sebagai gabungan/selisih bangun pada denah.", [img(18)]),
  single(21, "Keliling bangun datar ABFGE adalah ....", ["72 cm", "76 cm", "80 cm", "84 cm"], 1, "Gunakan fakta EG=GC dan AE=FC untuk menentukan panjang sisi poligon.", [img(19)]),
  single(22, "Luas bangun datar di atas adalah ....", ["356 cm²", "378 cm²", "392 cm²", "412 cm²"], 2, "Uraikan bangun menjadi bangun datar yang ukurannya dapat dihitung dari gambar.", [img(20)]),
  single(23, "Panjang jalan lintasan di sekeliling taman tersebut adalah ....", ["3πr", "4πr", "5πr", "6πr"], 0, "Pusat tiap lingkaran terletak pada dua lingkaran lain, sehingga tiap lingkaran menyumbang busur luar 180° = πr. Total lintasan = 3πr.", [img(21)]),
  single(24, "Ketinggian air di balok besar adalah ....", ["1,5 cm", "2,25 cm", "2,75 cm", "3,25 cm"], 1, "Bak kecil beralas $6\\times6$ cm² dan tinggi airnya $\\frac34\\times20=15$ cm, jadi volume air $=6\\times6\\times15=540$ cm³. Luas alas bak besar $=24\\times10=240$ cm², sehingga tinggi air $=540\\div240=2,25$ cm.", [img(22)]),
  single(25, "Sebagai asumsi editorial, kolam berbentuk tabung dengan diameter 4,2 m dan kedalaman 1 m. Gunakan $\\pi=22/7$. Volume maksimal kolam ikan adalah ....", ["1.386 liter", "5.544 liter", "13.860 liter", "55.440 liter"], 2, "Jari-jari kolam $=4,2\\div2=2,1$ m. Volume tabung $=\\frac{22}{7}\\times2,1^2\\times1=13,86$ m³. Karena $1$ m³ $=1.000$ liter, volumenya $=13.860$ liter, opsi C.", [img(23)]),
  single(26, "Volume bangun gabungan limas dan kubus adalah .... Rusuk kubus 18 cm dan TP = 15 cm.", ["6.804 cm³", "7.046 cm³", "7.128 cm³", "7.452 cm³"], 2, "Titik O adalah pusat alas limas, sehingga $OP=18\\div2=9$ cm. Dari segitiga siku-siku TOP, $TO=\\sqrt{TP^2-OP^2}=\\sqrt{15^2-9^2}=12$ cm. Volume kubus $=18^3=5.832$ cm³; volume limas $=\\frac13(18^2)(12)=1.296$ cm³. Total $=5.832+1.296=7.128$ cm³, opsi C.", [img(24)]),
  single(27, "Volume pelampung pancingan tersebut adalah ....", ["1.215π mm³", "1.458π mm³", "1.701π mm³", "1.944π mm³"], 1, "Jari-jari 9 mm; tinggi kerucut = 45 − 9 = 36 mm. Volume = 1/3 π 9² 36 + 2/3 π 9³ = 972π + 486π = 1.458π mm³.", [img(25)]),
  tf(28, "Berdasarkan tabel APM di Provinsi DIY, nyatakan benar atau salah pernyataan berikut.", ["Kenaikan tertinggi terjadi pada tahun 2013–2014.", "APM jenjang SMP selalu meningkat dari tahun 2012 sampai 2018.", "APM SMP mengalami kenaikan 1,3% dari tahun 2017 sampai 2018."], [true, true, false], "Kenaikan 2012–2013 $=75,8-72,6=3,2$ poin; 2013–2014 $=82,2-75,8=6,4$ poin, terbesar. Nilai setelahnya naik berurutan: 82,9; 83,1; 83,3; 83,6. Kenaikan 2017–2018 hanya $83,6-83,3=0,3$ poin, bukan 1,3. Jadi Benar, Benar, Salah.", [img(26)]),
  single(29, "Kartu bernomor 1 sampai 30 diundi. Seorang murid mendapat doorprize jika nomor kartunya kelipatan 3 atau bilangan prima. Peluang seorang murid mendapat doorprize adalah ....", ["10/30", "19/30", "20/30", "21/30"], 1, "Ada 10 kelipatan 3 dan 10 bilangan prima dari 1 sampai 30. Keduanya beririsan pada nomor 3, jadi banyak nomor yang memenuhi $=10+10-1=19$. Peluangnya $\\frac{19}{30}$, opsi B.", [img(27)]),
  single(30, "Pada survei pertama, 36 dari 60 murid membawa bekal. Pada survei kedua, 30 dari 50 murid membawa bekal. Frekuensi relatif murid yang membawa bekal dari seluruh siswa yang disurvei adalah ....", ["0,59", "0,60", "0,61", "0,62"], 1, "Jumlah murid yang membawa bekal $=36+30=66$ dari total $60+50=110$ murid. Frekuensi relatif $=66\\div110=0,60$, opsi B.",),
];
