export const SD_ANIMATED_BOOK_TOPIC_ROUTES: Record<string, string> = {
  "Membilang benda 1 sampai 5": "/buku-animasi-matematika/sd/membilang-benda-1-sampai-5",
};

export const SD_ANIMATED_BOOK_TOPICS = [
  {
    grade: 1,
    chapters: [
      {
        title: "Membilang sampai 10",
        topics: [
          "Membilang benda 1 sampai 5",
          "Membilang benda 6 sampai 10",
          "Membaca dan menulis lambang bilangan 1 sampai 10",
          "Membandingkan banyak benda (lebih banyak, lebih sedikit, sama banyak)",
          "Mengurutkan bilangan",
        ],
      },
      {
        title: "Membilang sampai 20",
        topics: [
          "Membilang 11 sampai 15",
          "Membilang 16 sampai 20",
          "Membaca dan menulis lambang bilangan 11 sampai 20",
          "Membandingkan dan mengurutkan bilangan sampai 20",
        ],
      },
      {
        title: "Penjumlahan dan pengurangan sampai 10",
        topics: [
          "Konsep menjumlah (menggabung benda)",
          "Penjumlahan dengan gambar dan garis bilangan",
          "Fakta dasar penjumlahan sampai 10",
          "Konsep mengurang (mengambil dan memisah)",
          "Fakta dasar pengurangan sampai 10",
          "Cerita sederhana",
        ],
      },
      {
        title: "Mengenal bentuk",
        topics: [
          "Mengenal bangun datar (lingkaran, segitiga, persegi, persegi panjang)",
          "Ciri-ciri tiap bangun datar",
          "Mengenal bangun ruang (kubus, balok, bola, tabung, kerucut)",
          "Mengelompokkan benda berdasarkan bentuk",
        ],
      },
      {
        title: "Membilang sampai 100",
        topics: [
          "Membilang 21 sampai 50",
          "Membilang 51 sampai 100",
          "Membaca dan menulis bilangan sampai 100",
          "Nilai tempat (puluhan dan satuan)",
          "Membandingkan dan mengurutkan bilangan",
        ],
      },
      {
        title: "Penjumlahan dan pengurangan sampai 20",
        topics: [
          "Penjumlahan tanpa menyimpan",
          "Penjumlahan dengan strategi (garis bilangan, pecahan bilangan)",
          "Pengurangan tanpa meminjam",
          "Pengurangan dengan strategi",
          "Soal cerita",
        ],
      },
      {
        title: "Pengukuran panjang",
        topics: [
          "Membandingkan panjang dan pendek",
          "Mengukur dengan satuan tidak baku (jengkal, hasta, langkah)",
          "Mengukur dengan benda lain (pensil, klip)",
        ],
      },
      {
        title: "Pola dan data sederhana",
        topics: [
          "Mengenal pola gambar dan warna",
          "Pola bilangan sederhana",
          "Mengumpulkan dan membaca data dengan gambar",
        ],
      },
    ],
  },
  {
    grade: 2,
    topics: [
      "Bilangan cacah sampai 100 (dan 1.000), nilai tempat",
      "Penjumlahan dan pengurangan bersusun",
      "Pengenalan perkalian dan pembagian sederhana",
      "Pengukuran panjang dan berat (satuan baku sederhana), waktu",
      "Bangun datar dan ruang, sifat-sifatnya",
      "Pengenalan data (tabel dan gambar sederhana)",
    ],
  },
  {
    grade: 3,
    topics: [
      "Bilangan cacah sampai 1.000",
      "Perkalian dan pembagian",
      "Pecahan sederhana (1/2, 1/3, 1/4, dst.)",
      "Pengukuran: panjang, berat, waktu, dan keliling bangun datar",
      "Bangun datar dan simetri",
      "Data: tabel dan diagram gambar/batang",
    ],
  },
  {
    grade: 4,
    topics: [
      "Bilangan cacah sampai 10.000 dan 100.000",
      "Operasi hitung bilangan cacah (termasuk kelipatan dan faktor)",
      "Pecahan dan operasinya, pecahan senilai",
      "Pola gambar dan pola bilangan",
      "Pengukuran luas dan volume",
      "Bangun datar (sifat, keliling, luas)",
      "Piktogram dan diagram batang",
    ],
  },
  {
    grade: 5,
    topics: [
      "Bilangan cacah sampai 100.000",
      "KPK dan FPB",
      "Bilangan pecahan, desimal, dan persen",
      "Keliling dan luas bangun datar",
      "Sudut",
      "Ciri-ciri bangun datar dan bangun ruang",
      "Pengukuran (volume, satuan) dan data",
    ],
  },
  {
    grade: 6,
    topics: [
      "Operasi bilangan bulat, pecahan, dan desimal",
      "Perbandingan dan skala",
      "Bangun ruang (volume, luas permukaan, jaring-jaring)",
      "Luas dan keliling gabungan bangun, lingkaran",
      "Pengolahan data (rata-rata, median, modus, diagram)",
      "Peluang (termasuk subbab Skala Peluang)",
    ],
  },
] as const;
