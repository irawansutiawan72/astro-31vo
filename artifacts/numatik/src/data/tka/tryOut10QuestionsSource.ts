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
  multiple(1, "Setiap pengambilan bola dikalikan skor warnanya, kemudian hasilnya dijumlahkan. Manakah pernyataan yang benar?", ["Kelompok 4 memperoleh skor akhir paling rendah.", "Selisih skor kelompok 2 dan kelompok 4 adalah 7.", "Kelompok 3 memperoleh skor akhir paling tinggi.", "Skor akhir kelompok 1 adalah 14."], [0, 2], "Kelompok 1 = 13, kelompok 2 = 14, kelompok 3 = 17, dan kelompok 4 = 10."),
  single(2, "Berdasarkan gambar tersebut, harga akhir yang harus dibayar adalah ....", ["Rp140.000,00", "Rp160.000,00", "Rp175.000,00", "Rp185.000,00"], 0, "Potongan bertingkat diterapkan pada harga Rp250.000,00.", [img(1)]),
  single(3, "Apabila diketahui berat bola besi 7 kg dan diameter 14 cm, massa jenis bola besi tersebut adalah ....", ["4,8 × 10⁻³ kg/m³", "2,4 × 10⁻³ kg/m³", "4,8 × 10⁻⁹ kg/m³", "2,4 × 10⁻⁹ kg/m³"], 0, "Perlu dicatat: satuan/pilihan pada dokumen sumber tampaknya tidak konsisten dengan hasil perhitungan massa jenis bola.", [img(2)]),
  single(4, "Apabila Conan akan bermain ke rumah Nobita, jarak yang ditempuh adalah .... (√2 = 1,414; √3 = 1,732; √5 = 2,236)", ["4,00 km", "5,60 km", "6,92 km", "8,96 km"], 3, "Rute yang ditunjukkan dapat dihitung dengan teorema Pythagoras.", [img(3)]),
  tf(5, "Berdasarkan denah rumah di atas, nyatakan benar atau salah pernyataan berikut.", ["Ukuran rumah tersebut adalah 7 m × 10,5 m.", "Luas dapur setelah diperluas open kitchen adalah 6 m².", "Luas teras rumah tersebut adalah 7,5 m²."], [true, false, true], "Periksa dimensi denah terhadap skala 1:100.", [img(4)]),
  single(6, "Jarak yang ditempuh mobil selama 6 jam adalah ....", ["230 km", "235 km", "240 km", "250 km"], 2, "Nilai pada grafik pada waktu 6 jam dibaca pada sumbu jarak.", [img(5)]),
  single(7, "Sawah Paman berbentuk persegi panjang dengan panjang 12 meter lebihnya dari lebar. Kelilingnya 88 meter. Luas sawah Paman adalah ....", ["384 m²", "448 m²", "484 m²", "896 m²"], 1, "Misalkan lebar x, panjang x+12, sehingga 2(x+x+12)=88.", ["/tka-math-2225/soal-7.png"]),
  single(8, "Selesaian pertidaksamaan -7x + 3 ≤ 28 ditunjukkan oleh garis bilangan ....", ["", "", "", ""], 2, "−7x ≤ 25, sehingga x ≥ −25/7; arah pertidaksamaan dibalik.", undefined, ["/tka-math-2225/image6.png", "/tka-math-2225/image7.png", "/tka-math-2225/image8.png", "/tka-math-2225/image9.png"]),
  single(9, "Diketahui 3a + 2b = 16 dan 2a + b = 9. Nilai 2a − b adalah ....", ["−3", "−1", "1", "3"], 1, "Dari 2a+b=9 diperoleh b=9−2a; substitusi menghasilkan a=2 dan b=5."),
  multiple(10, "Tentukan pernyataan yang benar.", ["Panjang tiang pertama adalah 9 meter.", "Panjang tiang kedua adalah 4 meter.", "Bagian tertanam tiang pertama adalah 2 meter.", "Bagian tertanam tiang kedua adalah 0,5 meter."], [0, 1, 2, 3], "Bagian tertanam dan tampak di atas tanah harus memenuhi rasio pada gambar serta jumlah 2,5 m.", [img(10)]),
  single(11, "Bentuk sederhana dari 5(2a+3b)−4(a−b) adalah ....", ["6a + 19b", "6a + 7b", "6a + 11b", "14a + 11b"], 0, "Distribusikan kedua faktor, lalu gabungkan suku sejenis."),
  multiple(12, "Fungsi f memetakan x anggota A ke y anggota B. Manakah pernyataan yang benar?", ["Nilai a+b = −1", "Rumus f(x)=4x−3", "f(3x+2)=12x+5", "Nilai p=6"], [1, 2], "Dari pasangan 3→9 dan 4→13 diperoleh gradien 4 dan f(x)=4x−3.", [img(11)]),
  single(13, "Rifky lahir 72 hari yang lalu. Jika hari ini Minggu Kliwon, weton Rifky adalah ....", ["Minggu Kliwon", "Sabtu Wage", "Jumat Pon", "Selasa Pahing"], 2, "Satu siklus gabungan weton adalah 35 hari; hitung perpindahan yang sesuai dari hari ini.", [img(11).replace("image11", "image11")]),
  multiple(14, "Berdasarkan pola pada gambar, pernyataan yang sesuai adalah ....", ["Banyak persegi kuning pola ke-6 adalah 30", "Banyak persegi biru pola ke-6 adalah 42", "Selisih persegi kuning dan biru pola ke-6 adalah 12", "Jumlah persegi kuning dan biru pola ke-6 adalah 72"], [0, 1, 2, 3], "Pola pada gambar menghasilkan kuning 30, biru 42 pada pola ke-6.", [img(12)]),
  single(15, "Nilai x adalah ....", ["150°", "140°", "110°", "100°"], 3, "Gunakan hubungan sudut pada garis sejajar dan sudut berpelurus.", [img(13)]),
  single(16, "Tinggi pohon adalah ....", ["12 m", "13 m", "15 m", "16 m"], 2, "Gunakan kesebangunan segitiga yang dibentuk oleh pengamat dan pohon.", [img(14)]),
  single(17, "Luas karton yang tidak tertutup foto adalah ....", ["323 cm²", "332 cm²", "423 cm²", "432 cm²"], 3, "Foto dan karton sebangun; tentukan ukuran foto lalu kurangkan luasnya dari luas karton.", [img(15)]),
  single(18, "Luas minimal kertas manila yang diperlukan adalah ....", ["2.942,5 cm²", "2.842,5 cm²", "2.280 cm²", "1.980 cm²"], 0, "Jumlahkan luas permukaan tabung/celah dan lingkaran brim sesuai bangun pada gambar.", [img(16)]),
  single(19, "Bayangan akhir segitiga ABC adalah ....", ["A″(−10,−11); B″(−14,−4); C″(−7,−1)", "A″(−10,−5); B″(−14,−4); C″(−7,−1)", "A″(−5,−10); B″(−4,−14); C″(−1,−7)", "A″(−5,−11); B″(−4,−12); C″(−1,−7)"], 1, "Cerminkan terhadap sumbu Y, kemudian terapkan translasi (−5,−8).", [img(17)]),
  single(20, "Luas tanah sawah milik Pak Dadang adalah ....", ["156 m²", "150 m²", "132 m²", "84 m²"], 0, "Hitung luas bagian sawah Pak Dadang sebagai gabungan/selisih bangun pada denah.", [img(18)]),
  single(21, "Keliling bangun datar ABFGE adalah ....", ["72 cm", "76 cm", "80 cm", "84 cm"], 1, "Gunakan fakta EG=GC dan AE=FC untuk menentukan panjang sisi poligon.", [img(19)]),
  single(22, "Luas bangun datar di atas adalah ....", ["356 cm²", "378 cm²", "392 cm²", "412 cm²"], 2, "Uraikan bangun menjadi bangun datar yang ukurannya dapat dihitung dari gambar.", [img(20)]),
  single(23, "Panjang jalan lintasan di sekeliling taman tersebut adalah ....", ["3πr", "4πr", "5πr", "6πr"], 1, "Tentukan banyak busur lingkaran luar yang membentuk lintasan taman.", [img(21)]),
  single(24, "Ketinggian air di balok besar adalah ....", ["1,5 cm", "2,25 cm", "2,75 cm", "3,25 cm"], 1, "Volume air dipertahankan saat dipindahkan: volume awal dibagi luas alas balok besar.", [img(22)]),
  single(25, "Volume maksimal sebuah kolam ikan adalah ....", ["1.386 liter", "5.544 liter", "13.860 liter", "55.440 liter"], 2, "Hitung volume tabung, ubah m³ menjadi liter, lalu bandingkan pilihan.", [img(23)]),
  single(26, "Volume bangun gabungan limas dan kubus adalah ....", ["6.804 cm³", "7.046 cm³", "7.128 cm³", "7.452 cm³"], 2, "Jumlahkan volume kubus dengan volume limas.", [img(24)]),
  single(27, "Volume pelampung pancingan tersebut adalah ....", ["1.215π mm³", "1.458π mm³", "1.701π mm³", "1.944π mm³"], 3, "Uraikan pelampung menjadi gabungan bangun putar pada gambar.", [img(25)]),
  tf(28, "Berdasarkan tabel APM di Provinsi DIY, nyatakan benar atau salah pernyataan berikut.", ["Kenaikan tertinggi terjadi pada tahun 2013–2014.", "APM jenjang SMP selalu meningkat dari tahun 2012 sampai 2018.", "APM SMP mengalami kenaikan 1,3% dari tahun 2017 sampai 2018."], [true, true, false], "Bandingkan selisih tiap tahun pada tabel APM.", [img(26)]),
  single(29, "Peluang seorang murid mendapat doorprize adalah ....", ["10/30", "19/30", "20/30", "21/30"], 1, "Gunakan gabungan kelipatan 3 dan bilangan prima pada 1 sampai 30.", [img(27)]),
  single(30, "Frekuensi relatif murid yang membawa bekal dari seluruh siswa yang disurvei adalah ....", ["0,59", "0,60", "0,61", "0,62"], 1, "Proporsi membawa bekal diperkirakan sama pada kedua kelompok survei.",),
];
