import type { TkaPredictionDiscussion } from "./prediksiMatematika2026Paket2Pembahasan";

export const tryOut5Explanations: Record<number, TkaPredictionDiscussion> = {
  1: {
    concept: "Operasi bilangan berpangkat dapat disederhanakan dengan mengubah seluruh basis menjadi 2.",
    trick: "Ubah 4, 8, dan 16 menjadi pangkat 2 sebelum menggabungkan eksponen.",
    steps: ["4³ × 8⁻² = 2⁶ × 2⁻⁶ = 1.", "2⁻³ × 16 = 2⁻³ × 2⁴ = 2.", "Hasil akhir = 1 ÷ 2 = 2⁻¹."],
  },
  2: {
    concept: "Cashback dihitung dari persentase transaksi dan dibatasi nilai maksimum voucher.",
    trick: "Periksa syarat minimum sebelum menghitung cashback.",
    steps: ["Kombinasi B–A menghasilkan Rp15.000 + Rp40.000 = Rp55.000.", "Kombinasi C–A menghasilkan Rp20.000 + Rp40.000 = Rp60.000.", "Kombinasi lain menghasilkan kurang dari Rp50.000."],
  },
  3: {
    concept: "Setiap voucher dihitung sesuai persentase, batas maksimum, dan syarat minimum.",
    trick: "Bandingkan nilai akhir setelah penerapan batas voucher.",
    steps: ["Rp80.000: voucher C memberikan Rp20.000, terbesar.", "Rp250.000: voucher B Rp25.000, lebih kecil daripada voucher A Rp37.500.", "Rp600.000: voucher A Rp40.000, lebih besar daripada voucher D Rp30.000.", "Rp100.000: selisih voucher C dan A adalah Rp5.000."],
  },
  4: {
    concept: "Bilangan pecahan, persen, dan desimal dapat dibandingkan setelah diubah ke desimal.",
    trick: "Ubah semua takaran ke desimal sebelum mengurutkan.",
    steps: ["A = 0,355; B = 0,375; C = 0,36; D = 0,3625.", "Urutan dari terbesar adalah B, D, C, A."],
  },
  5: {
    concept: "Notasi ilmiah ditulis sebagai a × 10ⁿ dengan 1 ≤ a < 10.",
    trick: "Geser koma satu tempat ke kiri dan tambahkan satu pangkat.",
    steps: ["72 µm = 72 × 10⁻⁶ m.", "72 × 10⁻⁶ = 7,2 × 10⁻⁵ m."],
  },
  6: {
    concept: "Suku sejenis memiliki variabel dan pangkat variabel yang sama.",
    trick: "Gabungkan koefisien suku yang memiliki bagian variabel sama.",
    steps: ["3x²y + 2x²y = 5x²y.", "−5xy² + xy² = −4xy².", "Bentuk sederhananya 5x²y − 4xy² − 7."],
  },
  7: {
    concept: "Suatu relasi adalah fungsi jika setiap anggota domain berpasangan tepat satu kali.",
    trick: "Periksa anggota domain yang memiliki dua pasangan.",
    steps: ["Pasangan berurutan pertama memenuhi syarat fungsi.", "Pada tabel, x = 2 memiliki dua pasangan.", "Relasi lebih dari menghasilkan lebih dari satu pasangan untuk satu anggota.", "Setiap anggota domain memiliki tepat satu kuadrat, sehingga relasi ini adalah fungsi."],
  },
  8: {
    concept: "Biaya dua paket dapat dinyatakan sebagai fungsi linear dari lama sewa.",
    trick: "Cari titik potong kedua fungsi sebelum membandingkan.",
    steps: ["X = 10.000 + 4.000t dan Y = 6.000t.", "Titik potong terjadi saat t = 5 jam dan biaya Rp30.000.", "Untuk t > 5, paket X lebih murah."],
  },
  9: {
    concept: "Koordinat titik sudut dapat ditentukan dari panjang sisi persegi panjang.",
    trick: "Gunakan koordinat P, Q, dan R untuk menentukan titik S.",
    steps: ["S = (−4,−3), PQ = 8, dan QR = 6.", "Luas = 8 × 6 = 48 dan keliling = 2(8 + 6) = 28.", "R berada di kuadran IV."],
  },
  10: {
    concept: "Pertidaksamaan linear diselesaikan dengan mengalikan seluruh ruas oleh KPK penyebut.",
    trick: "Kalikan dengan 6 agar penyebut hilang tanpa mengubah arah tanda.",
    steps: ["2(2x − 1) ≥ 3x − 6.", "4x − 2 ≥ 3x − 6.", "x ≥ −4."],
  },
  11: {
    concept: "Sistem persamaan linear digunakan untuk menentukan harga tiket dewasa dan anak.",
    trick: "Eliminasi salah satu variabel dari kedua transaksi.",
    steps: ["2d + 3a = 270.000 dan 3d + 2a = 330.000.", "Diperoleh d = 90.000 dan a = 30.000.", "Total tiket Rp570.000 dan setelah diskon 10% menjadi Rp513.000."],
  },
  12: {
    concept: "Harga setelah diskon dihitung dari jumlah barang dikali harga per barang.",
    trick: "Hitung pembayaran Ani dan Beni secara terpisah.",
    steps: ["Ani: 3(x − 5.000) + 2(y − 10.000).", "Beni: 7(x − 5.000) + 4(y − 10.000).", "Total = 10x + 6y − 110.000."],
  },
  13: {
    concept: "Fungsi linear dapat ditentukan dari dua pasangan berurutan.",
    trick: "Hitung gradien lalu gunakan satu titik untuk menentukan konstanta.",
    steps: ["m = (46.000 − 22.000) ÷ (10 − 4) = 4.000.", "22.000 = 4.000(4) + b, sehingga b = 6.000.", "f(25) = 4.000(25) + 6.000 = Rp106.000."],
  },
  14: {
    concept: "Pola batang korek api membentuk tiga kali bilangan segitiga.",
    trick: "Gunakan rumus jumlah n bilangan asli pertama.",
    steps: ["Uₙ = 3 × n(n + 1)/2.", "U₈ = 3 × 8 × 9/2.", "U₈ = 108 batang."],
  },
  15: {
    concept: "Banyak batang pada pola dapat dihitung menggunakan rumus barisan.",
    trick: "Bandingkan kebutuhan pola dengan persediaan.",
    steps: ["U₁₀ = 165 dan U₁₂ = 234.", "U₇ − U₆ = 21.", "U₁₅ = 360 dan U₁₆ = 408, sehingga pola terbesar yang mungkin adalah pola ke-15."],
  },
  16: {
    concept: "Sudut bertolak belakang sama besar dan sudut berpelurus berjumlah 180°.",
    trick: "Tentukan x dari sudut bertolak belakang terlebih dahulu.",
    steps: ["5x + 10 = 3x + 30.", "x = 10 dan sudutnya 60°.", "Sudut pelurusnya 180 − 60 = 120°."],
  },
  17: {
    concept: "Rusuk pada jaring-jaring akan berhimpit jika berada pada tepi sisi yang bersebelahan.",
    trick: "Ikuti posisi sisi tegak saat jaring-jaring dilipat.",
    steps: ["Sisi ABC menempel pada sisi tegak nomor 4.", "Rusuk AC berimpit dengan sisi nomor 1.", "Rusuk BC berimpit dengan sisi nomor 3."],
  },
  18: {
    concept: "Sudut dalam berseberangan pada dua garis sejajar sama besar.",
    trick: "Gunakan jumlah sudut segitiga setelah memperoleh sudut C.",
    steps: ["3x + 2 = 56, sehingga x = 18.", "Sudut C = 2x + 10 = 46°.", "b = 180 − 56 − 46 = 78°."],
  },
  19: {
    concept: "Panjang kabel dihitung dengan teorema Pythagoras.",
    trick: "Hitung panjang kabel tanpa simpul, lalu tambahkan tali simpul.",
    steps: ["Tinggi horizontal kabel adalah 9 − 3 = 6 m.", "Panjang kabel = √(6² + 8²) = 10 m.", "Tiga kabel dengan simpul membutuhkan 3 × 11 = 33 m."],
  },
  20: {
    concept: "Translasi berurutan dapat digabungkan dengan menjumlahkan vektor.",
    trick: "Jumlahkan kedua vektor translasi sebelum menerapkannya.",
    steps: ["T = (−3,5) + (7,−7) = (4,−2).", "A, B, dan C berpindah tepat ke D, E, dan F.", "Kedua segitiga berhimpit."],
  },
  21: {
    concept: "Luas juring sebanding dengan besar sudut pusat.",
    trick: "Tentukan sudut B dan C dari jumlah sudut setengah lingkaran.",
    steps: ["40 + 2x + (x + 20) = 180, sehingga x = 40.", "Luas B = 80/360 × 1.386 = 308 cm².", "Luas C = 60/360 × 1.386 = 231 cm²; selisihnya 77 cm²."],
  },
  22: {
    concept: "Persegi panjang sebangun memiliki rasio panjang dan lebar yang sama.",
    trick: "Tentukan ukuran P dari keliling, lalu gunakan skala.",
    steps: ["Panjang + lebar P = 48 dan rasio 5 : 3.", "P berukuran 30 cm × 18 cm.", "Q berukuran 15 cm × 9 cm dan luasnya 135 cm²."],
  },
  23: {
    concept: "Volume kubus batu menambah tinggi air sesuai luas alas akuarium.",
    trick: "Ubah seluruh volume ke cm³ sebelum menghitung kenaikan tinggi.",
    steps: ["Volume air awal = 80 × 50 × 30 = 120.000 cm³ = 120 liter.", "12 kubus menaikkan air 3 cm, menjadi 33 cm.", "Sisa tinggi 10 cm dapat menampung paling banyak 40 kubus."],
  },
  24: {
    concept: "Waktu pengisian dihitung dari volume dibagi debit bersih.",
    trick: "Perhatikan debit kebocoran saat kedua keran dibuka.",
    steps: ["Volume bak = 3.000 liter.", "Keran A membutuhkan 3.000 ÷ 20 = 150 menit.", "Kedua keran selama 60 menit mengisi 1.800 liter.", "Dengan kebocoran, debit bersih 25 liter per menit dan waktu penuh 120 menit."],
  },
  25: {
    concept: "Diagram batang harus memuat nilai data pada tahun yang sesuai.",
    trick: "Periksa setiap titik tinggi batang terhadap tabel.",
    steps: ["Data sepeda listrik adalah 12, 18, 25, 31, dan 40.", "Diagram A, B, dan C tidak sesuai data.", "Diagram D menyajikan seluruh data dengan benar."],
  },
  26: {
    concept: "Modus adalah nilai dengan frekuensi terbesar.",
    trick: "Hitung jumlah siswa dengan ukuran lebih besar dari modus.",
    steps: ["Modus adalah ukuran 39 dengan 9 siswa.", "Ada 6 + 3 + 1 = 10 siswa yang lebih besar dari 39.", "Bilangan khusus = 39 + 10 = 49."],
  },
  27: {
    concept: "Rata-rata gabungan dihitung dari jumlah seluruh nilai dibagi jumlah siswa.",
    trick: "Nilai siswa yang pindah ikut berpindah bersama siswa tersebut.",
    steps: ["Jumlah nilai awal = 1.400 + 2.400 = 3.800.", "Rata-rata gabungan awal = 3.800 ÷ 50 = 76.", "Rata-rata 9A setelah pindah = (1.400 + 450) ÷ 25 = 74.", "Rata-rata 9B menjadi (2.400 − 450) ÷ 25 = 78."],
  },
  28: {
    concept: "Peluang dihitung dari jumlah objek yang memenuhi dibagi seluruh objek tersisa.",
    trick: "Perbarui jumlah bola setelah pengambilan dan penambahan.",
    steps: ["Setelah pengambilan tersisa 27 bola dengan 8 bola hijau.", "Eko menambahkan 6 bola hijau.", "Peluang Fani = 14 ÷ 33."],
  },
  29: {
    concept: "Peluang kejadian dihitung dengan membagi banyak kejadian yang memenuhi terhadap 36 hasil.",
    trick: "Jumlahkan kejadian untuk jumlah 8 dan kelipatan 5.",
    steps: ["Jumlah 8 memiliki 5 kejadian.", "Jumlah 5 dan 10 memiliki 4 + 3 kejadian.", "Peluang = 12/36 = 1/3."],
  },
  30: {
    concept: "Perbandingan objek setelah pengambilan dapat digunakan untuk menentukan jumlah awal.",
    trick: "Nyatakan jumlah sisa sebagai kelipatan 5.",
    steps: ["Setelah pengambilan, merah : putih = 2 : 3.", "Misalkan tersisa 5k bola, sehingga putih = 3k dan jumlah awal = 5k + 4.", "Rentang 35 < 5k + 4 < 60 menghasilkan k = 7, 8, 9, 10, 11.", "Pilihan yang memenuhi adalah 21, 24, dan 30."],
  },
};
