import type { TkaPredictionDiscussion } from "./prediksiMatematika2026Paket2Pembahasan";

export const tkaPrediksiMatematika2026Paket4Pembahasan: Record<
  number,
  TkaPredictionDiscussion
> = {
  1: {
    concept: "Kelipatan persekutuan menentukan waktu kegiatan yang berulang bersamaan.",
    trick: "Gunakan KPK untuk mencari jeda, lalu hitung tanggal kegiatan dengan teliti.",
    steps: [
      "KPK(4,6)=12 hari, jadi kedua kegiatan bertepatan setiap 12 hari.",
      "Pertemuan sebelumnya sebelum 15 Maret adalah 15−12=3 Maret.",
      "Jadwal renang bulan Maret: 3, 7, 11, 15, 19, 23, 27, dan 31 Maret, sebanyak 8 kali.",
      "Jadwal bulu tangkis bulan April: 2, 8, 14, 20, dan 26 April, sebanyak 5 kali.",
    ],
  },
  2: {
    concept: "Waktu kejadian bersama dicari dengan KPK, sedangkan banyak kedipan dihitung secara inklusif.",
    trick: "Untuk kejadian berulang, hitung kejadian awal sebagai kejadian pertama.",
    steps: [
      "KPK(30,45,60)=180 detik=3 menit.",
      "Kejadian ke-11 terjadi 10 jeda setelah 08.15, yaitu pukul 08.45.",
      "Dalam 15 menit ada 900÷45=20 jeda lampu hijau, ditambah kedipan awal menjadi 21 kali.",
      "Jadi urutannya Benar, Benar, Salah.",
    ],
  },
  3: {
    concept: "FPB menentukan jumlah paket identik terbanyak yang dapat dibuat tanpa sisa.",
    trick: "Bagi setiap jumlah barang dengan FPB-nya untuk menemukan isi per paket.",
    steps: [
      "FPB(24,36)=12, jadi dapat dibuat 12 paket.",
      "Setiap paket berisi 24÷12=2 buku.",
      "Setiap paket berisi 36÷12=3 pulpen.",
    ],
  },
  4: {
    concept: "Skor total merupakan jumlah nilai benar, salah, dan kosong.",
    trick: "Soal kosong bernilai nol, sedangkan soal salah mengurangi skor.",
    steps: [
      "Skor dari jawaban benar =31×4=124.",
      "Pengurangan skor dari jawaban salah =6×1=6.",
      "Skor akhir =124−6=118, yaitu pilihan C.",
    ],
  },
  5: {
    concept: "Diskon dihitung dari harga label, sedangkan persentase untung dibandingkan dengan modal.",
    trick: "Kurangi diskon dahulu, lalu bandingkan hasilnya dengan harga beli.",
    steps: [
      "Harga setelah diskon 20% =250.000×80%=Rp200.000,00.",
      "Untung =200.000−160.000=Rp40.000,00 atau 25% dari modal.",
      "Harga setelah diskon 30% =250.000×70%=Rp175.000,00, masih lebih tinggi dari modal.",
      "Sepuluh jaket dengan diskon 20% menghasilkan 10×Rp200.000,00=Rp2.000.000,00.",
    ],
  },
  6: {
    concept: "Jumlah kursi membentuk barisan aritmetika.",
    trick: "Gunakan rumus suku ke-n dan jumlah n suku, bukan menghitung baris satu per satu.",
    steps: [
      "Baris ke-10: U₁₀=14+9×3=41 kursi.",
      "Baris ke-20 berisi 14+19×3=71 kursi.",
      "Kapasitas =20/2×(14+71)=850 kursi.",
      "40% kapasitas adalah 340 kursi, dengan pendapatan Rp17.000.000,00.",
      "Baris ke-7 berisi 14+6×3=32 kursi, cukup untuk 30 siswa.",
    ],
  },
  7: {
    concept: "Pelipatan berkala membentuk pertumbuhan eksponensial.",
    trick: "Banyak pelipatan sama dengan waktu dibagi lama setiap periode.",
    steps: [
      "Dalam 60 menit terjadi 60÷15=4 pelipatan: 20×2⁴=320.",
      "Dalam 105 menit terjadi 7 pelipatan: 20×2⁷=2.560.",
      "Dalam 90 menit terjadi 6 pelipatan: 20×2⁶=1.280.",
      "Setelah 25% mati, tersisa 75%×1.280=960, tidak lebih dari 1.000.",
    ],
  },
  8: {
    concept: "Jumlah n suku deret aritmetika bergantung pada suku pertama dan beda.",
    trick: "Gunakan dua nilai jumlah untuk membentuk persamaan dan mengeliminasi suku pertama.",
    steps: [
      "S₆=3(2a+5d)=90, sehingga 2a+5d=30.",
      "S₁₀=5(2a+9d)=230, sehingga 2a+9d=46.",
      "Selisih persamaan memberi 4d=16, jadi d=4 dan a=5.",
      "Uₙ=5+(n−1)4=4n+1, sehingga U₁₀=41.",
      "Sₙ=n/2(10+4n−4)=2n²+3n.",
    ],
  },
  9: {
    concept: "Tangga bertingkat memakai bilangan segitiga, yaitu jumlah 1 sampai banyak tingkat.",
    trick: "Jumlah balok tidak sama dengan tinggi tangga; tinggi ditentukan oleh tingkat paling atas.",
    steps: [
      "Sepuluh tingkat memakai 1+2+…+10=10×11/2=55 balok.",
      "36 balok membentuk 8 tingkat karena 8×9/2=36.",
      "Tinggi tangga =8×20 cm=160 cm=1,6 m, bukan 1,8 m.",
      "Biaya untuk 55 balok =55×Rp40.000,00=Rp2.200.000,00.",
    ],
  },
  10: {
    concept: "Sudut bertolak belakang memiliki besar yang sama.",
    trick: "Samakan kedua ekspresi sudut, lalu selesaikan persamaan linear.",
    steps: [
      "3x−15=x+45.",
      "2x=60, sehingga x=30.",
    ],
  },
  11: {
    concept: "Garis sejajar membentuk sudut sehadap dan sudut berpelurus.",
    trick: "Tandai pasangan sudut pada gambar sebelum menyusun persamaan.",
    steps: [
      "Sudut 115° dan (3x+5)° berpelurus: 115+3x+5=180, sehingga x=20.",
      "Sudut sehadap yang ditandai y sama dengan 65°.",
      "∠ECD=65° dan ∠AHG=65°, jumlahnya 130°.",
      "∠AHC=115°, maka sudut pelurusnya 180−115=65°, bukan 115°.",
    ],
  },
  12: {
    concept: "Tinggi gedung, jarak mendatar, dan jarak pandang membentuk segitiga siku-siku.",
    trick: "Gunakan Teorema Pythagoras untuk setiap jarak mendatar.",
    steps: [
      "Jarak kaki gedung ke B =√(26²−24²)=√100=10 m.",
      "Jarak kaki gedung ke A =√(40²−24²)=√1.024=32 m.",
      "Jarak kedua mobil =32−10=22 m, bukan 24 m.",
    ],
  },
  13: {
    concept: "Panjang sisi pada dua segitiga siku-siku dapat dicari dengan Teorema Pythagoras.",
    trick: "Cari BC terlebih dahulu; sisi itu menjadi salah satu kaki segitiga BCD.",
    steps: [
      "BC=√(AB²+AC²)=√(8²+6²)=10 cm.",
      "CD=√(BD²−BC²)=√(26²−10²)=24 cm.",
      "Keliling ABDC=AB+BD+DC+CA=8+26+24+6=64 cm.",
      "Luas gabungan =½×8×6+½×10×24=24+120=144 cm².",
    ],
  },
  14: {
    concept: "Pada segitiga siku-siku, kuadrat kedua sisi siku-siku berjumlah kuadrat sisi miring.",
    trick: "Sederhanakan persamaan Pythagoras agar suku x² saling menghapus.",
    steps: [
      "12²+(x−4)²=(x+4)².",
      "144+x²−8x+16=x²+8x+16, sehingga 16x=144.",
      "x=9, maka BC=5 cm dan AC=13 cm.",
      "Keliling=12+5+13=30 cm.",
    ],
  },
  15: {
    concept: "Tinggi pada sisi miring segitiga siku-siku membagi hipotenusa dan menghasilkan hubungan kaki²=hipotenusa×proyeksi kaki.",
    trick: "Gunakan QR=QS+SR, lalu hitung masing-masing kaki melalui teorema proyeksi.",
    steps: [
      "QR=18+32=50 cm.",
      "PQ²=QS×QR=18×50=900, jadi PQ=30 cm.",
      "PR²=SR×QR=32×50=1.600, jadi PR=40 cm.",
      "Selisih panjangnya 40−30=10 cm.",
    ],
  },
  16: {
    concept: "Bangun yang sebangun memiliki perbandingan sisi bersesuaian yang sama.",
    trick: "Cari lebar foto dari dua margin samping, lalu gunakan rasio 3:4.",
    steps: [
      "Lebar foto=30−3−3=24 cm.",
      "Rasio karton 30:40=3:4, jadi tinggi foto=24×4/3=32 cm.",
      "Luas karton=30×40=1.200 cm² dan luas foto=24×32=768 cm².",
      "Luas yang tidak tertutup=1.200−768=432 cm².",
    ],
  },
  17: {
    concept: "Kesebangunan mempertahankan perbandingan panjang dan lebar.",
    trick: "Hitung ukuran horizontal lukisan terlebih dahulu dari sisa sisi kiri dan kanan.",
    steps: [
      "Lebar lukisan SR=60−5−5=50 cm.",
      "Rasio lukisan 60:90=2:3, maka tinggi lukisan=50×3/2=75 cm.",
      "Sisa bawah x=90−5−75=10 cm.",
      "Luas lukisan=50×75=3.750 cm²; area bawah lukisan=60×10=600 cm².",
    ],
  },
  18: {
    concept: "Dilatasi berpusat di (h,k) mengubah (x,y) menjadi (h+r(x−h), k+r(y−k)); refleksi pada garis vertikal mengubah absis.",
    trick: "Lakukan dilatasi terlebih dahulu, baru cerminkan hasilnya terhadap x=4.",
    steps: [
      "Setelah dilatasi pusat (1,1) dengan faktor 2, A′=(2a−1,5).",
      "Refleksi terhadap x=4 memberi absis 8−(2a−1)=9−2a.",
      "Karena A″=(3,b), diperoleh 9−2a=3 sehingga a=3, dan b=5.",
      "a+b=3+5=8.",
    ],
  },
  19: {
    concept: "Translasi menambahkan vektor, refleksi sumbu-X mengubah tanda ordinat, dan rotasi 90° berlawanan arah jarum jam memakai (x,y)→(−y,x).",
    trick: "Terapkan aturan koordinat secara langsung pada setiap titik.",
    steps: [
      "P(1,1)+(−5,2)=(−4,3), benar.",
      "Refleksi R(4,3) terhadap sumbu-X menghasilkan (4,−3), benar.",
      "Rotasi Q(4,1) 90° berlawanan arah jarum jam menghasilkan (−1,4), bukan (1,−4).",
    ],
  },
  20: {
    concept: "Umur yang berubah beberapa tahun dapat dibandingkan dengan jumlah umur saat ini.",
    trick: "Jika dua orang sama-sama mundur tiga tahun, jumlah umur mereka berkurang enam tahun.",
    steps: [
      "Jumlah umur sekarang=70+3+3=76 tahun.",
      "Misalkan umur Bu Wati w; umur Pak Budi w+4.",
      "w+(w+4)=76, jadi w=36.",
      "Enam tahun lagi umur Bu Wati=36+6=42 tahun.",
    ],
  },
  21: {
    concept: "Harga dua barang dapat ditentukan dengan sistem persamaan linear dua variabel.",
    trick: "Eliminasi salah satu variabel, kemudian substitusikan harga satuan yang ditemukan.",
    steps: [
      "Misalkan harga buku b dan pensil p dalam ribuan rupiah.",
      "Persamaannya 2b+3p=19 dan 4b+p=23.",
      "Diperoleh b=5 dan p=3.",
      "Harga 5 buku dan 4 pensil=5×5+4×3=37 ribu rupiah.",
    ],
  },
  22: {
    concept: "Gradien dihitung dari perubahan y dibagi perubahan x; gradien garis tegak lurus adalah negatif kebalikan.",
    trick: "Ambil titik potong sumbu dari grafik sebagai pasangan koordinat yang mudah dibaca.",
    steps: [
      "Garis ℓ melalui (0,8) dan (6,0).",
      "Gradiennya (0−8)/(6−0)=−4/3.",
      "Persamaan melalui (0,8): y=−4x/3+8, setara dengan 4x+3y=24.",
      "Gradien garis tegak lurus g adalah 3/4, bukan 4/3.",
    ],
  },
  23: {
    concept: "Nilai hasil kali fungsi adalah hasil kali nilai kedua fungsi pada input yang sama.",
    trick: "Hitung f(3) dan g(3) terpisah agar tidak keliru menafsirkan notasi.",
    steps: [
      "f(3)=3²+2(3)−1=14.",
      "g(3)=3(3)+1=10.",
      "(f·g)(3)=14×10=140.",
    ],
  },
  24: {
    concept: "Konsumsi sebanding dengan jumlah kelinci dan lama waktu.",
    trick: "Cari konsumsi seekor kelinci per hari, lalu hitung stok dalam jumlah hari.",
    steps: [
      "Konsumsi per ekor per minggu=8,4÷12=0,7 kg.",
      "Per hari=0,7÷7=0,1 kg=100 gram.",
      "Delapan kelinci memerlukan 8×0,7=5,6 kg per minggu.",
      "Kebutuhan harian kelompok=8×0,1=0,8 kg; stok 24 kg bertahan 30 hari, jadi cukup untuk 28 hari.",
    ],
  },
  25: {
    concept: "Jumlah pekerja dan lama pengerjaan berbanding terbalik untuk pekerjaan tetap.",
    trick: "Pertahankan hasil kali pekerja×hari.",
    steps: [
      "Total pekerjaan=15×24=360 hari-orang.",
      "Pekerja yang diperlukan untuk 18 hari=360÷18=20 orang.",
      "Tambahan pekerja=20−15=5 orang.",
    ],
  },
  26: {
    concept: "Persentase pada diagram lingkaran dapat diubah menjadi jumlah orang dengan mengalikan total data.",
    trick: "Gunakan persentase satu kategori yang diketahui untuk menemukan total siswa.",
    steps: [
      "120 siswa=30%, sehingga jumlah siswa=120÷0,30=400.",
      "Diantar motor=20%×400=80 siswa.",
      "Diantar mobil=10% dari total.",
      "Naik angkot=15%×400=60 siswa, bukan 75.",
    ],
  },
  27: {
    concept: "Peluang teoretis adalah banyak hasil yang diinginkan dibagi banyak hasil yang sama mungkin; frekuensi relatif memakai hasil percobaan.",
    trick: "Hitung banyak juring setiap warna dari diagram sebelum menentukan peluang.",
    steps: [
      "Ada 3 juring merah dari 8, jadi peluang merah=3/8.",
      "Warna biru ada 2 juring dan hijau 1, sehingga peluang biru atau hijau=3/8.",
      "Warna kuning ada 2 juring; frekuensi harapan dalam 80 putaran=80×2/8=20.",
      "Frekuensi relatif merah=18/40=0,45, bukan 0,375.",
    ],
  },
  28: {
    concept: "Median, modus, dan jangkauan ditentukan dari distribusi frekuensi.",
    trick: "Gunakan jumlah seluruh frekuensi untuk menemukan x sebelum mencari median.",
    steps: [
      "2x+7+12+9+2=40, sehingga x=5.",
      "Frekuensi kumulatif sampai nilai 5 adalah 12; nilai 6 menempati urutan ke-13 sampai ke-24.",
      "Data ke-20 dan ke-21 bernilai 6, jadi median=6 dan modus=6.",
      "Jangkauan=9−4=5, bukan 6.",
    ],
  },
  29: {
    concept: "Jaring-jaring kubus menentukan pasangan sisi berhadapan setelah dilipat; luas permukaan terdiri dari enam persegi.",
    trick: "Gunakan sisi tengah sebagai acuan lipatan untuk menemukan pasangan sisi yang berlawanan.",
    steps: [
      "Saat dilipat, sisi A berhadapan dengan C dan sisi E berhadapan dengan F.",
      "Luas permukaan=6×6²=216 cm².",
      "Jaring-jaring terdiri atas enam persegi dengan lima sisi pertemuan; batas luarnya memiliki 24−2×5=14 rusuk.",
      "Keliling jaring-jaring=14×6=84 cm, bukan 72 cm.",
    ],
  },
  30: {
    concept: "Skala 1:100 mengubah ukuran pada denah dalam sentimeter menjadi ukuran sebenarnya dalam meter.",
    trick: "Setiap panjang 1 cm pada denah menjadi 1 m sebenarnya; hitung tiap bidang sebagai persegi panjang.",
    steps: [
      "Lahan berukuran 8 m×10 m, luasnya 80 m².",
      "Setiap kamar tidur berukuran 4 m×3 m=12 m²; total keduanya 24 m².",
      "Teras berukuran 5 m×1 m=5 m².",
      "Carport berukuran 3 m×2 m, bukan 3 m×3 m.",
    ],
  },
};
