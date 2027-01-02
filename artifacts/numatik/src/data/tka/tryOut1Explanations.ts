import type { TkaPredictionDiscussion } from "./prediksiMatematika2026Paket2Pembahasan";

/**
 * Data soal yang hilang pada Try Out Paket 1 (usulan, mohon diperiksa guru).
 * `note` ditambahkan di akhir teks soal; `table` ditampilkan di bawah soal.
 */
export const tryOut1Supplements: Record<
  number,
  { note: string; table?: { headers: string[]; rows: string[][] } }
> = {
  8: {
    note: "Bu Rina membayar total Rp950.000,00 untuk pemasangan baru beserta pemakaian airnya.",
  },
  19: {
    note: "Pagar dipasang di kedua sisi tangga. Panjang bahan yang tersedia tercantum pada tabel.",
    table: {
      headers: ["Jenis pagar", "Panjang tersedia"],
      rows: [
        ["Kayu jati", "8 m"],
        ["Kayu meranti", "5 m"],
        ["Besi", "6,5 m"],
        ["Aluminium", "5,5 m"],
      ],
    },
  },
  24: {
    note: "Jeriken Pak Angga berukuran 20 liter dan jeriken Bu Susi berukuran 25 liter. Seluruh minyak jenis A dan B dibagi habis kepada mereka berdua dalam jeriken penuh, dan masing-masing harus mendapat kedua jenis minyak.",
  },
  25: {
    note: "Data produksi (dalam juta ton) disajikan pada tabel berikut.",
    table: {
      headers: ["Tahun", "Kopi", "Kakao"],
      rows: [
        ["2018", "0,72", "0,59"],
        ["2019", "0,75", "0,57"],
        ["2020", "0,76", "0,56"],
        ["2021", "0,79", "0,55"],
        ["2022", "0,77", "0,53"],
        ["2023", "0,80", "0,50"],
        ["2024", "0,82", "0,47"],
      ],
    },
  },
  29: {
    note: "Telur menetas setelah 28 hari di dalam mesin tetas. Usia 100 telur di dalam mesin tercantum pada tabel.",
    table: {
      headers: ["Usia telur di mesin", "Banyak telur"],
      rows: [
        ["4 hari", "35"],
        ["8 hari", "30"],
        ["12 hari", "15"],
        ["16 hari", "20"],
      ],
    },
  },
  30: {
    note: "Mula-mula kertas kode C berjumlah 12 lembar dan kertas kode A lebih sedikit daripada kertas kode B.",
  },
};

export const tryOut1Explanations: Record<number, TkaPredictionDiscussion> = {
  1: {
    concept: "Sifat pangkat: perkalian basis sama menjumlahkan pangkat, pembagian mengurangkan pangkat.",
    trick: "Basisnya sama semua, jadi cukup hitung pangkatnya: 4 + (−7) − 2.",
    steps: ["5⁴ × 5⁻⁷ = 5⁴⁺⁽⁻⁷⁾ = 5⁻³.", "5⁻³ ÷ 5² = 5⁻³⁻².", "Hasilnya 5⁻⁵."],
  },
  2: {
    concept: "Cashback = persentase × harga, tetapi tidak boleh melebihi batas maksimum.",
    trick: "Hitung persentasenya dulu, baru potong dengan batas maksimum.",
    steps: ["A: 20% × 100.000 = Rp20.000 (di bawah batas 30.000).", "B: 8% × 100.000 = Rp8.000.", "C: 50% × 100.000 = 50.000, dibatasi menjadi Rp15.000.", "D: 5% × 100.000 = Rp5.000.", "Yang lebih dari Rp10.000 hanya voucher A dan C."],
  },
  3: {
    concept: "Voucher terbaik ditentukan oleh persentase dan batas maksimumnya pada setiap nominal belanja.",
    trick: "Perhatikan bahwa Tari hanya memiliki voucher A, B, dan C. Voucher D tidak ikut dibandingkan.",
    steps: ["Rp40.000: A = 8.000; B = 3.200; C = 20.000 dibatasi 15.000. Terbesar C, pernyataan 1 Benar.", "Rp500.000: A = 100.000 dibatasi 30.000; B = 40.000; C = 15.000. Terbesar B, pernyataan 2 Salah.", "Rp1.500.000: A = 30.000; B = 120.000 dibatasi 60.000; C = 15.000. Terbesar B, pernyataan 3 Benar."],
  },
  4: {
    concept: "Membandingkan bilangan desimal dilakukan dari angka paling kiri, tempat demi tempat.",
    trick: "Samakan banyak angka di belakang koma, misalnya 89,9 menjadi 89,900.",
    steps: ["Berat: 96,350 (D) > 96,305 (A) > 96,300 (C) > 89,900 (B).", "Kandungan air: 140,250 (D) > 140,205 (C) > 140,200 (A) > 139,950 (B).", "Buah D unggul pada keduanya."],
  },
  5: {
    concept: "Bilangan negatif pada suhu menunjukkan posisi di bawah 0 °C.",
    trick: "Tanda negatif dibaca di bawah nol.",
    steps: ["Pada gambar, suhu es krim adalah −23 °C.", "Artinya 23 derajat di bawah 0 °C."],
  },
  6: {
    concept: "Variabel adalah huruf pengganti bilangan, koefisien adalah angka di depan variabel, konstanta adalah suku tanpa variabel.",
    trick: "mn bukan variabel baru, melainkan hasil kali variabel m dan n.",
    steps: ["Variabel hanya m dan n, pernyataan 1 Salah.", "Suku tanpa variabel adalah 8, pernyataan 2 Benar.", "Koefisien 3mn, −n², 4m²n, mn² berturut-turut 3, −1, 4, 1. Pernyataan 3 Benar."],
  },
  7: {
    concept: "Fungsi memasangkan setiap anggota daerah asal tepat satu kali ke daerah kawan.",
    trick: "Lihat daerah asal saja: tiap titik harus mengeluarkan tepat satu anak panah.",
    steps: ["Diagram 1: 3, 6, 9, 12 masing-masing satu panah, fungsi.", "Diagram 2: 9 mengeluarkan dua panah (ke q dan r), bukan fungsi.", "Diagram 3: tiap anggota satu panah. Dua anggota boleh menuju r, jadi tetap fungsi."],
  },
  8: {
    concept: "Grafik garis lurus menyatakan fungsi linear: tarif = biaya pasang + biaya per m³ × pemakaian.",
    trick: "Setiap 10 m³ tarif naik Rp50.000, berarti Rp5.000 per m³.",
    steps: ["Rumus tarif: T = 600.000 + 5.000x.", "950.000 = 600.000 + 5.000x, sehingga x = 70 m³. Pernyataan 1 Benar.", "Tanpa pemasangan: 5.000 × 70 = Rp350.000, bukan Rp300.000. Pernyataan 2 Salah.", "x = 100: 600.000 + 500.000 = Rp1.100.000. Pernyataan 3 Benar."],
  },
  9: {
    concept: "Titik (x, y): x menunjukkan kanan atau kiri, y menunjukkan atas atau bawah.",
    trick: "Periksa dua hal: warna lokasinya (1, 3, atau 4) dan apakah petaknya masih kosong.",
    steps: ["(7, 8) di lokasi 1 dan kosong: bisa.", "(−5, 4) di lokasi 2: tidak bisa.", "(8, −3) di lokasi 4 tetapi sudah ditanami: tidak bisa.", "(−7, −2) di lokasi 3 dan kosong: bisa."],
  },
  10: {
    concept: "Pertidaksamaan linear diselesaikan dengan mengumpulkan variabel di satu ruas.",
    trick: "Tanda > atau < memakai bulatan kosong; ≥ atau ≤ memakai bulatan penuh.",
    steps: ["5x − 2x > −15 − 6.", "3x > −21, sehingga x > −7.", "Bulatan kosong di −7 dan arsiran ke kanan: gambar C."],
  },
  11: {
    concept: "Sistem persamaan linear dua variabel: L = harga kue lapis, N = harga nagasari.",
    trick: "Jumlahkan kedua persamaan untuk mendapat L + N, kurangkan untuk mendapat L − N.",
    steps: ["2L + 3N = 31.000 dan 3L + 2N = 34.000.", "Dijumlah: 5L + 5N = 65.000, sehingga L + N = 13.000.", "Dikurang: L − N = 3.000.", "L = 8.000 dan N = 5.000.", "4L + N = 32.000 + 5.000 = Rp37.000."],
  },
  12: {
    concept: "Bentuk aljabar dibentuk dengan menjumlahkan suku-suku sejenis.",
    trick: "Total pengali Andi, Bima, Citra adalah 1 + 3 + 4 = 8, jadi langsung 8(5x + 2y).",
    steps: ["Andi: 5x + 2y.", "Bima: 3(5x + 2y) = 15x + 6y.", "Citra: 4(5x + 2y) = 20x + 8y.", "Total: 40x + 16y."],
  },
  13: {
    concept: "Fungsi linear f(x) = ax + b, dengan a = perubahan f dibagi perubahan x.",
    trick: "Setelah mendapat rumus, uji dengan satu titik lain untuk memastikan.",
    steps: ["a = (15.000 − 9.000) ÷ (8 − 4) = 1.500.", "9.000 = 1.500 × 4 + b, sehingga b = 3.000.", "f(x) = 1.500x + 3.000.", "Cek x = 20: 30.000 + 3.000 = 33.000, sesuai."],
  },
  14: {
    concept: "Pola bilangan: cari pertambahan tetap dari satu tingkat ke tingkat berikutnya.",
    trick: "Tingkat ke-n memiliki n lingkaran dan n + 2 persegi.",
    steps: ["Jumlah keramik: 4, 6, 8, ... (bertambah 2).", "Rumus: 2n + 2.", "Untuk n = 10: 2 × 10 + 2 = 22 keramik."],
  },
  15: {
    concept: "Dinding 8 tingkat memuat semua tingkat dari 1 sampai 8, jadi gunakan jumlah deret aritmetika.",
    trick: "Jumlah deret = banyak suku × (suku pertama + suku terakhir) ÷ 2. Jangan lupa ada dua dinding.",
    steps: ["Lingkaran satu dinding: 1 + 2 + ... + 8 = 36. Dua dinding: 72.", "Persegi satu dinding: 3 + 4 + ... + 10 = 52. Dua dinding: 104.", "Tambahan lingkaran: 72 − 60 = 12, pernyataan 1 Salah.", "Tambahan persegi: 104 − 90 = 14, pernyataan 2 Benar.", "Total tambahan: 12 + 14 = 26, pernyataan 3 Benar."],
  },
  16: {
    concept: "Dua sudut berpelurus jumlahnya 180°.",
    trick: "Kurangkan dulu: 180 − 78 = 102, lalu 6x + 12 = 102.",
    steps: ["78 + (6x + 12) = 180.", "6x + 90 = 180.", "6x = 90, sehingga x = 15°."],
  },
  17: {
    concept: "Pada jaring-jaring prisma, rusuk yang bertemu saat dilipat harus sama panjang.",
    trick: "Cari sisi tegak yang menempel di titik A, karena AC berputar pada titik A.",
    steps: ["AC adalah sisi tegak segitiga alas, dengan salah satu ujung di A.", "Di titik A menempel persegi panjang nomor 4.", "Saat dilipat, AC berimpit dengan rusuk bawah persegi panjang 4 yang panjangnya sama."],
  },
  18: {
    concept: "Dua garis sejajar membentuk sudut dalam berseberangan yang sama besar.",
    trick: "Pindahkan sudut 48° ke garis atas, lalu gunakan sudut lurus 180°.",
    steps: ["Sudut di kiri atas = 48° (dalam berseberangan).", "48 + b + 62 = 180.", "b = 70."],
  },
  19: {
    concept: "Panjang pagar miring adalah sisi miring segitiga siku-siku (Teorema Pythagoras).",
    trick: "180 dan 240 adalah kelipatan 60 dari tripel 3, 4, 5, jadi sisi miringnya 300.",
    steps: ["Tinggi tangga = 9 × 20 = 180 cm.", "Panjang pagar satu sisi = √(180² + 240²) = 300 cm = 3 m.", "Dua sisi memerlukan 6 m.", "Yang cukup: jati 8 m (sisa 2 m) dan besi 6,5 m (sisa 0,5 m).", "Sisa paling sedikit: pagar besi."],
  },
  20: {
    concept: "Translasi menggeser bangun tanpa mengubah bentuk, ukuran, dan arah.",
    trick: "Cukup translasikan satu atau dua titik, lalu bandingkan posisinya dengan DEF.",
    steps: ["A(−6, 7) menjadi A’(−8, 4).", "B(0, 5) menjadi B’(−2, 2) dan C(−3, 1) menjadi C’(−5, −2).", "Segitiga A’B’C’ tidak berhimpit dengan DEF, tetapi sisi-sisi bersesuaiannya sejajar.", "Translasi tidak mengubah arah atau ukuran, sehingga hubungan kedua segitiga adalah sejajar."],
  },
  21: {
    concept: "Pada lingkaran yang sama, luas juring sebanding dengan sudut pusatnya.",
    trick: "Tidak perlu memakai jari-jari 21 cm; cukup bandingkan sudutnya.",
    steps: ["Sudut A : B : C = 50 : 100 : 25 = 2 : 4 : 1.", "A adalah setengah dari B."],
  },
  22: {
    concept: "Bangun sebangun memiliki perbandingan sisi yang sama.",
    trick: "Perbandingan tinggi 6 : 18 = 1 : 3, jadi lebar juga sepertiganya.",
    steps: ["Lebar besar = 270 ÷ 18 = 15 cm.", "Lebar kecil = 15 ÷ 3 = 5 cm.", "Keliling kecil = 2 × (6 + 5) = 22 cm."],
  },
  23: {
    concept: "Volume balok = panjang × lebar × tinggi, dengan 1 dm³ = 1 liter.",
    trick: "Ubah semua ukuran ke dm sebelum mengalikan.",
    steps: ["Volume tangki B = 8 × 15 × 10 = 1.200 liter.", "Botol: 150 × 2 = 300 liter, sisa 900 liter.", "Jeriken: 900 ÷ 5 = 180 buah.", "Botol 150 tidak lebih banyak dari jeriken 180.", "Total kemasan 150 + 180 = 330 dan tidak ada sisa minyak.", "Pernyataan yang benar: kedua dan keempat."],
  },
  24: {
    concept: "Pembagian mungkin jika volume sisa bisa diisi ke jeriken penuh dalam jumlah bulat positif.",
    trick: "Kurangi volume tangki dengan bagian yang diketahui, lalu cek apakah habis dibagi ukuran jeriken orang lain.",
    steps: ["Tangki A = 900 liter, tangki B = 1.200 liter.", "Bu Susi 28 jeriken A dan 36 jeriken B: sisa A = 900 − 28 × 25 = 200 liter (10 jeriken Pak Angga), sisa B = 1.200 − 36 × 25 = 300 liter (15 jeriken Pak Angga). Mungkin.", "Pak Angga 45 jeriken A: 45 × 20 = 900 liter, Bu Susi tidak mendapat minyak A. Tidak Mungkin.", "Bu Susi 20 jeriken A = 20 × 25 = 500 liter, sisa A = 400 liter (20 jeriken Pak Angga). Pak Angga 45 jeriken B = 45 × 20 = 900 liter, sisa B = 300 liter (12 jeriken Bu Susi). Mungkin."],
  },
  25: {
    concept: "Diagram garis yang benar harus sesuai dengan setiap nilai dan urutan tahun pada tabel.",
    trick: "Cek dulu titik tahun 2018 dan 2024, lalu cek arah naik turunnya.",
    steps: ["Kakao turun terus dari 0,59 (2018) menjadi 0,47 (2024).", "Gambar C menampilkan nilai dan urutan tersebut dengan tepat.", "Gambar D terbalik urutannya, gambar A dan B tidak sesuai data kopi maupun kakao."],
  },
  26: {
    concept: "Modus adalah data yang paling sering muncul.",
    trick: "Hitung kemunculan tiap nilai, jangan memilih batang yang paling tinggi.",
    steps: ["24 jam muncul pada minggu ke-5, ke-7, dan ke-11 (3 kali).", "28, 26, dan 22 jam masing-masing 2 kali; lainnya 1 kali.", "Modusnya 24 jam."],
  },
  27: {
    concept: "Perubahan antarfase dihitung dari selisih rata-rata tiap kelompok 4 minggu.",
    trick: "Fase akhir membutuhkan data minggu ke-13 sampai ke-16 yang belum ada.",
    steps: ["Kelompok 1: (30 + 28 + 26 + 28) ÷ 4 = 28 jam.", "Kelompok 2: (24 + 22 + 24 + 26) ÷ 4 = 24 jam.", "Kelompok 3: (20 + 18 + 24 + 22) ÷ 4 = 21 jam.", "Fase pertama turun 4 jam, fase kedua turun 3 jam, fase penyembuhan turun 7 jam.", "Pernyataan yang benar: pertama dan ketiga."],
  },
  28: {
    concept: "Peluang = banyak kejadian yang diinginkan ÷ banyak seluruh kemungkinan.",
    trick: "Kurangi dulu jumlah benda yang sudah diambil, baik pada pembilang maupun penyebut.",
    steps: ["Mula-mula: Bimo 9 dan Nala 15, total 24.", "Setelah diambil: Bimo 6 dan Nala 14, total 20.", "P(Bimo) = 6/20."],
  },
  29: {
    concept: "Sisa hari menetas = lama penetasan − usia telur.",
    trick: "Menetas dalam 14 hari ke depan berarti sisa harinya paling banyak 14.",
    steps: ["Sisa hari: usia 4 hari = 24, usia 8 hari = 20, usia 12 hari = 16, usia 16 hari = 12.", "Hanya telur usia 16 hari yang memenuhi: 20 telur.", "Peluang = 20/100 = 1/5."],
  },
  30: {
    concept: "Banyak kartu suatu kode = peluang × jumlah seluruh kartu.",
    trick: "Cari jumlah C setelah pengambilan, lalu bandingkan dengan jumlah C mula-mula.",
    steps: ["Sisa C = 4/11 × 33 = 12 lembar, sama dengan jumlah mula-mula.", "Jadi tiga kertas yang diambil berkode A atau B.", "Jumlah mula-mula = 36, sehingga A + B = 24.", "Karena A < B, maka B lebih dari 12.", "Dari pilihan yang ada, B = 13 atau 15 lembar."],
  },
};
