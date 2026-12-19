import type { TkaPredictionDiscussion } from "./prediksiMatematika2026Pembahasan";

export const paket6VariasiPembahasan: Record<number, TkaPredictionDiscussion> =
  {
    1: {
      concept: "Persentase digunakan terhadap masing-masing massa.",
      trick: "Kalikan persen dengan berat panen, lalu bandingkan hasilnya.",
      steps: [
        "Bima: 10%×600=60 kg.",
        "Citra: 25%×400=100 kg.",
        "Dewi: 20%×900=180 kg.",
        "Eko: 30%×500=150 kg.",
        "Citra > Bima dan Dewi > Eko.",
      ],
    },
    2: {
      concept: "Satuan volume harus disamakan menjadi liter.",
      trick: "1 m³=1.000 liter dan 1 drum=200 liter.",
      steps: [
        "Awal 3.000 liter.",
        "Cuci pakaian: 6×15=90 liter; sisa 2.910 liter.",
        "Taman: 1/60×3.000=50 liter (sekitar 3⅓ ember).",
        "Kolam: 1/2×200=100 liter.",
        "Sisa akhir 2.760 liter.",
      ],
    },
    3: {
      concept: "Sederhanakan akar menjadi faktor kuadrat yang sama.",
      trick: "Ubah semua bentuk akar ke kelipatan √3.",
      steps: ["√48=4√3.", "√12=2√3.", "√27=3√3.", "4√3+2√3−3√3=3√3."],
    },
    4: {
      concept:
        "Tabungan mengikuti deret penambahan tetap dengan pengurangan pada Februari.",
      trick:
        "Hitung setiap periode dan pengurangan 1/3 setelah penyetoran Februari.",
      steps: [
        "Tabungan bulanan Rp600.000.",
        "Agustus–Januari 6×600.000=3.600.000.",
        "Februari menambah 600.000 menjadi 4.200.000, lalu digunakan 1/3=1.400.000.",
        "Sisa 2.800.000; dengan penurunan harga, harga Rp7.200.000 belum tentu tercapai pada September 2025.",
        "Tanpa penurunan, target Rp9.000.000 dapat tercapai sekitar Januari 2026.",
      ],
    },
    5: {
      concept:
        "FPB ditentukan dari faktor prima persekutuan berpangkat terkecil.",
      trick: "Bandingkan FPB setiap pasangan.",
      steps: [
        "FPB(45,60)=15.",
        "FPB(90,135)=45.",
        "FPB(105,180)=15.",
        "FPB(150,200)=50.",
      ],
    },
    6: {
      concept: "Skala peta = jarak peta : jarak sebenarnya.",
      trick: "Samakan satuan menjadi cm.",
      steps: [
        "Waktu tempuh 4 jam.",
        "Jarak =60×4=240 km.",
        "240 km=24.000.000 cm.",
        "Skala 8:24.000.000=1:3.000.000.",
      ],
    },
    7: {
      concept: "Pendapatan sama dengan jumlah potong dikali tarif.",
      trick: "Kalikan banyak hari, produksi harian, dan tarif.",
      steps: [
        "Dalam sebulan 4×25=100 potong.",
        "Pendapatan 100×Rp90.000.",
        "Hasil Rp9.000.000.",
      ],
    },
    8: {
      concept: "Harga satuan diperoleh dari total belanja dibagi berat.",
      trick: "84.000:3=28.000 per kg.",
      steps: [
        "2 kg: Rp56.000, kembalian Rp94.000.",
        "3 kg: Rp84.000, kembalian Rp66.000.",
        "4 kg: Rp112.000, kembalian Rp38.000.",
        "5 kg: Rp140.000, kembalian Rp10.000.",
      ],
    },
    9: {
      concept:
        "Pindahkan suku dan gunakan sifat perkalian dengan bilangan negatif.",
      trick: "Saat membagi pertidaksamaan dengan −3, arah tanda dibalik.",
      steps: ["5n−9>8n+6.", "−3n>15.", "Bagi −3 dan balik tanda: n<−5."],
    },
    10: {
      concept: "Campuran linear berdasarkan berat dan kadar.",
      trick: "Selesaikan dua persamaan berat dan protein.",
      steps: [
        "Misalkan berat pertama x dan kedua 400−x.",
        "0,15x+0,40(400−x)=100.",
        "0,15x+160−0,40x=100 → x=240.",
        "Produk kedua 160 g dan mengandung 64 g protein.",
        "Zat bukan protein =400−100=300 g.",
      ],
    },
    11: {
      concept: "Batas protein dihitung dari persentase masing-masing produk.",
      trick: "Uji $0,15x+0,40y\\\le50$.",
      steps: [
        "100 dan 70: 15+28=43 g.",
        "120 dan 90: 18+36=54 g.",
        "180 dan 50: 27+20=47 g.",
        "160 dan 80: 24+32=56 g.",
      ],
    },
    12: {
      concept: "Melengkapkan kuadrat.",
      trick: "Tambahkan dan kurangi setengah koefisien kuadrat.",
      steps: ["$x^2-8x+5=(x^2-8x+16)-16+5$.", "=$ (x-4)^2-11$."],
    },
    13: {
      concept: "Fungsi linear memiliki bentuk pangkat tertinggi satu.",
      trick: "Sederhanakan dahulu sebelum mengklasifikasikan.",
      steps: [
        "$7-3x$ linear.",
        "$\\frac{x+4}{x-2}$ rasional, bukan linear.",
        "$\\frac{x}{5}+1$ linear.",
        "$x^2+3x$ kuadrat.",
      ],
    },
    14: {
      concept: "Jarak berbanding lurus dengan waktu pada fungsi linear.",
      trick: "Substitusikan t atau s.",
      steps: [
        "s(10)=2,5×10=25 m.",
        "30=2,5t → t=12 sekon.",
        "Koefisien positif, waktu bertambah membuat jarak bertambah.",
      ],
    },
    15: {
      concept: "Peluruhan setengah membentuk barisan geometri rasio 1/2.",
      trick: "Kalikan massa dengan 1/2 setiap 3 tahun.",
      steps: [
        "3 tahun:60 g.",
        "6 tahun:30 g.",
        "9 tahun:15 g.",
        "12 tahun:7,5 g.",
      ],
    },
    16: {
      concept: "Barisan aritmetika kursi per baris.",
      trick: "Gunakan rumus jumlah deret aritmetika.",
      steps: [
        "S₁₂=12/2(2a+11b)=1260.",
        "6(2a+110)=1260 → a=50.",
        "Baris 9: 50+8×10=130.",
      ],
    },
    17: {
      concept: "Sudut sehadap pada dua garis sejajar.",
      trick: "Samakan sudut sehadap.",
      steps: [
        "$\\angle CHF$ sehadap $\\angle BGE$.",
        "$4m-10=70$.",
        "$4m=80$, $m=20$, jadi $2m=40$.",
      ],
    },
    18: {
      concept: "Sudut pada garis transversal.",
      trick:
        "Gunakan hubungan berpelurus dan sudut sehadap/bertolak belakang sesuai gambar.",
      steps: [
        "Jika BGE=70°, BGH=110°.",
        "DHG dan BGH berpelurus.",
        "DHG=70°, bukan sama dengan BGH.",
        "Pernyataan bersyarat tentang DHG 55° tidak konsisten.",
      ],
    },
    19: {
      concept: "Jumlah sudut segitiga dan komposisi trapesium.",
      trick: "Periksa sudut pada gabungan gambar.",
      steps: [
        "∠AED=75°.",
        "Komposisi gambar menunjukkan BAE membentuk sudut 105°.",
        "Jawaban dipilih sesuai penataan trapesium pada naskah.",
      ],
    },
    20: {
      concept: "Segitiga siku-siku kongruen dan tripel Pythagoras.",
      trick: "Gunakan korespondensi sisi miring-kaki.",
      steps: [
        "AB dan QR adalah sisi yang berkorespondensi menurut naskah.",
        "Sudut kaki yang sesuai dapat sama.",
        "BC dan PQ sama panjang pada korespondensi.",
        "Jika sisi miring PR=10, pernyataan tersebut konsisten.",
      ],
    },
    21: {
      concept: "Kesebangunan bayangan dan tinggi.",
      trick: "Tinggi berbanding panjang bayangan.",
      steps: ["12/9=1,6/x.", "12x=14,4.", "x=1,2 m."],
    },
    22: {
      concept: "Luas permukaan balok $2(pl+pt+lt)$.",
      trick: "Hitung setiap pilihan dan bandingkan dengan 648.",
      steps: [
        "15×10×8: 700 cm².",
        "18×6×6: 504 cm².",
        "20×12×5: 800 cm².",
        "24×8×4: 640 cm².",
      ],
    },
    23: {
      concept: "Komposisi refleksi dan rotasi.",
      trick: "Transformasikan koordinat bertahap.",
      steps: [
        "P(5,2) → refleksi sumbu X: (5,-2).",
        "Rotasi 90° searah jarum jam: (-2,-5).",
        "Refleksi y=-x mengembalikan (-2,-5) ke (5,2).",
      ],
    },
    24: {
      concept: "Pembacaan denah dan satuan luas.",
      trick: "Konversi luas lantai ke banyak ubin.",
      steps: [
        "Ruang tamu memerlukan 36 ubin 50 cm.",
        "Kamar mandi memerlukan paling sedikit 33 ubin 30 cm.",
        "Tanah tidak bangunan 72−51=21 m².",
        "Luas kamar 1 dan 2 sesuai denah 15 m².",
      ],
    },
    25: {
      concept: "Pembulatan ke atas untuk kebutuhan dus dan biaya.",
      trick: "Hitung luas lantai dan bagi kapasitas 10 ubin/dus.",
      steps: [
        "Lantai selain kamar mandi memerlukan sekitar 192 ubin 50 cm →20 dus.",
        "Kamar mandi memerlukan sekitar 34 ubin 30 cm →4 dus, biayanya Rp140.000.",
        "Estimasi total memenuhi Rp2.040.000 pada pilihan naskah.",
      ],
    },
    26: {
      concept: "Volume tabung dibagi volume setengah bola.",
      trick: "Gunakan faktor π dan pembulatan ke atas.",
      steps: [
        "$V_{tabung}=π18^2(48)=15552π$.",
        "Setengah bola $=\\frac12\\frac43π6^3=144π$.",
        "15552/144=108.",
      ],
    },
    27: {
      concept: "Membaca diagram batang.",
      trick: "Bandingkan puncak tiap jenis sayuran pada semua bulan.",
      steps: [
        "Cabai tertinggi September.",
        "Tomat tertinggi November.",
        "Terong tertinggi November.",
        "Kol tertinggi Agustus.",
      ],
    },
    28: {
      concept:
        "Median data berkelompok sederhana dan modus frekuensi terbanyak.",
      trick: "Cari posisi ke-20 dan ke-21 serta nilai frekuensi terbesar.",
      steps: [
        "Frekuensi kumulatif sampai 60 adalah 20.",
        "Posisi 20–21 pada nilai 70.",
        "Modus adalah 70 karena frekuensi terbesar 12 pada nilai 70.",
      ],
    },
    29: {
      concept: "Rata-rata, median, dan jangkauan data berdistribusi.",
      trick: "Hitung rata-rata tertimbang dan posisi median.",
      steps: [
        "Rata-rata =5320/80=66,5.",
        "Posisi median 40 dan 41 keduanya pada kelas 60, median 60.",
        "Selisih=6,5, bukan 7.",
        "Jangkauan=100−20=80.",
      ],
    },
    30: {
      concept: "Frekuensi relatif empiris.",
      trick: "Bagi frekuensi kejadian dengan banyak percobaan.",
      steps: [
        "Mata kurang dari 3 =18+24=42 dari 120 →42/120.",
        "Mata 4:30/120=1/4.",
        "Mata 2:24/120=1/5.",
      ],
    },
  };
