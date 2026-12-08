import type { TkaPredictionDiscussion } from "./prediksiMatematika2026Paket2Pembahasan";

export const tkaPrediksiMatematika2026Paket6Pembahasan: Record<
  number,
  TkaPredictionDiscussion
> = {
  1: {
    concept: "Skor total merupakan jumlah poin jawaban dan bonus streak.",
    trick:
      "Hitung poin benar, salah, dan bonus secara terpisah; jawaban kosong bernilai nol.",
    steps: [
      "Pilihan 1: 13 × 5 − 3 × 2 = 59, jadi belum tuntas.",
      "Pilihan 2: 12 × 5 − 4 × 2 + 2 × 4 = 60.",
      "Pilihan 3: 12 × 5 = 60.",
      "Pilihan 4: 11 × 5 + 2 × 4 = 63.",
      "Kombinasi yang mencapai minimal 60 poin adalah 2, 3, dan 4.",
    ],
  },
  2: {
    concept: "Kebutuhan bahan resep berbanding lurus dengan jumlah loyang.",
    trick:
      "Kalikan setiap bahan resep dengan empat, lalu bandingkan dengan persediaan.",
    steps: [
      "Vanili: 4 × 1/3 = 4/3 = 1 1/3 sdt.",
      "Tepung: 4 × 125 = 500 g. Persediaan 250 g, jadi perlu tambahan 250 g atau 1/4 kg.",
      "Gula: 4 × 150 = 600 g. Sisa gula = 750 − 600 = 150 g.",
      "Urutan pernyataan: Benar, Benar, Salah.",
    ],
  },
  3: {
    concept: "Faktor persekutuan harus membagi habis ketiga bilangan.",
    trick:
      "Faktorkan bilangan-bilangan terlebih dahulu, lalu ambil pangkat prima terkecil.",
    steps: [
      "168 = 2³ × 3 × 7.",
      "420 = 2² × 3 × 5 × 7.",
      "588 = 2² × 3 × 7².",
      "FPB = 2² × 3 × 7. Pilihan 2×7, 2²×3, dan 2²×3×7 semuanya membagi FPB.",
    ],
  },
  4: {
    concept:
      "Skala adalah perbandingan jarak pada peta dengan jarak sebenarnya dalam satuan yang sama.",
    trick: "Cari jarak sebenarnya untuk setiap satu sentimeter peta.",
    steps: [
      "9 cm pada peta mewakili 27 km, sehingga 1 cm mewakili 3 km.",
      "3 km = 300.000 cm, jadi skalanya 1 : 300.000.",
      "Jarak Mekarsari–Pasirwangi = 8 × 3 = 24 km.",
      "18 km pada kenyataan setara 18 ÷ 3 = 6 cm pada peta.",
      "Selisih 27 km dan 24 km adalah 3 km, bukan 6 km.",
    ],
  },
  5: {
    concept:
      "Kebutuhan pakan untuk waktu yang sama berbanding lurus dengan jumlah ayam.",
    trick: "Gunakan perbandingan jumlah ayam baru terhadap jumlah awal.",
    steps: [
      "Jumlah ayam setelah bertambah = 1.800 + 600 = 2.400.",
      "Faktor kenaikan kebutuhan = 2.400/1.800 = 4/3.",
      "Pakan yang dibutuhkan = 45 × 4/3 = 60 ton.",
    ],
  },
  6: {
    concept: "Untuk jarak tetap, jarak = kecepatan × waktu.",
    trick:
      "Kalikan kecepatan dan waktu pada titik grafik untuk memperoleh jarak bersama.",
    steps: [
      "A: 60 × 2 = 120 km; B: 40 × 3 = 120 km.",
      "C: 30 × 4 = 120 km; D: 24 × 5 = 120 km; E: 20 × 6 = 120 km.",
      "A menempuh perjalanan lebih cepat daripada E, jadi waktunya tidak lebih lama.",
      "Selisih waktu B dan E = 6 − 3 = 3 jam.",
      "Rasio kecepatan A:D = 60:24 = 5:2. Pernyataan benar adalah 1, 3, dan 4.",
    ],
  },
  7: {
    concept:
      "Pangkat dengan basis sama dikalikan dengan menjumlahkan pangkat dan dibagi dengan mengurangkan pangkat.",
    trick:
      "Ubah jumlah tiga suku di pembilang menjadi 3 × 3⁵ sebelum menyederhanakan.",
    steps: [
      "Pembilang = 3⁵ + 3⁵ + 3⁵ = 3 × 3⁵ = 3⁶.",
      "Penyebut = 3⁰ × 3¹ × 3² = 3³.",
      "Hasil = 3⁶/3³ = 3³ = 27.",
      "Langkah siswa 1 dan 4 sama-sama memperoleh 27 dengan cara yang benar.",
    ],
  },
  8: {
    concept: "Tiga bilangan ganjil berurutan berbeda dua satuan.",
    trick:
      "Nyatakan bilangan terbesar sebagai x; dua bilangan sebelumnya x−2 dan x−4.",
    steps: [
      "Susun persamaan: (x − 4) + (x − 2) + x = 171.",
      "3x − 6 = 171, sehingga 3x = 177.",
      "x = 59, jadi nomor ganjil terbesar adalah 59.",
    ],
  },
  9: {
    concept:
      "Dua jenis tarif yang belum diketahui dapat dimodelkan dengan SPLDV.",
    trick:
      "Selesaikan sistem untuk mendapatkan tarif per jam, lalu uji setiap pernyataan.",
    steps: [
      "Modelnya 3x + y = 11.000 dan x + 2y = 12.000.",
      "Dari persamaan pertama y = 11.000 − 3x.",
      "Substitusi memberi x + 22.000 − 6x = 12.000, sehingga x = 2.000 dan y = 5.000.",
      "Selisih tarif = 5.000 − 2.000 = Rp3.000.",
      "Biaya dua jam masing-masing = 2(2.000) + 2(5.000) = Rp14.000. Pernyataan benar 1, 3, dan 4.",
    ],
  },
  10: {
    concept:
      "Luas persegi panjang adalah panjang kali lebar; luas bagian dalam dapat diperoleh dari selisih luas.",
    trick:
      "Gunakan sisi-sisi penuh, kemudian kurangi panjang segmen yang diketahui untuk menentukan ukuran persegi panjang kecil.",
    steps: [
      "Luas ABCD = (5x + 4)(3x + 2) = 15x² + 22x + 8.",
      "DG = DC − GC = (5x + 4) − (3x + 3) = 2x + 1.",
      "DE = AD − AE = (3x + 2) − (2x + 3) = x − 1.",
      "Luas EFGD = (2x + 1)(x − 1) = 2x² − x − 1.",
      "Luas diarsir = luas ABCD − luas EFGD = 13x² + 23x + 9, bukan 13x² + 21x + 9.",
      "Keliling ABCD = 2[(5x + 4) + (3x + 2)] = 16x + 12. Pernyataan benar 1, 2, dan 4.",
    ],
  },
  11: {
    concept:
      "Fungsi linear berbentuk f(x) = ax + b memiliki gradien a yang tetap.",
    trick:
      "Gunakan dua pasangan input-output untuk menentukan a dan b, lalu hitung m dan n.",
    steps: [
      "Dari f(1) = 5 dan f(4) = 14, a = (14 − 5)/(4 − 1) = 3.",
      "Substitusi f(1) = 5: 3 + b = 5, jadi b = 2.",
      "m = f(−3) = 3(−3) + 2 = −7.",
      "3n + 2 = 29, sehingga n = 9.",
      "m + n = −7 + 9 = 2.",
    ],
  },
  12: {
    concept:
      "Gradien garis adalah perubahan y dibagi perubahan x; garis tegak lurus memiliki gradien yang hasil kalinya −1.",
    trick: "Ambil dua titik potong sumbu pada tiap garis.",
    steps: [
      "Garis k melalui (−2,0) dan (0,−2), sehingga gradiennya −1.",
      "Garis g melalui (0,4) dan (4,0), sehingga gradiennya −1.",
      "Garis h melalui (−2,0) dan (0,2), sehingga gradiennya 1.",
      "Gradien g dan h tidak sama; hasil kalinya −1 karena garis saling tegak lurus.",
      "Urutan jawaban: Benar, Salah, Benar, Salah.",
    ],
  },
  13: {
    concept:
      "Persentase keuntungan dihitung dari keuntungan dibandingkan modal.",
    trick:
      "Hitung dahulu harga jual tas yang didiskon sebelum menjumlahkan seluruh hasil penjualan.",
    steps: [
      "Modal = 40 × Rp60.000 = Rp2.400.000.",
      "Harga setelah diskon = 75% × Rp80.000 = Rp60.000 per tas.",
      "Hasil penjualan = 30 × Rp80.000 + 10 × Rp60.000 = Rp3.000.000.",
      "Keuntungan = Rp3.000.000 − Rp2.400.000 = Rp600.000.",
      "Persentase keuntungan = 600.000/2.400.000 × 100% = 25%.",
    ],
  },
  14: {
    concept:
      "Sudut berpelurus berjumlah 180°, sedangkan sudut bertolak belakang besarnya sama.",
    trick: "Gunakan rasio P:Q bersama sifat sudut pada dua garis sejajar.",
    steps: [
      "P + Q = 180° dan P:Q = 5:4.",
      "Satu bagian = 180°/9 = 20°, jadi P = 100° dan Q = 80°.",
      "S bertolak belakang dengan P, maka S = 100°.",
      "T bersesuaian dengan Q, maka T = 80°.",
      "Urutan jawaban: Benar, Salah, Benar.",
    ],
  },
  15: {
    concept:
      "Pada segitiga kongruen, sudut dan sisi yang bersesuaian memiliki ukuran sama.",
    trick: "Ikuti urutan korespondensi K↔P, L↔Q, dan M↔R.",
    steps: [
      "Sudut M bersesuaian dengan sudut R = 40°, jadi ∠KML = 40°.",
      "Sudut P = 180° − 108° − 40° = 32°.",
      "PQ bersesuaian dengan KL = 12 cm; LM = 10 cm, sehingga jumlahnya 22 cm.",
      "PR pada gambar 18 cm, jadi PR + KL = 18 + 12 = 30 cm, bukan 28 cm.",
      "Pernyataan benar adalah 1, 2, dan 3.",
    ],
  },
  16: {
    concept:
      "Kesebangunan memerlukan sudut bersesuaian sama dan perbandingan sisi bersesuaian tetap.",
    trick:
      "Jangan menyimpulkan dua bangun sebangun hanya karena semua sudutnya sama.",
    steps: [
      "Perbandingan ukuran foto 3:4 dan 6:8 sama-sama 3:4, jadi sebangun.",
      "Semua persegi mempunyai sudut 90° dan perbandingan sisi 1:1, jadi pasti sebangun.",
      "Dua persegi panjang bisa memiliki rasio panjang:lebar berbeda walaupun semua sudutnya 90°.",
      "Urutan jawaban: Benar, Benar, Salah.",
    ],
  },
  17: {
    concept:
      "Pencerminan terhadap sumbu X mengubah koordinat (x,y) menjadi (x,−y).",
    trick: "Pertahankan nilai x dan ubah tanda nilai y setiap titik.",
    steps: [
      "A(−3,4) menjadi A′(−3,−4).",
      "B(2,1) menjadi B′(2,−1).",
      "C(−1,6) menjadi C′(−1,−6).",
      "Koordinat tersebut sesuai pilihan C.",
    ],
  },
  18: {
    concept: "Teorema Pythagoras menentukan sisi miring segitiga siku-siku.",
    trick:
      "Setiap segitiga menempel pada sisi persegi sepanjang 12 cm; hitung hanya sisi luar pola.",
    steps: [
      "Sisi siku-siku segitiga adalah 5 cm dan 12 cm.",
      "Sisi miring = √(5² + 12²) = √169 = 13 cm.",
      "Pada tiap segitiga, dua sisi yang tampak di keliling adalah 5 cm dan 13 cm.",
      "Keliling pola = 4(5 + 13) = 72 cm.",
    ],
  },
  19: {
    concept:
      "Luas layang-layang adalah setengah hasil kali diagonal; luas jajargenjang adalah alas dikali tinggi.",
    trick:
      "Bagi diagonal EG menjadi dua sama panjang, lalu gunakan Pythagoras untuk tinggi segitiga.",
    steps: [
      "Setengah EG = 24/2 = 12 cm.",
      "Tinggi segitiga atas = √(15² − 12²) = 9 cm.",
      "Tinggi segitiga bawah = √(20² − 12²) = 16 cm.",
      "Luas BEFG = ½ × 24 × (9 + 16) = 300 cm².",
      "Luas satu jajargenjang = 22 × 9 = 198 cm².",
      "Luas seluruh susunan = 300 + 2 × 198 = 696 cm².",
    ],
  },
  20: {
    concept:
      "Perpotongan dua garis dapat dicari dengan kesebangunan; luas segitiga adalah setengah alas kali tinggi.",
    trick:
      "Tinggi perpotongan tali di atas tanah = hasil kali tinggi tiang dibagi jumlah tinggi kedua tiang.",
    steps: [
      "Tinggi titik perpotongan = (10 × 15)/(10 + 15) = 6 m.",
      "Alas taman mini adalah jarak antartiang, 20 m.",
      "Luas taman mini = ½ × 20 × 6 = 60 m².",
    ],
  },
  21: {
    concept:
      "Luas daerah di luar lingkaran-lingkaran kecil diperoleh dengan mengurangkan luasnya dari lingkaran besar.",
    trick: "Gunakan jari-jari 14 cm untuk kedua lingkaran kecil.",
    steps: [
      "Luas lingkaran besar = π × 28² = 784π.",
      "Luas dua lingkaran kecil = 2 × π × 14² = 392π.",
      "Luas biru = 784π − 392π = 392π.",
      "Dengan π = 22/7, luas biru = 392 × 22/7 = 1.232 cm².",
    ],
  },
  22: {
    concept:
      "Volume kolam dengan dasar miring rata sama dengan luas alas dikali kedalaman rata-rata.",
    trick:
      "Rata-rata kedalaman kedua ujung kolam adalah kedalaman efektif seluruh kolam.",
    steps: [
      "Kedalaman rata-rata = (1 + 3)/2 = 2 m.",
      "Volume = 25 × 12 × 2 = 600 m³.",
      "Konversi ke liter: 600 × 1.000 = 600.000 liter.",
    ],
  },
  23: {
    concept:
      "Luas karton topi terdiri dari selimut tabung, tutup atas, dan tepi berbentuk cincin.",
    trick:
      "Ingat bahwa bagian bawah tabung terbuka, jadi tidak dihitung sebagai lingkaran tambahan.",
    steps: [
      "Jari-jari tabung = 14/2 = 7 cm dan jari-jari tepi topi = 28/2 = 14 cm.",
      "Luas selimut tabung = 2πrh = 2 × 22/7 × 7 × 20 = 880 cm².",
      "Luas tutup atas = π × 7² = 154 cm².",
      "Luas tepi = π(14² − 7²) = 462 cm².",
      "Luas karton = 880 + 154 + 462 = 1.496 cm².",
    ],
  },
  24: {
    concept:
      "Luas permukaan bola adalah 4πr²; potongan melalui pusat juga menghasilkan bidang datar.",
    trick:
      "Bedakan kulit lengkung melon dari permukaan total yang mencakup bidang potong.",
    steps: [
      "Jari-jari melon = 28/2 = 14 cm.",
      "Luas permukaan utuh = 4 × 22/7 × 14² = 2.464 cm².",
      "Kulit lengkung seperempat bagian = 1/4 × 2.464 = 616 cm².",
      "Kulit lengkung sisa tiga perempat bagian saja sudah 1.848 cm²; bidang potong menambah luas lagi.",
      "Jadi urutan jawaban: Benar, Benar, Salah.",
    ],
  },
  25: {
    concept:
      "Grafik garis membandingkan perubahan data antarwaktu untuk tiap kategori.",
    trick:
      "Bandingkan nilai sebelum dan sesudah tahun yang ditanyakan, termasuk besar selisihnya.",
    steps: [
      "Dari 2019 ke 2020, SD, SMP, SMA, dan SMK semuanya menurun.",
      "Dari 2021 ke 2022, keempat jenjang semuanya meningkat.",
      "Kenaikan SD 2021–2022 adalah 5.200 − 3.600 = 1.600, terbesar pada tahun tersebut.",
      "Pada 2024, penurunan terbesar adalah SMA: 2.900 ke 2.000, bukan SD.",
      "Pernyataan benar adalah 1, 2, dan 3.",
    ],
  },
  26: {
    concept:
      "Bagian pada diagram lingkaran mewakili persentase dari seluruh objek.",
    trick:
      "Tentukan persentase kambing sebagai sisa setelah persentase kategori lain dijumlahkan.",
    steps: [
      "Persentase kambing = 100% − 30% − 15% − 20% − 25% = 10%.",
      "Jika 10% sama dengan 36 ekor, total ternak = 36/0,1 = 360 ekor.",
      "Sapi dan kuda mencakup 25% + 15% = 40%.",
      "Jumlah sapi dan kuda = 40% × 360 = 144 ekor.",
    ],
  },
  27: {
    concept:
      "Jangkauan adalah nilai maksimum dikurangi minimum; median adalah nilai tengah data yang diurutkan; modus adalah nilai yang paling sering muncul.",
    trick:
      "Urutkan harga tiap bulan secara terpisah sebelum mencari median dan modus.",
    steps: [
      "November: maksimum Rp40.000 dan minimum Rp12.000, jadi jangkauannya Rp28.000.",
      "Oktober: jangkauan = Rp36.000 − Rp12.000 = Rp24.000; selisih jangkauan Rp4.000.",
      "Median Oktober Rp17.000, sedangkan median November Rp17.500, jadi median November lebih besar.",
      "Harga Rp12.000 muncul dua kali pada Oktober, sehingga menjadi modus.",
      "Urutan jawaban: Benar, Benar, Salah, Benar.",
    ],
  },
  28: {
    concept: "Rata-rata adalah jumlah seluruh data dibagi banyaknya data.",
    trick:
      "Gunakan total pengunjung yang diperoleh dari rata-rata, lalu kurangi data hari lainnya.",
    steps: [
      "Total pengunjung lima hari = 5 × 40 = 200 orang.",
      "Jumlah Senin, Selasa, Kamis, dan Jumat = 46 + 38 + 24 + 22 = 130.",
      "Pengunjung Rabu = 200 − 130 = 70 orang.",
    ],
  },
  29: {
    concept:
      "Peluang kejadian adalah banyak hasil yang mendukung dibagi banyak seluruh hasil yang sama mungkin.",
    trick:
      "Hitung banyak sektor untuk tiap jenis hadiah; setiap sektor memiliki peluang yang sama.",
    steps: [
      "Ada 8 sektor berhadiah dari 10, jadi peluang mendapat hadiah = 8/10 = 4/5.",
      "Sektor tanpa hadiah ada 2 dan bonus produk juga 2, sehingga peluangnya sama, bukan lebih kecil.",
      "Sektor diskon 10% atau 20% ada 3 + 2 = 5, jadi peluangnya 5/10 = 1/2.",
      "Frekuensi relatif bonus = 46/200 = 23/100.",
      "Urutan jawaban: Benar, Salah, Benar, Benar.",
    ],
  },
  30: {
    concept:
      "Peluang memilih objek secara acak adalah banyak pilihan yang memenuhi syarat dibagi jumlah seluruh pilihan.",
    trick:
      "Keluarkan dulu soal berwarna abu-abu, kemudian hitung nomor prima pada sisa soal.",
    steps: [
      "Ada 10 soal sudah terjawab, sehingga tersisa 30 − 10 = 20 soal.",
      "Nomor prima yang belum terjawab: 2, 3, 7, 13, 19, 23, dan 29.",
      "Ada 7 nomor prima dari 20 soal yang belum terjawab.",
      "Peluang terpilih nomor prima = 7/20.",
    ],
  },
};
