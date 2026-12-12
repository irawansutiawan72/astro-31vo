import type { TkaPredictionDiscussion } from "./prediksiMatematika2026Paket2Pembahasan";

export const tryOut2Explanations: Record<number, TkaPredictionDiscussion> = {
  1: {
    concept: "Diskon \"gratis menu termurah\" mengurangi total sebesar harga menu yang paling murah.",
    trick: "Jumlah pesanan pas 5 menu, jadi langsung kurangi satu jus (termurah).",
    steps: ["Total sebelum diskon = 120.000 + 2 × 25.000 + 2 × 30.000 = Rp230.000.", "Menu termurah = jus alpukat Rp25.000.", "Tagihan = 230.000 − 25.000 = Rp205.000."],
  },
  2: {
    concept: "Taksiran membulatkan bilangan agar perhitungan cepat.",
    trick: "Bulatkan 118 menjadi 120 dan 24.500 menjadi 25.000.",
    steps: ["Taksiran = 120 × 25.000 = Rp3.000.000.", "Nilai sebenarnya sedikit di bawah taksiran (Rp2.891.000).", "Jadi lebih dari Rp2.500.000 dan mendekati Rp3.000.000.", "Pernyataan yang benar: kedua, ketiga, dan keempat."],
  },
  3: {
    concept: "Faktor persekutuan adalah bilangan yang membagi habis semua bilangan yang diberikan.",
    trick: "Hitung dulu nilai A, B, C. Ternyata ketiganya sama.",
    steps: ["A = 400 − 16 = 384.", "B = 225 + 159 = 384.", "C = 32 × 12 = 384 = 2⁷ × 3.", "24, 48, dan 8 membagi habis 384, sedangkan 84 tidak (memuat faktor 7)."],
  },
  4: {
    concept: "Perbandingan dinyatakan dalam bagian yang sama besar.",
    trick: "Cari nilai 1 bagian lebih dulu.",
    steps: ["Adi + Budi = 3 + 4 = 7 bagian = 56 kg.", "1 bagian = 8 kg.", "Selisih Candra dan Budi = 5 − 4 = 1 bagian = 8 kg."],
  },
  5: {
    concept: "Perbandingan senilai: makin berat telur, makin besar harganya.",
    trick: "1 kg = 4 × 250 g, jadi 1 kg = Rp28.000.",
    steps: ["2¼ kg = 2.250 gram.", "2.250 ÷ 250 = 9 satuan.", "Harga = 9 × 7.000 = Rp63.000."],
  },
  6: {
    concept: "Jarak = kecepatan × waktu, lalu bensin sebanding dengan jarak.",
    trick: "Dari 07.15 ke 08.45 adalah 1,5 jam.",
    steps: ["Waktu = 1,5 jam.", "Jarak = 60 × 1,5 = 90 km.", "Bensin = 90/60 × 2 = 3 liter."],
  },
  7: {
    concept: "Susun jadwal tiap tahap secara berurutan.",
    trick: "Tulis garis waktu: 10.00, 10.15, 10.35, 10.45.",
    steps: ["Verifikasi: 10.00 sampai 10.15.", "Wawancara dan foto: 10.15 sampai 10.35, jadi pukul 10.30 sedang di tahap ini.", "Pembayaran: 10.35 sampai 10.45.", "Wawancara paling lama (20 menit). Jika terlambat 5 menit, selesai 10.50, bukan 11.00."],
  },
  8: {
    concept: "Fungsi linear f(x) = ax + b, dengan a sebagai tarif per km.",
    trick: "a = selisih biaya dibagi selisih jarak.",
    steps: ["a = (24.000 − 15.000) ÷ (5 − 2) = 3.000.", "b = 15.000 − 2 × 3.000 = 9.000.", "f(10) = 30.000 + 9.000 = Rp39.000."],
  },
  9: {
    concept: "Beban kerja (orang-hari) tetap, sehingga pekerja = beban ÷ hari.",
    trick: "Perbandingan berbalik nilai: waktu lebih singkat, pekerja lebih banyak.",
    steps: ["Beban kerja = 18 × 40 = 720 orang-hari.", "Pekerja = 720 ÷ 30 = 24 orang."],
  },
  10: {
    concept: "Sisa beban = total beban − beban yang sudah dikerjakan.",
    trick: "Gunakan satuan orang-hari untuk semua perhitungan.",
    steps: ["18 × 40 = 720 orang-hari, Benar.", "Setelah 10 hari: 720 − 180 = 540, Benar.", "36 pekerja selesai dalam 720 ÷ 36 = 20 hari, bukan 15. Salah."],
  },
  11: {
    concept: "Saat pekerjaan terhenti, sisa beban harus dibagi dengan sisa hari efektif.",
    trick: "Jumlah pekerja selalu dibulatkan ke atas.",
    steps: ["Sisa waktu rencana = 40 − 15 = 25 hari.", "Waktu efektif = 25 − 5 = 20 hari.", "Sisa beban = 720 − 18 × 15 = 450 orang-hari.", "Pekerja = 450 ÷ 20 = 22,5 sehingga perlu 23 orang, bukan 22.", "Pernyataan yang benar: pertama, kedua, dan ketiga."],
  },
  12: {
    concept: "Sifat distributif: ab + ac = a(b + c).",
    trick: "Keluarkan faktor yang sama, yaitu (2x + 1).",
    steps: ["(2x + 1)[(y + 5) + (4 − y)].", "= (2x + 1)(9).", "= 9(2x + 1)."],
  },
  13: {
    concept: "\"Tidak lebih dari\" ditulis dengan tanda ≤.",
    trick: "Cek biaya untuk 3 jam dan 4 jam.",
    steps: ["Model: 35.000x + 10.000 ≤ 120.000.", "x ≤ 3,14 sehingga maksimal 3 jam penuh.", "4 jam = Rp150.000, melebihi anggaran.", "Tambahan 1 jam hanya Rp35.000, bukan Rp45.000."],
  },
  14: {
    concept: "Solusi SPL memenuhi setiap persamaan.",
    trick: "Substitusikan x = 3 dan y = 1.",
    steps: ["4(3) − a(1) = 10, sehingga a = 2. Benar.", "b(3) + 2(1) = 12, sehingga b = 10/3, bukan kelipatan 4. Salah.", "a × b = 20/3, bukan 8. Salah."],
  },
  15: {
    concept: "Nilai fungsi diperoleh dengan mengganti x.",
    trick: "Waktu persiapan 15 menit hanya dihitung sekali.",
    steps: ["f(50) = 2 × 50 + 15.", "= 115 menit."],
  },
  16: {
    concept: "Pola bilangan persegi: suku ke-n = n².",
    trick: "Perhatikan 1, 4, 9, 16 adalah bilangan kuadrat.",
    steps: ["Pola ke-7 = 7².", "= 49 segitiga satuan."],
  },
  17: {
    concept: "Barisan aritmetika: Uₙ = a + (n − 1)b.",
    trick: "Selisih dua suku = selisih nomor suku × beda.",
    steps: ["a = 2.000 dan b = 400.", "U₄ = 2.000 + 3 × 400 = 3.200. Benar.", "U₈ = 2.000 + 7 × 400 = 4.800. Benar.", "U₇ − U₃ = 4 × 400 = 1.600. Benar."],
  },
  18: {
    concept: "Dua bangun sebangun memiliki perbandingan sisi yang sama.",
    trick: "Cari ukuran foto dulu, baru sisa karton di bawah.",
    steps: ["Lebar foto = 30 − 3 − 3 = 24 cm.", "Tinggi foto = 24 × 40/30 = 32 cm.", "Sisa bawah = 40 − 32 − 1 = 7 cm."],
  },
  19: {
    concept: "Pada segitiga siku-siku dengan garis tinggi: AC² = CD × BC dan AB² = BD × BC.",
    trick: "Ingat tripel 15, 20, 25.",
    steps: ["BD = 25 − 16 = 9 cm. Benar.", "AC = √(16 × 25) = 20 cm. Benar.", "AB = √(9 × 25) = 15 cm. Benar."],
  },
  20: {
    concept: "Luas rumput = luas lapangan − luas kolam.",
    trick: "Jari-jari 7 cocok dengan π = 22/7.",
    steps: ["Luas dua kolam = 2 × 22/7 × 7² = 308 m². Benar.", "Luas rumput = 600 − 308 = 292 m², lebih kecil dari 308. Salah.", "Kolam diperkecil membuat area rumput bertambah. Benar."],
  },
  21: {
    concept: "Luas dinding = persegi panjang + segitiga.",
    trick: "Hitung kebutuhan cat dalam kg, lalu ubah ke jumlah kaleng.",
    steps: ["Luas = 6 × 3 + ½ × 6 × 2 = 24 m². Benar.", "Cat A: 24 ÷ 6 = 4 kg = 2 kaleng. Benar.", "Biaya A = Rp100.000; Cat B 3 kg = 1 kaleng Rp70.000. B lebih murah. Salah."],
  },
  22: {
    concept: "Banyak kemasan = luas karton ÷ luas permukaan prisma, dibulatkan ke bawah.",
    trick: "Luas prisma = 2 × luas alas + keliling alas × tinggi.",
    steps: ["Luas alas = ½ × 6 × 8 = 24 cm².", "Luas permukaan = 2 × 24 + 24 × 20 = 528 cm².", "Luas karton = 60 × 90 = 5.400 cm².", "5.400 ÷ 528 = 10,2 sehingga maksimal 10 buah."],
  },
  23: {
    concept: "Rotasi 90° berlawanan arah jarum jam: (x, y) menjadi (−y, x).",
    trick: "Tukar posisi x dan y, lalu ubah tanda bilangan pertama.",
    steps: ["C(5, −7).", "C’ = (7, 5)."],
  },
  24: {
    concept: "Aturan rotasi 90° berlawanan arah jarum jam: (x, y) menjadi (−y, x).",
    trick: "Uji satu titik, misalnya A(−4, 1) menjadi (−1, −4).",
    steps: ["A, B, C semuanya memenuhi (x, y) menjadi (−y, x).", "Jadi rotasi 90° berlawanan arah jarum jam. Pernyataan 1 dan 3 benar.", "Rotasi tidak mengubah luas."],
  },
  25: {
    concept: "Volume air tetap saat dipindahkan.",
    trick: "π pada kedua ruas dapat dicoret.",
    steps: ["Volume setengah bola = ⅔ π × 6³ = 144π.", "Volume tabung = π × 4² × t = 16πt.", "t = 144 ÷ 16 = 9 cm."],
  },
  26: {
    concept: "Rata-rata = jumlah data ÷ banyak data.",
    trick: "Baca tiap batang: 50, 60, 70, 60, 40.",
    steps: ["Selisih Rabu dan Jumat = 30 kg. Benar.", "Total = 280 kg. Benar.", "Selasa = Kamis = 60 kg. Benar.", "Rata-rata = 280 ÷ 5 = 56 kg, bukan 60. Salah."],
  },
  27: {
    concept: "Jumlah seluruh persentase diagram lingkaran adalah 100%.",
    trick: "Sudut siku-siku berarti komputer 25%.",
    steps: ["Kesehatan = 100% − 25% − 20% − 22% − 15% = 18%.", "Total buku = 200 ÷ 20% = 1.000.", "Kesehatan = 18% × 1.000 = 180 eksemplar."],
  },
  28: {
    concept: "Jumlah berat = rata-rata × banyak buah.",
    trick: "Cari berat yang masih kurang untuk dua jeruk.",
    steps: ["Target = 10 × 150 = 1.500 gram.", "Sudah ada = 2 × 170 + 5 × 150 + 130 = 1.220 gram.", "Kurang = 280 gram = 130 + 150.", "Pilih 1 jeruk kecil dan 1 jeruk sedang."],
  },
  29: {
    concept: "Frekuensi harapan = peluang × banyak percobaan.",
    trick: "Kurangi jumlah cacat dari total.",
    steps: ["Baterai cacat = 0,02 × 500 = 10.", "Baterai baik = 500 − 10 = 490."],
  },
  30: {
    concept: "Frekuensi relatif = banyak kejadian ÷ banyak percobaan.",
    trick: "Hitung gagal = uji − berhasil.",
    steps: ["Tahap 1 gagal 5/50 = 0,1 dan Tahap 2 gagal 15/150 = 0,1. Sama.", "Peluang berhasil = 180/200 = 0,9.", "500 uji diperkirakan gagal 50 kali, bukan 100.", "Pernyataan yang benar: pertama dan kedua."],
  },
};
