export type TkaPredictionDiscussion = {
  concept: string;
  trick: string;
  steps: string[];
};

export const tkaPrediksiMatematika2026Pembahasan: Record<
  number,
  TkaPredictionDiscussion
> = {
  1: {
    concept:
      "Operasi perkalian dan pembagian dikerjakan lebih dahulu daripada penjumlahan dan pengurangan. Operasi yang setingkat dikerjakan dari kiri ke kanan.",
    trick:
      "Tandai perkalian dan pembagian terlebih dahulu, lalu hitung penjumlahan/pengurangan secara berurutan.",
    steps: [
      "Hitung 3 × 6 = 18 dan 72 : 8 = 9.",
      "Ganti kedua operasi tersebut: 48 − 18 + 9.",
      "Kerjakan dari kiri ke kanan: 48 − 18 = 30, lalu 30 + 9 = 39.",
      "Hasil yang benar adalah 39, yaitu langkah Sinta.",
    ],
  },
  2: {
    concept:
      "Perubahan suhu berulang dihitung dengan mengalikan banyak interval waktu dengan kenaikan suhu per interval.",
    trick:
      "Ubah lama pemadaman menjadi menit, lalu bagi dengan 30 sebelum menghitung kenaikan suhu.",
    steps: [
      "Lama pemadaman: 15.45 − 13.15 = 2 jam 30 menit = 150 menit.",
      "Banyak interval 30 menit = 150 : 30 = 5 interval.",
      "Kenaikan suhu setiap freezer = 5 × 5 °C = 25 °C.",
      "Freezer R berawal pada −25 °C, sehingga suhu akhirnya −25 + 25 = 0 °C.",
    ],
  },
  3: {
    concept:
      "Persentase keuntungan dihitung dari harga beli. Diskon dihitung dari harga label, jadi harga label dicari dengan membagi harga jual yang ditargetkan dengan persentase harga setelah diskon.",
    trick:
      "Untuk membalik diskon 25%, bagi dengan 75%; jangan mengurangi 25% dari harga jual target.",
    steps: [
      "Harga jual agar untung 40% = Rp150.000 × 1,4 = Rp210.000.",
      "Setelah diskon 25%, pembeli membayar 100% − 25% = 75% dari harga label.",
      "Misalkan harga label L. Maka 0,75L = Rp210.000.",
      "L = Rp210.000 : 0,75 = Rp280.000,00.",
    ],
  },
  4: {
    concept:
      "Kebutuhan beberapa resep diperoleh dengan mengalikan kebutuhan tiap resep dengan banyak resep, lalu menjumlahkan bahan yang sama.",
    trick:
      "Periksa setiap bahan secara terpisah agar bahan yang kurang tidak tertukar dengan bahan yang masih cukup.",
    steps: [
      "Tepung: 3 × 200 + 2 × 250 = 1.100 g; persediaan 1.200 g, jadi cukup.",
      "Telur: 3 × 4 + 2 × 3 = 18 butir; persediaan 18 butir, jadi cukup.",
      "Gula: 3 × 150 + 2 × 100 = 650 g.",
      "Gula yang kurang = 650 − 600 = 50 g. Jadi pernyataan B benar.",
    ],
  },
  5: {
    concept:
      "Keliling adalah jumlah seluruh panjang sisi terluar. Akar dapat disederhanakan dengan mengambil faktor kuadrat sempurna.",
    trick:
      "Sederhanakan setiap akar dahulu, baru jumlahkan; gunakan nilai √2 yang diberikan hanya pada hasil akhir.",
    steps: [
      "Dari gambar, keliling = 2(√200 + √128).",
      "Sederhanakan: √200 = 10√2 dan √128 = 8√2.",
      "Keliling = 2(10√2 + 8√2) = 36√2.",
      "Dengan √2 = 1,41, keliling = 36 × 1,41 = 50,76 cm.",
    ],
  },
  6: {
    concept:
      "Banyak kelompok identik tanpa sisa ditentukan oleh FPB dari jumlah setiap jenis bahan.",
    trick:
      "Cari FPB seluruh jumlah bahan, bukan jumlah bahan atau kelipatannya.",
    steps: [
      "Tuliskan jumlah bahan: 144, 96, 72, dan 48.",
      "Faktorisasi: 144 = 2⁴ × 3²; 96 = 2⁵ × 3; 72 = 2³ × 3²; 48 = 2⁴ × 3.",
      "Faktor persekutuan dengan pangkat terkecil adalah 2³ × 3 = 24.",
      "Paket terbanyak yang dapat dibuat adalah 24.",
    ],
  },
  7: {
    concept:
      "Hukum gravitasi Newton menggunakan F = Gm₁m₂/r². Perhatikan bahwa jarak harus dikuadratkan dan pangkat sepuluh dihitung terpisah.",
    trick:
      "Kalikan koefisien dan jumlahkan pangkat sepuluh terlebih dahulu, lalu bagi dengan r².",
    steps: [
      "Substitusikan data gambar: F = (6,7 × 10⁻¹¹)(2 × 10⁵)(3 × 10³) : 10².",
      "Kalikan koefisien: 6,7 × 2 × 3 = 40,2.",
      "Gabungkan pangkat: 10⁻¹¹ × 10⁵ × 10³ : 10² = 10⁻⁵.",
      "F = 40,2 × 10⁻⁵ = 4,02 × 10⁻⁴ N.",
    ],
  },
  8: {
    concept:
      "Skala 1 : 50 berarti setiap 1 satuan pada gambar mewakili 50 satuan sebenarnya. Luas berubah menurut kuadrat faktor skala.",
    trick:
      "Untuk panjang kalikan 50; untuk luas kalikan 50². Samakan satuan sebelum mengubah cm² ke m².",
    steps: [
      "Lebar warung: 14 cm × 50 = 700 cm = 7 m, jadi pernyataan pertama benar.",
      "Tinggi atap: 3 cm × 50 = 150 cm = 1,5 m, bukan 3 m.",
      "Ukuran pintu pada gambar menjadi 1 m × 2 m, luasnya 2 m².",
      "Luas gabungan kedua jendela = 2 × (2 × 1,5) = 6 m², bukan 3 m². Jadi pernyataan benar adalah 1 dan 3.",
    ],
  },
  9: {
    concept:
      "Kepekatan larutan dibandingkan melalui rasio banyak gula terhadap banyak air.",
    trick:
      "Hitung rasio untuk setiap gelas; gelas dengan nilai gula/air terbesar paling pekat.",
    steps: [
      "Gelas A: 18 : 150 = 0,12.",
      "Gelas B: 28 : 200 = 0,14; gelas C: 30 : 250 = 0,12.",
      "Gelas D: 45 : 300 = 0,15.",
      "Nilai terbesar adalah 0,15, jadi larutan paling pekat ada pada gelas D.",
    ],
  },
  10: {
    concept:
      "Kebutuhan bahan untuk beberapa resep adalah banyak bahan satu resep dikalikan jumlah resep. Konversi ke kemasan dilakukan setelah total mangkuk diketahui.",
    trick:
      "Hitung tiap bahan dan totalnya terpisah; jangan menyamakan jumlah mangkuk dengan jumlah kemasan.",
    steps: [
      "Satu resep donat memerlukan 4 mangkuk tepung, 1 gula, dan 2 susu.",
      "Untuk 6 resep: tepung 24 mangkuk = 3 kantong; gula 6 mangkuk = 2 kemasan; susu 12 mangkuk ÷ 4 mangkuk per karton = 3 karton, jadi pernyataan ketiga benar.",
      "Pernyataan tepung 3 kantong benar, gula 3 kemasan salah, dan susu 3 karton benar.",
      "Total bahan = 24 + 6 + 12 = 42 mangkuk, bukan 36. Urutannya Benar, Salah, Benar, Salah.",
    ],
  },
  11: {
    concept:
      "Beban kerja tetap dapat dinyatakan dalam hari-orang: banyak pekerja × lama kerja. Pekerja yang dibutuhkan adalah sisa beban kerja dibagi sisa waktu.",
    trick:
      "Waktu hujan tidak dihitung sebagai hari kerja, tetapi tetap mengurangi waktu yang tersedia sampai tenggat.",
    steps: [
      "Total beban proyek = 12 × 18 = 216 hari-orang.",
      "Pekerjaan yang selesai dalam 6 hari = 12 × 6 = 72 hari-orang; sisa = 216 − 72 = 144.",
      "Sisa waktu = 18 − 6 − 3 = 9 hari.",
      "Pekerja yang diperlukan = 144 : 9 = 16 orang. Tambahan = 16 − 12 = 4 orang.",
    ],
  },
  12: {
    concept:
      "Berat benda yang tidak diketahui dapat dimodelkan sebagai sistem persamaan linear berdasarkan keseimbangan pada gambar.",
    trick:
      "Ubah setiap gambar timbangan menjadi persamaan, lalu eliminasi salah satu variabel.",
    steps: [
      "Misalkan berat kubus K dan bola B dalam gram.",
      "Gambar memberi persamaan K + B = 700 dan 2K = B + 200.",
      "Dari persamaan pertama B = 700 − K. Substitusi: 2K = 900 − K, sehingga 3K = 900 dan K = 300.",
      "Maka B = 700 − 300 = 400 gram.",
    ],
  },
  13: {
    concept:
      "Pasangan penyelesaian sistem persamaan dapat disubstitusikan untuk mencari nilai parameter. Bilangan prima memiliki tepat dua faktor positif.",
    trick:
      "Substitusikan x dan y ke kedua persamaan satu per satu sebelum menilai pernyataannya.",
    steps: [
      "Persamaan pertama: 3a + 2(−2) = 5, jadi 3a − 4 = 5 dan a = 3.",
      "Persamaan kedua: 3(3) − b(−2) = 13, jadi 9 + 2b = 13 dan b = 2.",
      "a = 3 adalah bilangan prima: pernyataan pertama benar.",
      "b = 2 adalah genap: pernyataan kedua salah. Selanjutnya 2a − b = 6 − 2 = 4: pernyataan ketiga benar.",
    ],
  },
  14: {
    concept:
      "Campuran pupuk dimodelkan dengan SPLDV: persentase nitrogen dan fosfor masing-masing menghasilkan satu persamaan.",
    trick:
      "Gunakan variabel berbeda untuk massa tiap pupuk dan pertahankan satuan kilogram pada kedua persamaan.",
    steps: [
      "Misalkan x kg pupuk I dan y kg pupuk II.",
      "Nitrogen: 0,1x + 0,3y = 90. Fosfor: 0,2x + 0,1y = 80.",
      "Kalikan kedua persamaan dengan 10: x + 3y = 900 dan 2x + y = 800.",
      "Penyelesaian sistem adalah x = 300 dan y = 200. Jadi diperlukan 300 kg pupuk I dan 200 kg pupuk II.",
    ],
  },
  15: {
    concept:
      "Pada fungsi linear f(x) = ax + b, a adalah gradien dan b adalah titik potong sumbu-y.",
    trick:
      "Pilih dua titik yang terbaca pada grafik untuk menghitung gradien, lalu substitusikan satu titik untuk mencari b.",
    steps: [
      "Dari grafik, garis melalui titik (1, −1) dan (3, 5).",
      "Gradien a = (5 − (−1)) : (3 − 1) = 6 : 2 = 3.",
      "Substitusi titik (1, −1): −1 = 3(1) + b, sehingga b = −4.",
      "Pernyataan yang benar adalah b = −4, yaitu pilihan B.",
    ],
  },
  16: {
    concept:
      "Biaya sewa terdiri atas biaya untuk dua jam pertama ditambah tarif tiap jam berikutnya.",
    trick:
      "Untuk sewa h jam, hitung biaya awal + (h − 2) × tarif tambahan, lalu bandingkan semua penyedia.",
    steps: [
      "Untuk 3 jam: PedalGo Rp14.000, EcoRide Rp15.500, BikeKu Rp13.500. BikeKu paling murah.",
      "Untuk 6 jam: PedalGo = Rp10.000 + 4 × Rp4.000 = Rp26.000; EcoRide = Rp12.000 + 4 × Rp3.500 = Rp26.000.",
      "Untuk 4 jam: PedalGo Rp18.000, EcoRide Rp19.000, BikeKu Rp18.000. Jadi yang paling mahal EcoRide.",
      "EcoRide 5 jam = Rp12.000 + 3 × Rp3.500 = Rp22.500, bukan Rp22.000. Pernyataan benar adalah 1 dan 2.",
    ],
  },
  17: {
    concept:
      "Jika waktu pelayanan per nomor tetap, selisih waktu berbanding lurus dengan selisih nomor antrean.",
    trick:
      "Cari menit per nomor dari dua data pada loket yang sama, lalu kalikan selisih nomor tujuan.",
    steps: [
      "Dari gambar, nomor 12 sampai 20 berjarak 8 nomor dan memerlukan 40 menit.",
      "Waktu per nomor = 40 : 8 = 5 menit.",
      "Dari nomor 20 sampai 44 ada 24 nomor, sehingga waktu tunggu = 24 × 5 = 120 menit.",
      "Pukul 08.55 + 120 menit = 10.55.",
    ],
  },
  18: {
    concept:
      "Pola persegi membentuk bilangan segitiga: banyak persegi pola ke-n adalah 1 + 2 + … + n = n(n + 1)/2. Tinggi pola mengikuti banyak baris.",
    trick:
      "Gunakan rumus bilangan segitiga untuk jumlah seluruh persegi, tetapi hitung persegi pada baris dasar secara langsung.",
    steps: [
      "Pola ke-7: 7 × 8 : 2 = 28 persegi.",
      "Setiap baris tingginya 5 cm, jadi tinggi pola ke-9 = 9 × 5 = 45 cm.",
      "Baris paling bawah pola ke-10 memuat 10 persegi, bukan 11.",
      "Pola ke-8 berisi 8 × 9 : 2 = 36 persegi. Selisih dengan pola ke-7 adalah 36 − 28 = 8, bukan 9. Jadi pernyataan benar adalah 1 dan 2.",
    ],
  },
  19: {
    concept:
      "Pada dua garis sejajar yang dipotong garis transversal, sudut sehadap dan sudut dalam berseberangan besarnya sama. Sudut berpelurus jumlahnya 180°.",
    trick:
      "Cari sudut yang posisinya sehadap atau dalam berseberangan dengan 72° sebelum menggunakan pasangan berpelurus.",
    steps: [
      "Sudut b sehadap/dalam berseberangan dengan sudut 72° pada gambar.",
      "Maka b = 72°.",
      "Sudut yang berpelurus dengan 72° besarnya 180° − 72° = 108°.",
      "Pernyataan yang tepat adalah nilai b = 72°, pilihan B.",
    ],
  },
  20: {
    concept:
      "Tangga, dinding, dan lantai membentuk segitiga siku-siku. Panjang tangga menjadi sisi miring tetap.",
    trick:
      "Hitung tinggi sebelum dan sesudah kaki tangga bergeser, lalu cari selisih tingginya.",
    steps: [
      "Tinggi awal = √(5² − 3²) = √16 = 4 m.",
      "Kaki tangga digeser 1 m menjauhi dinding, jadi jarak barunya 3 + 1 = 4 m.",
      "Tinggi baru = √(5² − 4²) = √9 = 3 m.",
      "Ujung atas turun 4 − 3 = 1 m.",
    ],
  },
  21: {
    concept:
      "Pada bangun sebangun, panjang dan keliling berubah menurut faktor skala, sedangkan luas berubah menurut kuadrat faktor skala.",
    trick:
      "Temukan faktor skala dari sisi yang diketahui, lalu gunakan k untuk panjang dan k² untuk luas.",
    steps: [
      "Faktor skala = 27 : 18 = 1,5 = 3 : 2.",
      "Ukuran baru: 12 × 1,5 = 18 cm dan 18 × 1,5 = 27 cm.",
      "Perbandingan luas = 1,5² = 2,25, jadi pernyataan pertama benar.",
      "Keliling hanya menjadi 1,5 kali. Ukuran 16 × 24 cm juga tidak sesuai. Jadi pernyataan benar adalah 1 dan 3.",
    ],
  },
  22: {
    concept:
      "Jaring-jaring tabung terdiri dari satu persegi panjang sebagai selimut dan dua lingkaran sebagai alas serta tutup.",
    trick:
      "Pastikan kedua lingkaran menempel pada dua sisi panjang persegi panjang yang berlawanan.",
    steps: [
      "Selimut tabung dibuka menjadi persegi panjang.",
      "Alas dan tutup tabung menjadi dua lingkaran yang kongruen.",
      "Pada pilihan C, kedua lingkaran berada pada sisi panjang yang berlawanan.",
      "Jadi jaring-jaring yang benar adalah C.",
    ],
  },
  23: {
    concept:
      "Refleksi terhadap garis y = x menukar koordinat setiap titik: (x, y) menjadi (y, x).",
    trick:
      "Bandingkan koordinat titik asal dan bayangannya; jika posisinya tertukar, transformasinya refleksi pada y = x.",
    steps: [
      "A(1, 3) menjadi A′(3, 1): koordinatnya bertukar.",
      "B(4, 2) menjadi B′(2, 4), sesuai aturan (x, y) → (y, x).",
      "Titik C dan D juga mengikuti aturan yang sama.",
      "Transformasinya adalah refleksi terhadap garis y = x, pilihan D.",
    ],
  },
  24: {
    concept:
      "Luas yang dicat adalah luas seluruh dinding dikurangi bagian pintu dan jendela. Jumlah kaleng harus cukup menutup luas tersebut.",
    trick:
      "Hitung luas bersih dahulu; untuk tiap jenis cat, bulatkan jumlah kaleng ke atas sebelum membandingkan biaya.",
    steps: [
      "Luas dinding = 12 × 4 = 48 m².",
      "Luas pintu = 2 × 3 = 6 m²; dua jendela = 2 × (2 × 1,5) = 6 m².",
      "Luas yang dicat = 48 − 6 − 6 = 36 m².",
      "Biaya A: 9 × Rp22.000 = Rp198.000; B: 4 × Rp42.000 = Rp168.000; C: 3 × Rp80.000 = Rp240.000. Campuran 2C + 1A berharga Rp182.000. Pilihan termurah adalah cat B.",
    ],
  },
  25: {
    concept:
      "Dua ujung setengah lingkaran membentuk satu lingkaran penuh. Keliling lintasan adalah dua sisi lurus ditambah keliling lingkaran.",
    trick:
      "Gabungkan kedua setengah lingkaran terlebih dahulu agar tidak menghitung busur dua kali.",
    steps: [
      "Dua bagian lurus masing-masing 20 cm, totalnya 2 × 20 = 40 cm.",
      "Dua setengah lingkaran membentuk satu lingkaran dengan diameter 14 cm.",
      "Keliling lingkaran = πd = (22/7) × 14 = 44 cm.",
      "Keliling lintasan = 40 + 44 = 84 cm.",
    ],
  },
  26: {
    concept:
      "Volume air tetap saat dipindahkan. Volume tiga tabung identik adalah 3 × luas alas × tinggi air.",
    trick:
      "Samakan satuan dan bagi volume total dengan jumlah luas alas ketiga drum.",
    steps: [
      "Volume air di bak = 3/4 × 11 × 8 × 7 = 462 dm³.",
      "Jari-jari drum = 7 : 2 = 3,5 dm.",
      "Luas alas satu drum = (22/7) × 3,5² = 38,5 dm².",
      "Tinggi air = 462 : (3 × 38,5) = 4 dm.",
    ],
  },
  27: {
    concept:
      "Infografik memuat persentase, jumlah, dan perbandingan antarsemester. Pernyataan diuji dengan membaca data lalu menghitung selisih atau perbandingan yang diminta.",
    trick:
      "Pastikan satuan dan kategori tepat; persentase umur tidak boleh tertukar dengan jumlah pengunjung.",
    steps: [
      "Kelompok usia 18–50 tahun adalah 56%: pernyataan pertama benar.",
      "Jawa Barat 40% dan DKI Jakarta 25% dari 100 ribu, sehingga selisihnya 15 ribu: benar.",
      "Jawa Tengah = 15% × 100 ribu = 15 ribu, sedangkan Lainnya = 20% × 100 ribu = 20 ribu. Pernyataan kedua kali lipat salah.",
      "Kenaikan dari 92 ribu menjadi 100 ribu adalah 8 ribu, bukan 10 ribu. Urutan jawaban: Benar, Benar, Salah, Salah.",
    ],
  },
  28: {
    concept:
      "Median adalah nilai tengah data terurut; rata-rata data frekuensi dihitung dengan jumlah hasil kali nilai dan frekuensi dibagi jumlah data; jangkauan = maksimum − minimum.",
    trick:
      "Gunakan frekuensi kumulatif untuk menemukan posisi median dan kalikan setiap nilai dengan frekuensinya saat mencari rata-rata.",
    steps: [
      "Jumlah data = 3 + 5 + 8 + 6 + 2 = 24.",
      "Posisi ke-12 dan ke-13 berada pada nilai 4, jadi median = 4.",
      "Jumlah nilai = 2×3 + 3×5 + 4×8 + 5×6 + 6×2 = 95. Rata-rata = 95/24 ≈ 3,96.",
      "Nilai di bawah rata-rata adalah 2 dan 3, sebanyak 3 + 5 = 8 siswa. Jangkauan = 6 − 2 = 4. Urutan: Benar, Salah, Benar, Salah.",
    ],
  },
  29: {
    concept:
      "Sifat dominan muncul jika keturunan memiliki setidaknya satu alel dominan. Fenotipe putih memerlukan mm, sedangkan batang tinggi memerlukan T_.",
    trick:
      "Pilih kombinasi genotipe yang memenuhi kedua syarat sekaligus: mm dan memiliki T.",
    steps: [
      "Dari tabel terdapat 8 kombinasi keturunan yang sama peluangnya.",
      "Keturunan berbunga putih harus bergenotipe mm.",
      "Di antara genotipe mm, yang berbatang tinggi adalah mmTT dan mmTt; jumlahnya 3 kombinasi.",
      "Peluang = 3/8.",
    ],
  },
  30: {
    concept:
      "Frekuensi relatif kejadian = banyak kejadian yang diamati ÷ banyak seluruh percobaan.",
    trick:
      "Cari jumlah lemparan yang tidak masuk terlebih dahulu, lalu bagi dengan total lemparan Oki.",
    steps: [
      "Lemparan Oki seluruhnya 40 kali dan yang masuk 30 kali.",
      "Lemparan yang tidak masuk = 40 − 30 = 10 kali.",
      "Frekuensi relatif = 10/40 = 0,25.",
      "Jadi jawabannya adalah C, yaitu 0,25.",
    ],
  },
};
