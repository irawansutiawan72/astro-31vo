import type { TkaPredictionQuestion } from "./prediksiMatematika2026";

const image = (number: number) =>
  [`/tka-prediksi-paket-6/q${String(number).padStart(2, "0")}-01.png`];

export const tkaPrediksiMatematika2026Paket6: TkaPredictionQuestion[] = [
  {
    kind: "multiple",
    number: 1,
    prompt:
      "Dimas berenang setiap 4 hari sekali dan berlatih bulu tangkis setiap 6 hari sekali. Ia melakukan kedua kegiatan pada hari yang sama untuk kedua kalinya pada tanggal 15 Maret 2027. Pilih semua jawaban yang benar.",
    options: [
      "Kedua kegiatan dilakukan bersamaan setiap 12 hari sekali.",
      "Kedua kegiatan dilakukan bersamaan pertama kali pada 3 Maret 2027.",
      "Selama Maret 2027, Dimas berenang 7 kali.",
      "Selama April 2027, Dimas berlatih bulu tangkis 5 kali.",
    ],
    answers: [0, 1, 3],
    explanation:
      "KPK 4 dan 6 adalah 12. Jika pertemuan kedua 15 Maret, pertemuan pertama 3 Maret. Jadwal renang pada Maret berjumlah 8 kali, sedangkan jadwal bulu tangkis pada April berjumlah 5 kali.",
  },
  {
    kind: "true-false",
    number: 2,
    prompt:
      "Lampu merah berkedip setiap 30 detik, lampu hijau setiap 45 detik, dan lampu biru setiap 60 detik. Ketiganya berkedip bersamaan untuk pertama kali pukul 08.15 WIB. Tentukan Benar atau Salah.",
    statements: [
      "Ketiga lampu berkedip bersamaan setiap 3 menit.",
      "Ketiga lampu berkedip bersamaan untuk ke-11 kalinya pukul 08.45 WIB.",
      "Dari pukul 08.15 sampai 08.30 WIB (termasuk keduanya), lampu hijau berkedip 20 kali.",
    ],
    answers: [true, true, false],
    explanation:
      "KPK 30, 45, dan 60 detik adalah 180 detik. Kejadian pertama pukul 08.15 dihitung sebagai kali pertama, sehingga kali ke-11 terjadi 30 menit kemudian. Lampu hijau berkedip 21 kali dalam interval 15 menit jika kedua ujung dihitung.",
  },
  {
    kind: "single",
    number: 3,
    prompt:
      "Ibu Sari memiliki 24 buku dan 36 pulpen. Semuanya dibagikan ke dalam paket sebanyak mungkin dengan isi setiap paket sama. Isi setiap paket adalah …",
    options: [
      "2 buku dan 2 pulpen",
      "2 buku dan 3 pulpen",
      "3 buku dan 4 pulpen",
      "4 buku dan 6 pulpen",
    ],
    answer: 1,
    explanation:
      "Paket terbanyak adalah FPB(24,36)=12. Setiap paket berisi 24÷12=2 buku dan 36÷12=3 pulpen.",
  },
  {
    kind: "single",
    number: 4,
    prompt:
      "Dalam lomba matematika ada 40 soal. Jawaban benar bernilai 4, salah bernilai −1, dan tidak dijawab bernilai 0. Nadia menjawab benar 31 soal dan salah 6 soal. Skor Nadia adalah …",
    options: ["112", "115", "118", "124"],
    answer: 2,
    explanation:
      "Nilai jawaban benar 31×4=124, sedangkan jawaban salah mengurangi 6 poin. Skor Nadia adalah 124−6=118.",
  },
  {
    kind: "multiple",
    number: 5,
    prompt:
      "Toko Mekar membeli jaket seharga Rp160.000,00 dan memasang label harga Rp250.000,00. Pilih semua jawaban yang benar.",
    options: [
      "Dengan diskon 20%, harga jual jaket Rp200.000,00.",
      "Dengan diskon 20%, toko untung 25%.",
      "Dengan diskon 30%, toko mengalami kerugian.",
      "Penjualan 10 jaket berdiskon 20% menghasilkan Rp2.000.000,00.",
    ],
    answers: [0, 1, 3],
    explanation:
      "Harga setelah diskon 20% ialah Rp200.000,00, sehingga untung Rp40.000,00 atau 25% dari modal. Diskon 30% memberi harga Rp175.000,00, masih di atas modal. Sepuluh jaket menghasilkan Rp2.000.000,00.",
  },
  {
    kind: "multiple",
    number: 6,
    prompt:
      "Aula memiliki 20 baris kursi. Baris pertama berisi 14 kursi dan setiap baris berikutnya bertambah 3 kursi. Harga tiket Rp50.000,00 per orang. Pilih semua jawaban yang benar.",
    options: [
      "Baris ke-10 berisi 41 kursi.",
      "Kapasitas aula adalah 850 kursi.",
      "Jika 40% kursi terjual, pendapatannya Rp18.000.000,00.",
      "Rombongan 30 siswa dapat duduk sebaris di baris ke-7 yang masih kosong.",
    ],
    answers: [0, 1, 3],
    explanation:
      "Baris ke-10 berisi 14+9×3=41 kursi. Jumlah 20 baris adalah 20/2×(14+71)=850 kursi. Sebanyak 40% adalah 340 tiket atau Rp17.000.000,00. Baris ke-7 memiliki 32 kursi.",
  },
  {
    kind: "true-false",
    number: 7,
    prompt:
      "Mula-mula terdapat 20 bakteri. Banyaknya menjadi dua kali lipat setiap 15 menit. Tentukan Benar atau Salah.",
    statements: [
      "Setelah 1 jam terdapat 320 bakteri.",
      "Banyak bakteri menjadi 2.560 tepat setelah 105 menit.",
      "Jika tepat setelah 90 menit 25% bakteri mati, sisanya lebih dari 1.000.",
    ],
    answers: [true, true, false],
    explanation:
      "Dalam 60 menit terjadi 4 kali pelipatan, jadi ada 20×2⁴=320 bakteri. Dalam 105 menit terjadi 7 pelipatan, menghasilkan 2.560. Dalam 90 menit ada 1.280 bakteri; setelah 25% mati tersisa 960.",
  },
  {
    kind: "multiple",
    number: 8,
    prompt:
      "Sₙ adalah jumlah n suku pertama deret aritmetika dengan S₆=90 dan S₁₀=230. Pilih semua jawaban yang benar.",
    options: [
      "Beda barisan tersebut adalah 4.",
      "Rumus suku ke-n adalah Uₙ=4n+1.",
      "Suku ke-10 adalah 45.",
      "Rumus jumlah n suku pertama adalah 2n²+3n.",
    ],
    answers: [0, 1, 3],
    explanation:
      "Dari S₆ dan S₁₀ diperoleh suku pertama 5 dan beda 4. Maka Uₙ=5+(n−1)4=4n+1, U₁₀=41, dan Sₙ=n(2n+3)=2n²+3n.",
  },
  {
    kind: "true-false",
    number: 9,
    prompt:
      "Seorang tukang menyusun tangga dari balok seperti pada gambar. Tinggi satu balok 20 cm dan harganya Rp40.000,00. Tentukan Benar atau Salah.",
    statements: [
      "Tangga dengan 10 anak tangga memerlukan 55 balok.",
      "Tinggi tangga yang tersusun dari 36 balok adalah 1,8 meter.",
      "Biaya balok untuk 10 anak tangga adalah Rp2.200.000,00.",
    ],
    answers: [true, false, true],
    explanation:
      "Tangga 10 tingkat memakai 1+2+…+10=55 balok. Sebanyak 36 balok membentuk 8 tingkat karena 1+…+8=36, sehingga tingginya 8×20=160 cm. Biaya 55 balok adalah Rp2.200.000,00.",
    images: image(9),
  },
  {
    kind: "single",
    number: 10,
    prompt:
      "Pada gambar, ∠KOL=(3x−15)° dan ∠MON=(x+45)°. Nilai x adalah …",
    options: ["20", "30", "35", "45"],
    answer: 1,
    explanation:
      "∠KOL dan ∠MON adalah sudut bertolak belakang, jadi 3x−15=x+45. Maka 2x=60 dan x=30.",
    images: image(10),
  },
  {
    kind: "multiple",
    number: 11,
    prompt:
      "Pada gambar, garis AF sejajar dengan garis BE. Pilih semua jawaban yang benar.",
    options: [
      "Nilai x adalah 20.",
      "Nilai y adalah 65.",
      "∠ECD+∠AHG=130°.",
      "Pelurus ∠AHC besarnya 115°.",
    ],
    answers: [0, 1, 2],
    explanation:
      "Sudut berpelurus di H memberi 115°+(3x+5)°=180°, sehingga x=20. Sudut sehadap memberi y=65°. ∠ECD dan ∠AHG masing-masing 65°, jadi jumlahnya 130°. ∠AHC=115°, maka pelurusnya 65°, bukan 115°.",
    images: image(11),
  },
  {
    kind: "true-false",
    number: 12,
    prompt:
      "Rani berada di puncak gedung setinggi 24 m. Mobil A dan B diparkir pada satu garis lurus di sisi gedung yang sama. Jarak Rani ke mobil A 40 m dan ke mobil B 26 m. Tentukan Benar atau Salah.",
    statements: [
      "Jarak kaki gedung ke mobil B adalah 10 m.",
      "Jarak kaki gedung ke mobil A adalah 32 m.",
      "Jarak antara kedua mobil adalah 24 m.",
    ],
    answers: [true, true, false],
    explanation:
      "Jarak mendatar ke B adalah √(26²−24²)=10 m dan ke A adalah √(40²−24²)=32 m. Jarak kedua mobil 32−10=22 m.",
    images: image(12),
  },
  {
    kind: "multiple",
    number: 13,
    prompt:
      "Pada bangun ABDC, sudut BAC dan sudut BCD siku-siku. Pilih semua jawaban yang benar.",
    options: [
      "Panjang BC adalah 10 cm.",
      "Panjang CD adalah 24 cm.",
      "Keliling ABDC adalah 64 cm.",
      "Luas ABDC adalah 150 cm².",
    ],
    answers: [0, 1, 2],
    explanation:
      "Pada segitiga ABC, BC=√(8²+6²)=10 cm. Pada segitiga BCD, CD=√(26²−10²)=24 cm. Kelilingnya 8+26+24+6=64 cm. Luas gabungan 24+120=144 cm².",
    images: image(13),
  },
  {
    kind: "single",
    number: 14,
    prompt:
      "Segitiga ABC siku-siku di B dengan AB=12 cm, AC=(x+4) cm, dan BC=(x−4) cm. Keliling segitiga ABC adalah …",
    options: ["24 cm", "30 cm", "36 cm", "40 cm"],
    answer: 1,
    explanation:
      "Gunakan 12²+(x−4)²=(x+4)², sehingga x=9. Sisi-sisinya 12 cm, 5 cm, dan 13 cm; kelilingnya 30 cm.",
  },
  {
    kind: "single",
    number: 15,
    prompt:
      "Pada gambar, segitiga PQR siku-siku di P dan PS tegak lurus QR. Jika QS=18 cm dan SR=32 cm, selisih panjang PR dan PQ adalah …",
    options: ["6 cm", "8 cm", "10 cm", "14 cm"],
    answer: 2,
    explanation:
      "QR=18+32=50 cm. Teorema tinggi pada segitiga siku-siku memberi PQ²=QS×QR=900 dan PR²=SR×QR=1.600. Jadi PQ=30 cm, PR=40 cm, dan selisihnya 10 cm.",
    images: image(15),
  },
  {
    kind: "single",
    number: 16,
    prompt:
      "Sebuah foto ditempel pada karton 30 cm × 40 cm. Sisa karton di kiri, kanan, dan atas foto selebar 3 cm. Jika foto dan karton sebangun, luas karton yang tidak tertutup foto adalah …",
    options: ["336 cm²", "432 cm²", "468 cm²", "768 cm²"],
    answer: 1,
    explanation:
      "Lebar foto 30−3−3=24 cm. Karena sebangun dengan karton 30×40, tinggi foto 32 cm. Luas yang tidak tertutup =30×40−24×32=432 cm².",
    images: image(16),
  },
  {
    kind: "multiple",
    number: 17,
    prompt:
      "Lukisan PQRS ditempel pada karton ABCD berukuran 60 cm × 90 cm. Lukisan dan karton sebangun, dengan sisa karton di kiri, kanan, dan atas 5 cm. Pilih semua jawaban yang benar.",
    options: [
      "Panjang SR adalah 50 cm.",
      "Nilai x adalah 10 cm.",
      "Luas lukisan 3.750 cm².",
      "Luas persegi panjang selebar karton di bawah lukisan adalah 500 cm².",
    ],
    answers: [0, 1, 2],
    explanation:
      "Lebar lukisan SR=60−5−5=50 cm. Perbandingan lukisan sama dengan 60:90=2:3, sehingga tingginya 75 cm. Maka x=90−5−75=10 cm dan luasnya 50×75=3.750 cm². Area di bawahnya 60×10=600 cm².",
    images: image(17),
  },
  {
    kind: "single",
    number: 18,
    prompt:
      "Titik A(a,3) didilatasi dengan pusat (1,1) dan faktor skala 2, lalu dicerminkan terhadap garis x=4 sehingga bayangannya A″(3,b). Nilai a+b adalah …",
    options: ["6", "7", "8", "9"],
    answer: 2,
    explanation:
      "Hasil dilatasi adalah (2a−1,5). Pencerminan terhadap x=4 mengubah absis menjadi 8−(2a−1)=9−2a. Samakan dengan absis bayangan 3, maka a=3 dan b=5; a+b=8.",
  },
  {
    kind: "true-false",
    number: 19,
    prompt:
      "Perhatikan segitiga PQR pada bidang koordinat dengan P(1,1), Q(4,1), dan R(4,3). Tentukan Benar atau Salah.",
    statements: [
      "Translasi (−5,2) membawa P ke (−4,3).",
      "Pencerminan R terhadap sumbu-X menghasilkan (4,−3).",
      "Rotasi Q sejauh 90° berlawanan arah jarum jam berpusat di O menghasilkan (1,−4).",
    ],
    answers: [true, true, false],
    explanation:
      "P+(−5,2)=(−4,3). Refleksi sumbu-X mengubah (4,3) menjadi (4,−3). Rotasi 90° berlawanan arah jarum jam mengubah (x,y) menjadi (−y,x), sehingga Q menjadi (−1,4).",
    images: image(19),
  },
  {
    kind: "single",
    number: 20,
    prompt:
      "Pak Budi lebih tua 4 tahun daripada Bu Wati. Tiga tahun lalu jumlah umur mereka 70 tahun. Umur Bu Wati 6 tahun yang akan datang adalah …",
    options: ["39 tahun", "42 tahun", "46 tahun", "49 tahun"],
    answer: 1,
    explanation:
      "Jumlah umur mereka sekarang 70+6=76 tahun. Jika umur Bu Wati w, umur Pak Budi w+4, maka 2w+4=76 dan w=36. Enam tahun lagi Bu Wati berumur 42 tahun.",
  },
  {
    kind: "single",
    number: 21,
    prompt:
      "Harga 2 buku dan 3 pensil Rp19.000,00. Harga 4 buku dan 1 pensil Rp23.000,00. Harga 5 buku dan 4 pensil adalah …",
    options: ["Rp32.000,00", "Rp35.000,00", "Rp37.000,00", "Rp40.000,00"],
    answer: 2,
    explanation:
      "Misalkan harga buku b dan pensil p dalam ribuan rupiah. Dari 2b+3p=19 dan 4b+p=23 didapat b=5 dan p=3. Jadi 5b+4p=37 ribu rupiah.",
  },
  {
    kind: "true-false",
    number: 22,
    prompt:
      "Pada grafik, garis g tegak lurus dengan garis ℓ. Tentukan Benar atau Salah.",
    statements: [
      "Persamaan garis ℓ adalah 4x+3y=24.",
      "Gradien garis ℓ adalah −4/3.",
      "Gradien garis g adalah 4/3.",
    ],
    answers: [true, true, false],
    explanation:
      "Garis ℓ melalui (0,8) dan (6,0), sehingga gradiennya −8/6=−4/3 dan persamaannya 4x+3y=24. Gradien garis yang tegak lurus adalah 3/4.",
    images: image(22),
  },
  {
    kind: "single",
    number: 23,
    prompt:
      "Diketahui f(x)=x²+2x−1 dan g(x)=3x+1. Nilai (f·g)(3) adalah …",
    options: ["24", "120", "140", "160"],
    answer: 2,
    explanation:
      "f(3)=3²+2(3)−1=14 dan g(3)=3(3)+1=10. Maka (f·g)(3)=f(3)×g(3)=140.",
  },
  {
    kind: "true-false",
    number: 24,
    prompt:
      "Pak Joko memelihara 12 kelinci yang menghabiskan 8,4 kg pakan per minggu. Kemudian 4 kelinci dijual. Setiap kelinci makan sama banyak. Tentukan Benar atau Salah.",
    statements: [
      "Seekor kelinci menghabiskan 100 gram pakan per hari.",
      "Kelinci yang tersisa memerlukan 5,6 kg pakan per minggu.",
      "Stok 24 kg cukup untuk kelinci yang tersisa selama 28 hari.",
    ],
    answers: [true, true, true],
    explanation:
      "Konsumsi per kelinci per hari =8,4÷12÷7=0,1 kg. Delapan kelinci memerlukan 5,6 kg per minggu atau 0,8 kg per hari. Stok 24 kg bertahan 30 hari, jadi cukup untuk 28 hari.",
  },
  {
    kind: "single",
    number: 25,
    prompt:
      "Sebuah pagar dapat diselesaikan 15 pekerja dalam 24 hari. Agar selesai dalam 18 hari dengan kemampuan kerja yang sama, tambahan pekerja yang diperlukan adalah …",
    options: ["5 orang", "6 orang", "8 orang", "20 orang"],
    answer: 0,
    explanation:
      "Total pekerjaan 15×24=360 hari-orang. Agar selesai dalam 18 hari diperlukan 360÷18=20 pekerja, jadi tambahan pekerja adalah 20−15=5 orang.",
  },
  {
    kind: "multiple",
    number: 26,
    prompt:
      "Diagram menunjukkan cara siswa SMP Nusantara berangkat ke sekolah. Diketahui 120 siswa berjalan kaki. Pilih semua jawaban yang benar.",
    options: [
      "Jumlah seluruh siswa 400 orang.",
      "Siswa yang diantar motor 80 orang.",
      "Persentase siswa yang diantar mobil 10%.",
      "Siswa yang naik angkot 75 orang.",
    ],
    answers: [0, 1, 2],
    explanation:
      "120 siswa adalah 30%, sehingga jumlah seluruh siswa 400. Pengguna motor 20%×400=80 dan mobil 10%×400=40. Pengguna angkot 15%×400=60, bukan 75.",
    images: image(26),
  },
  {
    kind: "multiple",
    number: 27,
    prompt:
      "Roda putar terbagi menjadi 8 juring sama besar. Dalam 40 kali putaran, jarum berhenti di warna merah 18 kali. Pilih semua jawaban yang benar.",
    options: [
      "Peluang teoretis jarum berhenti di merah adalah 3/8.",
      "Peluang jarum berhenti di biru atau hijau adalah 3/8.",
      "Dalam 80 putaran, frekuensi harapan warna kuning 20 kali.",
      "Frekuensi relatif merah pada percobaan tersebut 0,375.",
    ],
    answers: [0, 1, 2],
    explanation:
      "Tiga dari delapan juring berwarna merah; dua biru ditambah satu hijau juga tiga juring. Kuning menempati dua juring, sehingga frekuensi harapannya 80×2/8=20. Frekuensi relatif merah ialah 18/40=0,45.",
    images: image(27),
  },
  {
    kind: "true-false",
    number: 28,
    prompt:
      "Diagram menunjukkan nilai ulangan matematika 40 siswa. Tentukan Benar atau Salah.",
    statements: [
      "Median data tersebut adalah 6.",
      "Modus data tersebut adalah 6.",
      "Jangkauan data tersebut adalah 6.",
    ],
    answers: [true, true, false],
    explanation:
      "Dari jumlah frekuensi diperoleh x=5. Nilai 6 memiliki frekuensi terbesar, yaitu 12, dan data tengah ke-20 serta ke-21 juga bernilai 6. Jangkauan adalah 9−4=5, bukan 6.",
    images: image(28),
  },
  {
    kind: "multiple",
    number: 29,
    prompt:
      "Perhatikan jaring-jaring kubus berikut. Panjang setiap rusuknya 6 cm. Pilih semua jawaban yang benar.",
    options: [
      "Sisi A berhadapan dengan sisi C.",
      "Sisi E berhadapan dengan sisi F.",
      "Luas permukaan kubus 216 cm².",
      "Keliling jaring-jaring tersebut 72 cm.",
    ],
    answers: [0, 1, 2],
    explanation:
      "Saat dilipat, pasangan sisi berhadapan adalah A–C, B–D, dan E–F. Luas permukaan 6×6²=216 cm². Jaring-jaring memiliki 14 sisi luar sepanjang rusuk, sehingga kelilingnya 14×6=84 cm.",
    images: image(29),
  },
  {
    kind: "multiple",
    number: 30,
    prompt:
      "Perhatikan denah rumah yang digambar dengan skala 1:100. Pilih semua jawaban yang benar.",
    options: [
      "Luas lahan sebenarnya 80 m².",
      "Total luas kedua kamar tidur 24 m².",
      "Luas teras sebenarnya 5 m².",
      "Ukuran carport sebenarnya 3 m × 3 m.",
    ],
    answers: [0, 1, 2],
    explanation:
      "Skala 1:100 berarti 1 cm pada denah mewakili 1 m sebenarnya. Lahan 8×10=80 m², kedua kamar masing-masing 4×3=12 m², dan teras 5×1=5 m². Carport berukuran 3×2 m, bukan 3×3 m.",
    images: image(30),
  },
];
