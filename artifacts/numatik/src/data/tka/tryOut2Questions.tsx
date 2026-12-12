import { BlockMath, InlineMath } from "react-katex";
import type { TryOutQuestion } from "@/pages/exam-browser/ExamBrowserTryOutBasePage";

export const tryOut2Questions: TryOutQuestion[] = [
  {
    number: 1,
    prompt: <><p className="font-body text-white/90 text-sm leading-relaxed mb-3">
                  Sebuah kafe memberikan promo: <span className="text-yellow-300 font-bold">'Pesan 5 menu, diskon 1 menu termurah'</span>. Doni memesan: 1 porsi steak seharga Rp120.000,00; 2 gelas jus alpukat seharga Rp25.000,00 per gelas; 2 porsi kentang goreng seharga Rp30.000,00 per porsi. Berapakah total tagihan Doni?
                </p></>,
    options: ["Rp230.000,00", "Rp205.000,00", "Rp110.000,00", "Rp200.000,00"],
    correct: 1,
  },
  {
    number: 2,
    prompt: <><p className="font-body text-white/90 text-sm leading-relaxed mb-3">
                  Sebuah panitia memesan nasi kotak untuk 118 orang. Harga satu nasi kotak adalah Rp24.500,00. Tanpa menghitung tepat, pernyataan yang <span className="text-yellow-300 font-bold">BENAR</span> tentang perkiraan total biaya adalah... <span className="text-cyan-300">(Pilih semua yang benar!)</span>
                </p></>,
    kind: "multiple",
    statements: ["Kurang dari Rp2.500.000,00", "Lebih dari Rp2.500.000,00", <span>Dapat diperkirakan dengan <InlineMath math="120 \times 25.000 = \text{Rp}3.000.000" /></span>, "Mendekati Rp3.000.000,00"],
    correct: 14,
  },
  {
    number: 3,
    prompt: <><p className="font-body text-white/90 text-sm leading-relaxed mb-3">
                  Terdapat tiga bilangan: <InlineMath math="A = (20^2 - 4^2)" />, <InlineMath math="B = (15^2 + 159)" />, <InlineMath math="C = (32 \times 12)" />. Bilangan apa saja yang merupakan faktor persekutuan ketiga bilangan tersebut? <span className="text-cyan-300">(Pilih semua yang benar!)</span>
                </p></>,
    kind: "multiple",
    statements: [<span><InlineMath math="2^3 \times 3 = 24" /></span>, <span><InlineMath math="2^4 \times 3 = 48" /></span>, <span><InlineMath math="2^2 \times 3 \times 7 = 84" /></span>, <span><InlineMath math="2^3 = 8" /></span>],
    correct: 11,
  },
  {
    number: 4,
    prompt: <><p className="font-body text-white/90 text-sm leading-relaxed mb-3">
                  Perbandingan berat badan Adi, Budi, dan Candra adalah 3 : 4 : 5. Jika jumlah berat badan Adi dan Budi adalah 56 kg, berapakah selisih berat badan Budi dan Candra?
                </p></>,
    options: ["8 kg", "12 kg", "16 kg", "24 kg"],
    correct: 0,
  },
  {
    number: 5,
    prompt: <><p className="font-body text-white/90 text-sm leading-relaxed mb-3">
                  Harga 250 gram telur ayam di pasar adalah Rp7.000,00. Jika Kakak membeli telur seberat <InlineMath math="2\frac{1}{4}" /> kg, maka total harga yang harus dibayar Kakak adalah ….
                </p></>,
    options: ["Rp15.750,00", "Rp56.000,00", "Rp63.000,00", "Rp70.000,00"],
    correct: 2,
  },
  {
    number: 6,
    prompt: <><p className="font-body text-white/90 text-sm leading-relaxed mb-3">
                  Sebuah motor menempuh jarak dari kota P ke kota Q. Motor berangkat pukul 07.15 dan tiba pukul 08.45 dengan kecepatan rata-rata 60 km/jam. Jika motor tersebut menghabiskan 2 liter bensin untuk jarak 60 km, berapa liter bensin yang dihabiskan dalam perjalanan tersebut?
                </p></>,
    options: ["2 liter", "3 liter", "4 liter", "5 liter"],
    correct: 1,
  },
  {
    number: 7,
    prompt: <><p className="font-body text-white/90 text-sm leading-relaxed mb-3">
                  Manakah pernyataan yang benar jika proses dimulai pukul 10.00 tanpa antrean? <span className="text-cyan-300">(Pilih semua jawaban benar!)</span>
                </p></>,
    kind: "multiple",
    statements: ["Pada pukul 10.30, pemohon sedang berada di tahap Wawancara & Foto.", "Seluruh proses selesai tepat pada pukul 10.45.", "Tahap Wawancara & Foto memakan waktu paling lama.", "Jika proses wawancara terlambat 5 menit, maka seluruh proses selesai pukul 11.00."],
    correct: 7,
  },
  {
    number: 8,
    prompt: <><p className="font-body text-white/90 text-sm leading-relaxed mb-3">
                  Biaya sewa taksi online mengikuti fungsi linear <InlineMath math="f(x) = ax + b" />, di mana x adalah jarak (km). Untuk jarak 2 km, biayanya Rp15.000,00. Untuk jarak 5 km, biayanya Rp24.000,00. Jika Budi menempuh jarak 10 km, berapakah biaya yang harus dibayar?
                </p></>,
    options: ["Rp33.000,00", "Rp39.000,00", "Rp42.000,00", "Rp45.000,00"],
    correct: 1,
  },
  {
    number: 9,
    prompt: <><p className="font-body text-white/90 text-sm leading-relaxed mb-3">
                  Karena gedung akan digunakan lebih awal untuk acara nasional, manajer diminta menyelesaikan pembangunan hanya dalam waktu 30 hari. Berapakah total jumlah pekerja yang harus dikerahkan agar target tersebut tercapai?
                </p></>,
    options: ["20 orang", "24 orang", "26 orang", "30 orang"],
    correct: 1,
  },
  {
    number: 10,
    prompt: <><p className="font-body text-white/90 text-sm leading-relaxed mb-3">
                  Berdasarkan perencanaan awal (18 pekerja, 40 hari), tentukan <span className="text-yellow-300 font-bold">Benar atau Salah</span> untuk setiap pernyataan berikut!
                </p></>,
    kind: "true-false",
    statements: ["Total beban kerja untuk menyelesaikan seluruh gedung adalah 720 Orang-Hari.", "Jika setelah bekerja 10 hari pekerjaan dihentikan, maka sisa beban kerja yang belum selesai adalah 540 Orang-Hari.", "Menambah jumlah pekerja menjadi 36 orang akan membuat proyek selesai tepat dalam waktu 15 hari."],
    correct: 17,
  },
  {
    number: 11,
    prompt: <><p className="font-body text-white/90 text-sm leading-relaxed mb-3">
                  Setelah bekerja selama 15 hari, proyek terpaksa dihentikan selama 5 hari karena keterlambatan pengiriman semen. Agar gedung tetap selesai dalam waktu 40 hari, manakah pernyataan berikut yang benar? <span className="text-cyan-300">(Pilih semua yang benar!)</span>
                </p></>,
    kind: "multiple",
    statements: ["Sisa waktu rencana setelah hari ke-15 adalah 25 hari.", "Sisa waktu efektif untuk bekerja (setelah dikurangi masa berhenti) adalah 20 hari.", "Sisa beban kerja yang harus diselesaikan setelah hari ke-15 adalah 450 Orang-Hari.", "Manajer perlu menambah jumlah pekerja menjadi total 22 orang (dibulatkan) agar selesai tepat waktu."],
    correct: 7,
  },
  {
    number: 12,
    prompt: <><p className="font-body text-white/90 text-sm leading-relaxed mb-3">
                  Bentuk sederhana dari <InlineMath math="(2x+1)(y+5)+(2x+1)(4-y)" /> adalah ....
                </p></>,
    options: [<span><InlineMath math="9(2x+1)" /></span>, <span><InlineMath math="x+2y+9" /></span>, <span><InlineMath math="9(2x+y)" /></span>, <span><InlineMath math="18x+1" /></span>],
    correct: 0,
  },
  {
    number: 13,
    prompt: <><p className="font-body text-white/90 text-sm leading-relaxed mb-2">
                  Penyewaan lapangan badminton menetapkan tarif: biaya kebersihan Rp10.000,00 per sesi, tarif sewa Rp35.000,00 per jam. Roni dan teman-temannya terkumpul uang tidak lebih dari Rp120.000,00. <span className="text-cyan-300">(Pilih semua pernyataan yang benar!)</span>
                </p></>,
    kind: "multiple",
    statements: [<span>Model matematikanya adalah <InlineMath math="35.000x + 10.000 \leq 120.000" /></span>, "Durasi maksimal sewa lapangan yang bisa dipilih adalah 3 jam.", "Menyewa selama 4 jam akan melebihi anggaran yang tersedia.", "Penambahan waktu sewa 1 jam akan menambah biaya sebesar Rp45.000,00."],
    correct: 7,
  },
  {
    number: 14,
    prompt: <><p className="font-body text-white/90 text-sm leading-relaxed mb-3">
                  Diketahui SPL:
                </p>
<div className="bg-white/5 rounded-lg p-3 mb-3 text-center">
                  <BlockMath math="4x - ay = 10" />
                  <BlockMath math="bx + 2y = 12" />
                  <p className="text-white/70 text-xs mt-1">mempunyai solusi <InlineMath math="(x, y) = (3, 1)" /></p>
                </div>
<p className="font-body text-white/90 text-sm mb-3">Tentukan <span className="text-yellow-300 font-bold">Benar/Salah</span>:</p></>,
    kind: "true-false",
    statements: ["Nilai a adalah 2.", "Nilai b adalah kelipatan 4.", <span>Hasil dari <InlineMath math="a \times b = 8" /></span>],
    correct: 14,
  },
  {
    number: 15,
    prompt: <><p className="font-body text-white/90 text-sm leading-relaxed mb-3">
                  Sebuah mesin cetak membutuhkan waktu persiapan 15 menit, lalu mencetak setiap buku dalam waktu 2 menit. Fungsi <InlineMath math="f(x) = 2x + 15" /> menyatakan total waktu (menit) untuk mencetak x buah buku. Jika mesin mencetak 50 buku, berapa total waktu yang diperlukan?
                </p></>,
    options: ["100 menit", "115 menit", "130 menit", "150 menit"],
    correct: 1,
  },
  {
    number: 16,
    prompt: <><p className="font-body text-white/90 text-sm leading-relaxed mb-3">
                  Gambar berikut adalah pola segitiga. Pola ke-1 memiliki 1 segitiga satuan, pola ke-2 memiliki 4, pola ke-3 memiliki 9, dan seterusnya (pola ke-n = n²). Banyak segitiga satu-satuan pada pola ke-7 adalah....
                </p>
<div className="flex justify-center mb-3">
                  <img
                    src="/tka-try-out-paket-2/q16-1.png"
                    alt="Pola segitiga ke-1 hingga ke-4"
                    className="w-56 rounded-lg"
                  />
                </div></>,
    options: ["28", "36", "42", "49"],
    correct: 3,
  },
  {
    number: 17,
    prompt: <><p className="font-body text-white/90 text-sm leading-relaxed mb-3">
                  Seorang atlet lari menambah jarak larinya setiap minggu. Minggu pertama ia berlari sejauh 2.000 meter. Setiap minggu berikutnya, ia menambah jarak tempuhnya sejauh 400 meter. Atlet tersebut berlatih selama 8 minggu. Tentukan <span className="text-yellow-300 font-bold">Benar atau Salah</span>:
                </p></>,
    kind: "true-false",
    statements: ["Jarak tempuh pada minggu ke-4 adalah 3.200 meter.", "Jarak tempuh pada minggu terakhir adalah 4.800 meter.", "Selisih jarak lari antara minggu ke-3 dan minggu ke-7 adalah 1.600 meter."],
    correct: 26,
  },
  {
    number: 18,
    prompt: <><p className="font-body text-white/90 text-sm leading-relaxed mb-3">
                  Sebuah foto ditempel pada kertas karton berukuran 30 cm × 40 cm. Di sebelah kiri dan kanan foto terdapat sisa karton selebar 3 cm, dan di sebelah atas terdapat sisa 1 cm. Jika foto dan karton sebangun, maka panjang sisa karton bagian bawah adalah ....
                </p>
<div className="flex justify-center mb-3">
                  <img
                    src="/tka-try-out-paket-2/q18-1.png"
                    alt="Foto ditempel pada karton 30×40 cm"
                    className="w-40 rounded-lg"
                  />
                </div></>,
    options: ["3 cm", "5 cm", "7 cm", "8 cm"],
    correct: 2,
  },
  {
    number: 19,
    prompt: <><p className="font-body text-white/90 text-sm leading-relaxed mb-3">
                  Diketahui segitiga siku-siku ABC di A, AD ⊥ BC. Jika panjang BC = 25 cm dan CD = 16 cm. Tentukan <span className="text-yellow-300 font-bold">Benar atau Salah</span>:
                </p>
<div className="flex justify-center mb-3">
                  <img
                    src="/tka-try-out-paket-2/q19-1.png"
                    alt="Segitiga siku-siku ABC dengan AD tegak lurus BC"
                    className="w-48 rounded-lg"
                  />
                </div></>,
    kind: "true-false",
    statements: ["Panjang BD adalah 9 cm.", "Panjang AC adalah 20 cm.", "Panjang AB adalah 15 cm."],
    correct: 26,
  },
  {
    number: 20,
    prompt: <><p className="font-body text-white/90 text-sm leading-relaxed mb-3">
                  Di tengah lapangan rumput berukuran 30 m × 20 m terdapat dua buah kolam lingkaran yang identik, masing-masing berdiameter 14 m. Tentukan <span className="text-yellow-300 font-bold">Benar atau Salah</span>:
                </p>
<div className="flex justify-center mb-3">
                  <img
                    src="/tka-try-out-paket-2/q20-1.png"
                    alt="Denah lapangan rumput 30×20 m dengan dua kolam lingkaran diameter 14 m"
                    className="w-full max-w-sm rounded-lg"
                  />
                </div></>,
    kind: "true-false",
    statements: [<span>Luas total kedua kolam adalah 308 m².</span>, "Luas area rumput yang tersisa lebih besar daripada luas total kedua kolam.", "Jika diameter kolam diperkecil, maka luas area rumput akan bertambah."],
    correct: 26,
  },
  {
    number: 21,
    prompt: <><p className="font-body text-white/90 text-sm leading-relaxed mb-3">
                  Sebuah sisi samping gudang berbentuk gabungan persegi panjang (tinggi 3 m, lebar 6 m) dan segitiga sama kaki (tinggi 2 m) di bagian atas. Pak Budi ingin mengecat dinding tersebut dengan dua pilihan cat: Cat A: 1 kg untuk 6 m² (kemasan 2 kg, Rp50.000); Cat B: 1 kg untuk 8 m² (kemasan 3 kg, Rp70.000). Tentukan <span className="text-yellow-300 font-bold">Benar atau Salah</span>:
                </p>
<div className="flex justify-center mb-3">
                  <img
                    src="/tka-try-out-paket-2/q21-1.png"
                    alt="Denah sisi samping gudang: persegi panjang 6×3 m dengan atap segitiga sama kaki tinggi 2 m"
                    className="w-full max-w-sm rounded-lg"
                  />
                </div></>,
    kind: "true-false",
    statements: [<span>Luas total dinding yang akan dicat adalah 24 m².</span>, "Jika menggunakan Cat A, Pak Budi butuh tepat 2 kaleng cat.", "Biaya menggunakan Cat B lebih mahal daripada Cat A."],
    correct: 17,
  },
  {
    number: 22,
    prompt: <><p className="font-body text-white/90 text-sm leading-relaxed mb-3">
                  Seorang pengrajin ingin memproduksi kemasan berbentuk prisma segitiga siku-siku (sisi siku 6 cm dan 8 cm, sisi miring 10 cm, tinggi 20 cm). Jika pengrajin memiliki lembaran karton berukuran 120 cm × 160 cm, maka jumlah maksimal kemasan yang dapat dihasilkan adalah ....
                </p>
<div className="flex justify-center mb-3">
                  <img
                    src="/tka-try-out-paket-2/q22-1.png"
                    alt="Prisma segitiga siku-siku dengan dimensi 8 cm, 15 cm, dan tinggi 24 cm"
                    className="w-full max-w-sm rounded-lg"
                  />
                </div></>,
    options: ["8 buah", "9 buah", "10 buah", "12 buah"],
    correct: 2,
  },
  {
    number: 23,
    prompt: <><p className="font-body text-white/90 text-sm leading-relaxed mb-3">
                  Titik C berada di koordinat (5, −7). Titik C akan dirotasikan sebesar 90° dengan pusat rotasi (0, 0) berlawanan arah jarum jam. Posisi titik C setelah melalui rotasi tersebut adalah …
                </p>
<div className="flex justify-center mb-3">
                  <img
                    src="/tka-try-out-paket-2/q23-1.png"
                    alt="Grafik koordinat kartesius dengan titik-titik A, B, C, D, E"
                    className="w-full max-w-sm rounded-lg"
                  />
                </div></>,
    options: ["(7, 1)", "(7, 5)", "(13, 1)", "(13, 5)"],
    correct: 1,
  },
  {
    number: 24,
    prompt: <><p className="font-body text-white/90 text-sm leading-relaxed mb-3">
                  Segitiga ABC dengan titik A(−4, 1), B(−1, 1), C(−1, 4) dipindahkan menjadi A'(−1, −4), B'(−1, −1), C'(−4, −1). Berdasarkan posisi koordinat titik-titik penyusunnya, manakah pernyataan berikut yang benar? <span className="text-cyan-300">(Pilih semua yang benar!)</span>
                </p>
<div className="flex justify-center mb-3">
                  <img
                    src="/tka-try-out-paket-2/q24-1.png"
                    alt="Grafik koordinat: segitiga ABC (merah) dan bayangannya A'B'C' (biru)"
                    className="w-full max-w-sm rounded-lg"
                  />
                </div></>,
    kind: "multiple",
    statements: [<span>Transformasi tunggal yang memindahkan segitiga ABC menjadi A'B'C' adalah rotasi sebesar 90° berlawanan arah jarum jam dengan pusat di titik asal (0, 0).</span>, <span>Transformasi tunggal yang memindahkan segitiga ABC menjadi A'B'C' adalah rotasi sebesar 90° searah jarum jam dengan pusat di titik asal (0, 0).</span>, <span>Hasil bayangan setiap titik (x, y) pada transformasi tersebut mengikuti aturan pemetaan <InlineMath math="(x, y) \rightarrow (-y, x)" /></span>, "Luas segitiga A'B'C' menjadi lebih besar dari luas segitiga ABC karena posisi koordinatnya berubah dari sumbu positif ke sumbu negatif."],
    correct: 5,
  },
  {
    number: 25,
    prompt: <><p className="font-body text-white/90 text-sm leading-relaxed mb-3">
                  Air dalam wadah setengah bola dengan jari-jari 6 cm dituangkan ke dalam tabung dengan jari-jari 4 cm. Berapakah tinggi air dalam tabung tersebut?
                </p></>,
    options: ["9 cm", "12 cm", "18 cm", "6 cm"],
    correct: 0,
  },
  {
    number: 26,
    prompt: <><p className="font-body text-white/90 text-sm leading-relaxed mb-3">
                  Perhatikan diagram batang data penjualan buah (kg) di Toko Segar Jaya selama satu minggu berikut. Manakah pernyataan berikut yang benar? <span className="text-cyan-300">(Pilih semua yang benar!)</span>
                </p>
<div className="flex justify-center mb-3">
                  <img
                    src="/tka-try-out-paket-2/q26-1.png"
                    alt="Diagram batang penjualan buah di Toko Segar Jaya selama satu minggu"
                    className="w-full max-w-sm rounded-lg"
                  />
                </div></>,
    kind: "multiple",
    statements: ["Selisih penjualan antara hari Rabu (tertinggi) dan hari Jumat (terendah) adalah 30 kg.", "Total seluruh penjualan buah dari hari Senin sampai hari Jumat mencapai 280 kg.", "Penjualan pada hari Selasa memiliki jumlah yang sama dengan penjualan pada hari Kamis, yaitu masing-masing 60 kg.", "Rata-rata penjualan buah per hari selama periode Senin sampai Jumat adalah 60 kg."],
    correct: 7,
  },
  {
    number: 27,
    prompt: <><p className="font-body text-white/90 text-sm leading-relaxed mb-3">
                  Data koleksi jenis buku di sebuah perpustakaan tersaji dalam diagram berikut. Jika banyak buku kesenian 200 eksemplar, banyak buku kesehatan adalah ….
                </p>
<div className="flex justify-center mb-3">
                  <img
                    src="/tka-try-out-paket-2/q27-1.png"
                    alt="Diagram lingkaran koleksi buku perpustakaan: kesehatan, komputer, kesenian 20%, sastra 15%, pertanian 22%"
                    className="w-48 rounded-lg"
                  />
                </div></>,
    options: ["180 eksemplar", "200 eksemplar", "210 eksemplar", "220 eksemplar"],
    correct: 3,
  },
  {
    number: 28,
    prompt: <><p className="font-body text-white/90 text-sm leading-relaxed mb-3">
                  Sebuah toko buah mengemas jeruk ke dalam kotak berisi <span className="text-yellow-300 font-bold">10 buah</span> dengan target rata-rata berat <span className="text-yellow-300 font-bold">150 gram</span>. Berat jeruk: kecil 130g, sedang 150g, besar 170g. Dalam sebuah kotak sudah terisi: 2 jeruk besar, 5 jeruk sedang, dan 1 jeruk kecil. Dua buah jeruk tambahan yang harus dipilih agar memenuhi aturan berat rata-rata adalah....
                </p></>,
    options: ["2 jeruk kecil", "2 jeruk sedang", "1 jeruk kecil dan 1 jeruk sedang", "1 jeruk besar dan 1 jeruk sedang"],
    correct: 2,
  },
  {
    number: 29,
    prompt: <><p className="font-body text-white/90 text-sm leading-relaxed mb-3">
                  Sebuah pabrik baterai melakukan uji sampel terhadap <span className="text-yellow-300 font-bold">500 baterai</span>. Hasilnya, peluang ditemukan baterai yang cacat adalah <span className="text-yellow-300 font-bold">0,02</span>. Berapakah jumlah baterai yang kondisinya baik dalam sampel tersebut?
                </p></>,
    options: ["10 buah", "480 buah", "490 buah", "498 buah"],
    correct: 2,
  },
  {
    number: 30,
    prompt: <><p className="font-body text-white/90 text-sm leading-relaxed mb-3">
                  Sebuah aplikasi mencoba fitur <span className="text-yellow-300 font-bold">face recognition</span> dengan hasil berikut:
                </p>
<div className="overflow-x-auto mb-3">
                  <table className="w-full text-xs font-body border-collapse">
                    <thead>
                      <tr className="bg-white/10">
                        <th className="border border-white/20 px-3 py-2 text-white text-left">Tahap</th>
                        <th className="border border-white/20 px-3 py-2 text-white text-center">Jumlah Uji</th>
                        <th className="border border-white/20 px-3 py-2 text-white text-center">Berhasil</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-white/10 px-3 py-1.5 text-white/80">Tahap 1</td>
                        <td className="border border-white/10 px-3 py-1.5 text-yellow-300 text-center font-bold">50</td>
                        <td className="border border-white/10 px-3 py-1.5 text-green-300 text-center font-bold">45</td>
                      </tr>
                      <tr>
                        <td className="border border-white/10 px-3 py-1.5 text-white/80">Tahap 2</td>
                        <td className="border border-white/10 px-3 py-1.5 text-yellow-300 text-center font-bold">150</td>
                        <td className="border border-white/10 px-3 py-1.5 text-green-300 text-center font-bold">135</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
<p className="font-body text-white/90 text-sm leading-relaxed mb-3">
                  Manakah analisis yang tepat mengenai fitur tersebut? <span className="text-cyan-300">(Pilih dua jawaban benar!)</span>
                </p></>,
    kind: "multiple",
    statements: ["Frekuensi relatif kegagalan pada Tahap 1 dan Tahap 2 adalah sama besar.", "Peluang fitur berhasil mendeteksi wajah adalah 0,9.", "Jika dilakukan 500 uji coba lagi, diperkirakan akan gagal sebanyak 100 kali.", "Peluang kegagalan fitur tersebut secara keseluruhan adalah 0,05."],
    correct: 3,
  },
];
