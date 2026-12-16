import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import WarungDiskon from "@/components/WarungDiskon";
import {
  BookOpen, ChevronDown, ChevronUp, Lightbulb, Calculator,
  Target, AlertCircle, Star, HelpCircle,
  CheckCircle, XCircle, RefreshCw, ShoppingBag, TrendingDown,
  Tag, ArrowRight, Percent
} from "lucide-react";
import { playPopSound } from "@/hooks/useAudio";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import "katex/dist/katex.min.css";
import { InlineMath, BlockMath } from "react-katex";

type Lang = "id" | "en" | "ja";

const discountImageText = {
  id: { alt: "Suasana pusat perbelanjaan dengan diskon akhir tahun", source: "Sumber gambar" },
  en: { alt: "Shopping mall during an end-of-year discount sale", source: "Image source" },
  "ms-MY": { alt: "Suasana pusat beli-belah dengan diskaun akhir tahun", source: "Sumber gambar" },
  ja: { alt: "年末セール中のショッピングモール", source: "画像出典" },
  "zh-CN": { alt: "年末促销期间的购物中心", source: "图片来源" },
  ru: { alt: "Торговый центр во время распродажи в конце года", source: "Источник изображения" },
} satisfies Record<Language, { alt: string; source: string }>;

const makeFmt = (lang: Lang) => (n: number) =>
  lang === "id"
    ? "Rp" + Math.round(n).toLocaleString("id-ID")
    : "$" + Math.round(n).toLocaleString("en-US");

const parse = (s: string) => parseFloat(s.replace(/[^0-9.]/g, "")) || 0;

const translations = {
  id: {
    title: "DISKON (POTONGAN HARGA)",
    subtitle: "Kelas 7 · Aritmetika Sosial · Materi Matematika",
    back: "← Kembali ke Aritmetika Sosial",
    secIntroTitle: "Apa itu Diskon?",
    introBody: "Saat belanja online atau ke mal, kita sering melihat harga yang dicoret dengan angka baru di bawahnya. Itulah diskon — potongan harga yang diberikan penjual, dinyatakan dalam bentuk persen dari harga asli.",
    cardHargaAwal: "Harga Awal", cardHargaAwalDesc: "Harga sebelum ada potongan (biasanya dicoret)",
    cardBesarDiskon: "Besar Diskon", cardBesarDiskonDesc: "Jumlah rupiah yang dipotong dari harga awal",
    cardHargaBayar: "Harga Bayar", cardHargaBayarDesc: "Harga yang benar-benar harus dibayar pembeli",
    prinsipTitle: "🔑 Prinsip Paling Penting:",
    prinsipBody: "Diskon selalu dihitung dari harga AWAL, bukan dari harga bayar. Ini adalah aturan dasar yang tidak boleh tertukar!",
    contohLabel: "Contoh di kehidupan nyata:",
    hematLabel: "Hemat",
    bayarHanya: "bayar hanya",
    diskonBadge: "DISKON",
    secRumusTitle: "Semua Rumus Diskon",
    rumusIntro: "Ada 4 jenis rumus yang perlu dikuasai:",
    rumus: [
      { no: "1", warna: "green", judul: "Menghitung Besar Diskon (dalam Rupiah)",
        rumus: String.raw`\text{Besar Diskon} = \frac{\%\text{Diskon}}{100} \times \text{Harga Awal}`,
        contoh: "Diskon 25% dari Rp400.000 = 0,25 × Rp400.000 = Rp100.000" },
      { no: "2", warna: "cyan", judul: "Menghitung Harga Bayar",
        rumus: String.raw`\text{Harga Bayar} = \left(1 - \frac{\%\text{Diskon}}{100}\right) \times \text{Harga Awal}`,
        contoh: "Diskon 25%: Harga Bayar = (1 − 0,25) × Rp400.000 = 0,75 × Rp400.000 = Rp300.000" },
      { no: "3", warna: "purple", judul: "Mencari Harga Awal (bila harga bayar diketahui)",
        rumus: String.raw`\text{Harga Awal} = \frac{\text{Harga Bayar}}{1 - \frac{\%\text{Diskon}}{100}}`,
        contoh: "Harga bayar Rp300.000 setelah diskon 25%: Harga Awal = Rp300.000 ÷ 0,75 = Rp400.000" },
      { no: "4", warna: "orange", judul: "Mencari Persen Diskon",
        rumus: String.raw`\%\text{Diskon} = \frac{\text{Harga Awal} - \text{Harga Bayar}}{\text{Harga Awal}} \times 100\%`,
        contoh: "Harga awal Rp400.000, harga bayar Rp300.000: % diskon = (100.000 ÷ 400.000) × 100% = 25%" },
    ],
    tipsCepat: "Tips Cepat: Jika diskon",
    tipsCepatMid: "maka kamu hanya membayar",
    tipsCepatEnd: "dari harga asli. Diskon 30% → bayar 70%. Diskon 15% → bayar 85%. Langsung kalikan saja!",
    secVisualTitle: "Visualisasi: Memahami Diskon Secara Visual",
    visualDesc: "Bayangkan harga asli sebagai 100%. Bagian merah dipotong (diskon), bagian biru yang kamu bayar.",
    visualBarLabel: "Diskon {p}% → Bayar {q}%",
    visualNote: "Perhatikan: Semakin besar diskon (merah), semakin sedikit yang harus dibayar (biru). Totalnya selalu 100% — jumlah diskon dan yang dibayar tidak pernah melebihi atau kurang dari harga asal.",
    secKalkTitle: "Kalkulator Diskon Interaktif",
    kalkIntro: "Coba sendiri! Pilih jenis perhitungan, masukkan angka, dan lihat hasilnya langsung.",
    secGandaTitle: "Diskon Ganda (Double Discount)",
    gandaBody: 'Promo "Diskon 20% + 10%" TIDAK SAMA dengan diskon 30%!',
    gandaRumusTitle: "Rumus Diskon Ganda (Cara Cepat):",
    gandaD1: "diskon pertama (%),",
    gandaD2: "diskon kedua (%)",
    gandaIlust: "ILUSTRASI LENGKAP: Diskon 20% + 10% dari",
    gandaHargaAwal: "Harga Awal",
    gandaSetelah1: "Setelah diskon 20%: 80% ×",
    gandaSetelah2: "Setelah diskon 10%: 90% ×",
    gandaSalahLabel: "Jika dijumlah (SALAH)",
    gandaBenarLabel: "Diskon Ganda (BENAR)",
    gandaSelisih: "Diskon efektif = 28%, bukan 30%! (Selisih",
    secPersenDiskonTitle: "Mencari Persen Diskon dari Dua Harga",
    persenDiskonBody: "Terkadang kita tahu harga awal dan harga jual, lalu perlu mencari berapa persen diskonnya. Ini sering muncul dalam soal cerita.",
    persenDiskonRumusTitle: "Rumus mencari persen diskon:",
    persenDiskonContohLabel: "CONTOH SOAL:",
    persenDiskonContohSoal: "Sepatu seharga Rp750.000 dijual dengan harga Rp525.000. Berapa persen diskonnya?",
    persenDiskonResult: "Diskon sebesar 30%.",
    secContohTitle: "Contoh Soal dan Pembahasan Lengkap",
    soalContoh: [
      { level: "MUDAH", warna: "green", no: 1, judul: "Diskon Tunggal – Mencari Harga Bayar",
        soal: "Sebuah kemeja seharga Rp280.000 mendapat diskon 25%. Berapa harga yang harus dibayar?",
        langkah: [
          { label: "Diketahui", isi: "Harga awal = Rp280.000, Diskon = 25%" },
          { label: "Ditanya", isi: "Harga bayar = ?" },
          { label: "Penyelesaian", rumus: String.raw`\text{Harga Bayar} = (100\% - 25\%) \times 280.000 = 75\% \times 280.000 = \text{Rp}210.000` },
        ],
        jawaban: "Harga bayar = Rp210.000 (hemat Rp70.000)" },
      { level: "MUDAH", warna: "green", no: 2, judul: "Diskon Tunggal – Mencari Persen Diskon",
        soal: "Harga jaket sebelum diskon Rp600.000, setelah diskon harganya menjadi Rp420.000. Berapa persen diskonnya?",
        langkah: [
          { label: "Diketahui", isi: "Harga awal = Rp600.000, Harga bayar = Rp420.000" },
          { label: "Ditanya", isi: "% Diskon = ?" },
          { label: "Penyelesaian", rumus: String.raw`\%\text{Diskon} = \frac{600.000 - 420.000}{600.000} \times 100\% = 30\%` },
        ],
        jawaban: "Diskon sebesar 30%" },
      { level: "SEDANG", warna: "yellow", no: 3, judul: "Mencari Harga Asli dari Harga Bayar",
        soal: "Sebuah tas dijual dengan diskon 35% dan kamu membayar Rp312.000. Berapakah harga asli tas tersebut?",
        langkah: [
          { label: "Diketahui", isi: "Harga bayar = Rp312.000, Diskon = 35%" },
          { label: "Ditanya", isi: "Harga awal = ?" },
          { label: "Penyelesaian", rumus: String.raw`\text{Harga Awal} = \frac{312.000}{0{,}65} = \text{Rp}480.000` },
        ],
        jawaban: "Harga asli tas = Rp480.000" },
      { level: "SEDANG", warna: "yellow", no: 4, judul: "Diskon Ganda",
        soal: 'Sebuah toko memberikan promo "Diskon 15% + 10%" untuk sepatu seharga Rp500.000. Berapa harga yang dibayar? Berapa diskon efektifnya?',
        langkah: [
          { label: "Diketahui", isi: "Harga awal = Rp500.000, d₁ = 15%, d₂ = 10%" },
          { label: "Ditanya", isi: "Harga bayar dan % diskon efektif" },
          { label: "Langkah 1 – Setelah diskon 15%", rumus: String.raw`85\% \times 500.000 = \text{Rp}425.000` },
          { label: "Langkah 2 – Setelah diskon 10%", rumus: String.raw`90\% \times 425.000 = \text{Rp}382.500` },
          { label: "Diskon Efektif", rumus: String.raw`\%\text{efektif} = \frac{500.000 - 382.500}{500.000} \times 100\% = 23{,}5\%` },
        ],
        jawaban: "Harga bayar = Rp382.500 | Diskon efektif = 23,5% (bukan 25%!)" },
      { level: "SULIT", warna: "red", no: 5, judul: "Diskon Ganda + Untung Rugi",
        soal: "Seorang pedagang membeli jaket seharga Rp400.000. Ia menjualnya dengan harga label Rp650.000, lalu memberikan diskon 20% + 10%. Apakah pedagang untung atau rugi? Berapa?",
        langkah: [
          { label: "Diketahui", isi: "Modal = Rp400.000, Harga label = Rp650.000, Diskon ganda 20% + 10%" },
          { label: "Langkah 1 – Harga setelah diskon 20%", rumus: String.raw`80\% \times 650.000 = \text{Rp}520.000` },
          { label: "Langkah 2 – Harga setelah diskon 10%", rumus: String.raw`90\% \times 520.000 = \text{Rp}468.000` },
          { label: "Langkah 3 – Untung/Rugi", rumus: String.raw`\text{Untung} = 468.000 - 400.000 = \text{Rp}68.000` },
        ],
        jawaban: "Pedagang masih UNTUNG Rp68.000 meski memberikan diskon ganda." },
    ],
    pembahasan: "PEMBAHASAN:",
    secKesalahanTitle: "Kesalahan Umum yang Sering Terjadi",
    kesalahan: [
      { salah: "Menganggap diskon 20% + 10% = diskon 30%", benar: "Diskon ganda TIDAK dijumlahkan. Hitung bertahap: diskon kedua dari harga setelah diskon pertama. Diskon efektifnya = 28%, bukan 30%." },
      { salah: "Menghitung diskon dari harga bayar, bukan harga asli", benar: "Diskon selalu dihitung berdasarkan harga AWAL (sebelum diskon). Harga bayar hanya hasil akhir, bukan acuan perhitungan." },
      { salah: "Lupa mengonversi % ke desimal (misal: 25% ditulis langsung 25, bukan 0,25)", benar: "Selalu bagi dengan 100 saat menghitung: diskon 25% = 25 ÷ 100 = 0,25." },
      { salah: "Mencari harga asli dengan mengurangkan diskon dari harga bayar", benar: "Untuk mencari harga asli, gunakan rumus: Harga Asli = Harga Bayar ÷ (1 − %Diskon)." },
    ],
    secKuisTitle: "Uji Pemahamanmu — Mini Kuis (5 Soal)",
    kuisIntro: "Selesaikan 5 soal ini untuk mengecek pemahaman kamu. Jawaban dan penjelasan langsung muncul setelah memilih!",
    soalLabel: "Soal",
    quizBenar: "✓ Benar!",
    quizSalah: "✗ Belum tepat.",
    sebelumnya: "← Sebelumnya",
    lanjut: "Lanjut →",
    lihatHasil: "Lihat Hasil",
    hasilKuis: "Hasil Kuis",
    benar: "Benar",
    cobaLagi: "Coba Lagi",
    quizPesan: ["Luar biasa! Kamu sangat memahami materi diskon.", "Bagus! Coba pelajari lagi bagian yang belum tepat.", "Tetap semangat! Baca kembali materinya dan coba lagi."],
    quiz: [
      { soal: "Sebuah sepatu seharga Rp450.000 mendapat diskon 20%. Berapa harga yang harus dibayar?", pilihan: ["Rp90.000","Rp360.000","Rp380.000","Rp400.000"], benar: 1, penjelasan: "Harga Bayar = (100% − 20%) × Rp450.000 = 80% × Rp450.000 = Rp360.000" },
      { soal: "Sebuah tas dijual seharga Rp312.000 setelah diskon 35%. Berapakah harga asli tas tersebut?", pilihan: ["Rp420.000","Rp460.000","Rp480.000","Rp500.000"], benar: 2, penjelasan: "Harga Asli = Rp312.000 ÷ (100% − 35%) = Rp312.000 ÷ 0,65 = Rp480.000" },
      { soal: 'Promo "Diskon 20% + 10%" dari harga Rp200.000. Berapa harga yang dibayar?', pilihan: ["Rp140.000","Rp144.000","Rp160.000","Rp180.000"], benar: 1, penjelasan: "Diskon 20%: Rp200.000 × 80% = Rp160.000. Diskon 10%: Rp160.000 × 90% = Rp144.000." },
      { soal: "Harga asal sebuah jaket Rp600.000, dijual dengan harga Rp420.000. Berapa persen diskonnya?", pilihan: ["25%","28%","30%","35%"], benar: 2, penjelasan: "Selisih = Rp600.000 − Rp420.000 = Rp180.000. % Diskon = Rp180.000 ÷ Rp600.000 × 100% = 30%" },
      { soal: "Harga celana setelah diskon 25% adalah Rp225.000. Berapa harga aslinya?", pilihan: ["Rp280.000","Rp300.000","Rp320.000","Rp350.000"], benar: 1, penjelasan: "Harga Asli = Rp225.000 ÷ (100% − 25%) = Rp225.000 ÷ 0,75 = Rp300.000" },
    ],
    secRangkumanTitle: "Rangkuman Materi Diskon",
    rangkuman: [
      "Diskon = potongan harga dinyatakan dalam persen, selalu dihitung dari harga AWAL.",
      "Besar Diskon (Rp) = (%Diskon ÷ 100) × Harga Awal.",
      "Harga Bayar = (100% − %Diskon) × Harga Awal. Cara cepat: kalikan sisa persen langsung.",
      "Harga Awal = Harga Bayar ÷ (1 − %Diskon). Dipakai saat harga bayar diketahui.",
      "%Diskon = (Selisih Harga ÷ Harga Awal) × 100%. Dipakai saat dua harga diketahui.",
      "Diskon ganda (mis. 20%+10%) TIDAK sama dengan 30%. Hitung bertahap, diskon efektifnya = 28%.",
      "Diskon sering dikombinasikan dengan PPN (pajak) dan untung-rugi dalam soal cerita.",
    ],
    rangkumanKoneksiTitle: "Koneksi ke Materi Lain:",
    rangkumanKoneksiBody: "PPN: Diskon dihitung dulu, PPN dihitung dari harga SETELAH diskon.\nUntung-Rugi: Pedagang memberikan diskon tapi harga bayar akhir harus lebih besar dari modal.\nPersentase: Diskon adalah aplikasi nyata dari konsep persen dan proporsi.",
    kalkModeHarga: "Hitung Harga Bayar",
    kalkModeCari: "Cari Harga Awal",
    kalkModePersen: "Cari % Diskon",
    kalkModeGanda: "Diskon Ganda",
    kalkHargaAwalLabel: "Harga Awal",
    kalkHargaBayarLabel: "Harga Bayar",
    kalkDiskonLabel: "Diskon (%)",
    kalkD1Label: "Diskon 1 (%)",
    kalkD2Label: "Diskon 2 (%)",
    kalkHasilDiskon: "Diskon",
    kalkHasilBayar: "Harga Bayar",
    kalkHasilAsli: "Harga Asli",
    kalkHasilPersen: "% Diskon",
    kalkEfektif: "Diskon Efektif",
    kalkPH: "mis. 300000",
    kalkPHBayar: "mis. 240000",
    kalkPHPersen: "mis. 25",
    kalkDesc1: "Masukkan harga awal dan persen diskon → dapatkan besar diskon & harga bayar.",
    kalkDesc2: "Masukkan harga bayar dan persen diskon → temukan harga asli sebelum diskon.",
    kalkDesc3: "Masukkan harga awal dan harga bayar → hitung berapa persen diskonnya.",
    kalkDesc4: "Masukkan dua diskon bertahap → lihat diskon efektif sebenarnya.",
    contoRumus: "Contoh:",
  },
  en: {
    title: "DISCOUNT",
    subtitle: "Grade 7 · Social Arithmetic · Mathematics",
    back: "← Back to Social Arithmetic",
    secIntroTitle: "What is a Discount?",
    introBody: "When shopping online or at a mall, we often see a price crossed out with a new price below it. That is a discount — a price reduction given by the seller, expressed as a percentage of the original price.",
    cardHargaAwal: "Original Price", cardHargaAwalDesc: "Price before any reduction (usually crossed out)",
    cardBesarDiskon: "Discount Amount", cardBesarDiskonDesc: "The dollar amount deducted from the original price",
    cardHargaBayar: "Price Paid", cardHargaBayarDesc: "The actual price the buyer pays",
    prinsipTitle: "🔑 Most Important Principle:",
    prinsipBody: "Discounts are always calculated from the ORIGINAL price, not the price paid. This is the fundamental rule that must never be confused!",
    contohLabel: "Real-life example:",
    hematLabel: "Save",
    bayarHanya: "pay only",
    diskonBadge: "DISCOUNT",
    secRumusTitle: "All Discount Formulas",
    rumusIntro: "There are 4 types of formulas to master:",
    rumus: [
      { no: "1", warna: "green", judul: "Calculating the Discount Amount (in dollars)",
        rumus: String.raw`\text{Discount} = \frac{\%\text{Discount}}{100} \times \text{Original Price}`,
        contoh: "25% discount on $400 = 0.25 × $400 = $100" },
      { no: "2", warna: "cyan", judul: "Calculating the Price Paid",
        rumus: String.raw`\text{Price Paid} = \left(1 - \frac{\%\text{Discount}}{100}\right) \times \text{Original Price}`,
        contoh: "25% discount: Price Paid = (1 − 0.25) × $400 = 0.75 × $400 = $300" },
      { no: "3", warna: "purple", judul: "Finding the Original Price (when price paid is known)",
        rumus: String.raw`\text{Original Price} = \frac{\text{Price Paid}}{1 - \frac{\%\text{Discount}}{100}}`,
        contoh: "Price paid $300 after 25% discount: Original = $300 ÷ 0.75 = $400" },
      { no: "4", warna: "orange", judul: "Finding the Discount Percentage",
        rumus: String.raw`\%\text{Discount} = \frac{\text{Original} - \text{Price Paid}}{\text{Original}} \times 100\%`,
        contoh: "Original $400, paid $300: % discount = (100 ÷ 400) × 100% = 25%" },
    ],
    tipsCepat: "Quick Tip: If the discount is",
    tipsCepatMid: "you only pay",
    tipsCepatEnd: "of the original price. 30% off → pay 70%. 15% off → pay 85%. Just multiply directly!",
    secVisualTitle: "Visualization: Understanding Discounts Visually",
    visualDesc: "Think of the original price as 100%. The red part is deducted (discount), the blue part is what you pay.",
    visualBarLabel: "{p}% Discount → Pay {q}%",
    visualNote: "Notice: The larger the discount (red), the less you pay (blue). The total is always 100% — discount + paid never exceeds or falls below the original price.",
    secKalkTitle: "Interactive Discount Calculator",
    kalkIntro: "Try it yourself! Choose the calculation type, enter values, and see the results instantly.",
    secGandaTitle: "Double Discount",
    gandaBody: '"20% + 10% Off" promo is NOT the same as 30% off!',
    gandaRumusTitle: "Double Discount Formula (Quick Method):",
    gandaD1: "first discount (%),",
    gandaD2: "second discount (%)",
    gandaIlust: "FULL ILLUSTRATION: 20% + 10% discount from",
    gandaHargaAwal: "Original Price",
    gandaSetelah1: "After 20% discount: 80% ×",
    gandaSetelah2: "After 10% discount: 90% ×",
    gandaSalahLabel: "If added (WRONG)",
    gandaBenarLabel: "Double Discount (CORRECT)",
    gandaSelisih: "Effective discount = 28%, not 30%! (Difference",
    secPersenDiskonTitle: "Finding the Discount % from Two Prices",
    persenDiskonBody: "Sometimes we know the original and sale price, then need to find the discount percentage. This often appears in word problems.",
    persenDiskonRumusTitle: "Formula to find the discount percentage:",
    persenDiskonContohLabel: "EXAMPLE PROBLEM:",
    persenDiskonContohSoal: "Shoes originally priced at $750 are sold for $525. What is the discount percentage?",
    persenDiskonResult: "Discount is 30%.",
    secContohTitle: "Worked Examples",
    soalContoh: [
      { level: "EASY", warna: "green", no: 1, judul: "Single Discount – Finding the Price Paid",
        soal: "A shirt priced at $280 gets a 25% discount. What is the price to be paid?",
        langkah: [
          { label: "Given", isi: "Original price = $280, Discount = 25%" },
          { label: "Find", isi: "Price paid = ?" },
          { label: "Solution", rumus: String.raw`\text{Price Paid} = (100\% - 25\%) \times 280 = 75\% \times 280 = \$210` },
        ],
        jawaban: "Price paid = $210 (save $70)" },
      { level: "EASY", warna: "green", no: 2, judul: "Single Discount – Finding the Discount %",
        soal: "A jacket's original price is $600 and is sold for $420. What is the discount percentage?",
        langkah: [
          { label: "Given", isi: "Original = $600, Price paid = $420" },
          { label: "Find", isi: "% Discount = ?" },
          { label: "Solution", rumus: String.raw`\%\text{Discount} = \frac{600 - 420}{600} \times 100\% = 30\%` },
        ],
        jawaban: "Discount is 30%" },
      { level: "MEDIUM", warna: "yellow", no: 3, judul: "Finding the Original Price from Price Paid",
        soal: "A bag is sold at 35% off and you pay $312. What was the original price of the bag?",
        langkah: [
          { label: "Given", isi: "Price paid = $312, Discount = 35%" },
          { label: "Find", isi: "Original price = ?" },
          { label: "Solution", rumus: String.raw`\text{Original} = \frac{312}{0.65} = \$480` },
        ],
        jawaban: "Original bag price = $480" },
      { level: "MEDIUM", warna: "yellow", no: 4, judul: "Double Discount",
        soal: 'A store offers "15% + 10% Off" on shoes originally priced at $500. What is the price paid? What is the effective discount?',
        langkah: [
          { label: "Given", isi: "Original = $500, d₁ = 15%, d₂ = 10%" },
          { label: "Find", isi: "Price paid and effective % discount" },
          { label: "Step 1 – After 15% discount", rumus: String.raw`85\% \times 500 = \$425` },
          { label: "Step 2 – After 10% discount", rumus: String.raw`90\% \times 425 = \$382.50` },
          { label: "Effective Discount", rumus: String.raw`\%\text{eff} = \frac{500 - 382.50}{500} \times 100\% = 23.5\%` },
        ],
        jawaban: "Price paid = $382.50 | Effective discount = 23.5% (not 25%!)" },
      { level: "HARD", warna: "red", no: 5, judul: "Double Discount + Profit/Loss",
        soal: "A merchant buys a jacket for $400. He labels it at $650, then offers 20% + 10% off. Did the merchant profit or lose? By how much?",
        langkah: [
          { label: "Given", isi: "Cost = $400, Label price = $650, Double discount 20% + 10%" },
          { label: "Step 1 – After 20% discount", rumus: String.raw`80\% \times 650 = \$520` },
          { label: "Step 2 – After 10% discount", rumus: String.raw`90\% \times 520 = \$468` },
          { label: "Step 3 – Profit/Loss", rumus: String.raw`\text{Profit} = 468 - 400 = \$68` },
        ],
        jawaban: "Merchant still made a PROFIT of $68 despite the double discount." },
    ],
    pembahasan: "SOLUTION:",
    secKesalahanTitle: "Common Mistakes",
    kesalahan: [
      { salah: "Treating 20% + 10% off as 30% off", benar: "Double discounts are NOT added together. Calculate step by step: the second discount applies to the price after the first discount. Effective discount = 28%, not 30%." },
      { salah: "Calculating the discount from the price paid instead of the original price", benar: "Discounts are always calculated from the ORIGINAL (pre-discount) price. The price paid is only the final result." },
      { salah: "Forgetting to convert % to decimal (e.g., writing 25 instead of 0.25)", benar: "Always divide by 100: 25% = 25 ÷ 100 = 0.25. Multiply the original price by 0.25, not 25." },
      { salah: "Finding the original price by adding the discount back to the price paid", benar: "To find the original price: Original = Price Paid ÷ (1 − %Discount). Do not add or subtract directly." },
    ],
    secKuisTitle: "Test Your Understanding — Mini Quiz (5 Questions)",
    kuisIntro: "Complete these 5 questions to check your understanding. Answers and explanations appear immediately after choosing!",
    soalLabel: "Question",
    quizBenar: "✓ Correct!",
    quizSalah: "✗ Not quite right.",
    sebelumnya: "← Previous",
    lanjut: "Next →",
    lihatHasil: "See Results",
    hasilKuis: "Quiz Results",
    benar: "Correct",
    cobaLagi: "Try Again",
    quizPesan: ["Excellent! You understand discounts very well.", "Good! Review the parts you got wrong.", "Keep going! Re-read the material and try again."],
    quiz: [
      { soal: "A pair of shoes priced at $450 gets a 20% discount. What is the price to pay?", pilihan: ["$90","$360","$380","$400"], benar: 1, penjelasan: "Price Paid = (100% − 20%) × $450 = 80% × $450 = $360" },
      { soal: "A bag is sold for $312 after a 35% discount. What was the original price?", pilihan: ["$420","$460","$480","$500"], benar: 2, penjelasan: "Original = $312 ÷ (100% − 35%) = $312 ÷ 0.65 = $480" },
      { soal: '"20% + 10% Off" promo from a $200 price. What is the price paid?', pilihan: ["$140","$144","$160","$180"], benar: 1, penjelasan: "20% off: $200 × 80% = $160. 10% off: $160 × 90% = $144." },
      { soal: "A jacket originally $600 is sold for $420. What is the discount percentage?", pilihan: ["25%","28%","30%","35%"], benar: 2, penjelasan: "Difference = $600 − $420 = $180. % Discount = $180 ÷ $600 × 100% = 30%" },
      { soal: "Pants cost $225 after a 25% discount. What was the original price?", pilihan: ["$280","$300","$320","$350"], benar: 1, penjelasan: "Original = $225 ÷ (100% − 25%) = $225 ÷ 0.75 = $300" },
    ],
    secRangkumanTitle: "Discount Summary",
    rangkuman: [
      "Discount = a price reduction expressed as a percentage, always calculated from the ORIGINAL price.",
      "Discount Amount ($) = (%Discount ÷ 100) × Original Price.",
      "Price Paid = (100% − %Discount) × Original Price. Quick method: multiply by the remaining percent.",
      "Original Price = Price Paid ÷ (1 − %Discount). Use when price paid is known.",
      "%Discount = (Difference ÷ Original Price) × 100%. Use when both prices are known.",
      "Double discount (e.g. 20%+10%) is NOT the same as 30%. Calculate step-by-step; effective discount = 28%.",
      "Discounts are often combined with tax (VAT) and profit/loss in word problems.",
    ],
    rangkumanKoneksiTitle: "Connections to Other Topics:",
    rangkumanKoneksiBody: "VAT: Discount is calculated first, VAT is calculated from the price AFTER discount.\nProfit/Loss: The merchant gives a discount but the final price paid must still exceed capital.\nPercentage: Discounts are a real-life application of percent and proportion.",
    kalkModeHarga: "Calc Price Paid",
    kalkModeCari: "Find Original",
    kalkModePersen: "Find % Discount",
    kalkModeGanda: "Double Discount",
    kalkHargaAwalLabel: "Original Price",
    kalkHargaBayarLabel: "Price Paid",
    kalkDiskonLabel: "Discount (%)",
    kalkD1Label: "Discount 1 (%)",
    kalkD2Label: "Discount 2 (%)",
    kalkHasilDiskon: "Discount",
    kalkHasilBayar: "Price Paid",
    kalkHasilAsli: "Original Price",
    kalkHasilPersen: "% Discount",
    kalkEfektif: "Effective Discount",
    kalkPH: "e.g. 300",
    kalkPHBayar: "e.g. 240",
    kalkPHPersen: "e.g. 25",
    kalkDesc1: "Enter original price and discount % → get discount amount & price paid.",
    kalkDesc2: "Enter price paid and discount % → find original price before discount.",
    kalkDesc3: "Enter original and price paid → calculate discount percentage.",
    kalkDesc4: "Enter two step-by-step discounts → see the true effective discount.",
    contoRumus: "Example:",
  },
  ja: {
    title: "割引",
    subtitle: "中学1年 · 社会算数 · 数学",
    back: "← 社会算数に戻る",
    secIntroTitle: "割引とは？",
    introBody: "オンラインショッピングやモールでよく目にする、取り消し線の入った価格とその下の新しい価格。それが割引です — 売り手が提供する価格の値引きで、元の価格に対する割合（パーセント）で表されます。",
    cardHargaAwal: "元の価格", cardHargaAwalDesc: "割引前の価格（通常は取り消し線が引かれる）",
    cardBesarDiskon: "割引額", cardBesarDiskonDesc: "元の価格から差し引かれる金額",
    cardHargaBayar: "支払額", cardHargaBayarDesc: "買い手が実際に支払う価格",
    prinsipTitle: "🔑 最重要原則：",
    prinsipBody: "割引は常に元の価格から計算します。支払額からではありません。これは絶対に混同してはいけない基本ルールです！",
    contohLabel: "実際の例：",
    hematLabel: "節約",
    bayarHanya: "支払いは",
    diskonBadge: "割引",
    secRumusTitle: "すべての割引公式",
    rumusIntro: "マスターすべき4種類の公式があります：",
    rumus: [
      { no: "1", warna: "green", judul: "割引額の計算（ドル）",
        rumus: String.raw`\text{割引額} = \frac{\%\text{割引}}{100} \times \text{元の価格}`,
        contoh: "$400の25%割引 = 0.25 × $400 = $100" },
      { no: "2", warna: "cyan", judul: "支払額の計算",
        rumus: String.raw`\text{支払額} = \left(1 - \frac{\%\text{割引}}{100}\right) \times \text{元の価格}`,
        contoh: "25%割引：支払額 = (1 − 0.25) × $400 = 0.75 × $400 = $300" },
      { no: "3", warna: "purple", judul: "元の価格を求める（支払額がわかるとき）",
        rumus: String.raw`\text{元の価格} = \frac{\text{支払額}}{1 - \frac{\%\text{割引}}{100}}`,
        contoh: "25%割引後$300支払い：元の価格 = $300 ÷ 0.75 = $400" },
      { no: "4", warna: "orange", judul: "割引率を求める",
        rumus: String.raw`\%\text{割引} = \frac{\text{元の価格} - \text{支払額}}{\text{元の価格}} \times 100\%`,
        contoh: "元の価格$400、支払額$300：割引率 = (100 ÷ 400) × 100% = 25%" },
    ],
    tipsCepat: "クイックヒント：割引が",
    tipsCepatMid: "なら元の価格の",
    tipsCepatEnd: "だけ支払えばよい。30%割引 → 70%支払い。15%割引 → 85%支払い。直接掛け算するだけ！",
    secVisualTitle: "ビジュアル：割引を視覚的に理解する",
    visualDesc: "元の価格を100%と考えます。赤い部分が割引（値引き）、青い部分が支払い分です。",
    visualBarLabel: "{p}%割引 → {q}%支払い",
    visualNote: "注目：割引（赤）が大きいほど支払い（青）が少なくなります。合計は常に100%です。",
    secKalkTitle: "インタラクティブ割引電卓",
    kalkIntro: "試してみよう！計算タイプを選んで、数値を入力すると結果がすぐに表示されます。",
    secGandaTitle: "二重割引（ダブル・ディスカウント）",
    gandaBody: '"20%割引+10%割引"のプロモは30%割引とは異なります！',
    gandaRumusTitle: "二重割引の公式（速算法）：",
    gandaD1: "1つ目の割引（%）、",
    gandaD2: "2つ目の割引（%）",
    gandaIlust: "完全解説：20%+10%割引、元の価格",
    gandaHargaAwal: "元の価格",
    gandaSetelah1: "20%割引後：80% ×",
    gandaSetelah2: "10%割引後：90% ×",
    gandaSalahLabel: "足し算（誤り）",
    gandaBenarLabel: "二重割引（正しい）",
    gandaSelisih: "実効割引 = 28%、30%ではない！（差額",
    secPersenDiskonTitle: "2つの価格から割引率を求める",
    persenDiskonBody: "元の価格と売価がわかっていて、割引率を求める必要がある場合があります。文章問題によく出てきます。",
    persenDiskonRumusTitle: "割引率を求める公式：",
    persenDiskonContohLabel: "例題：",
    persenDiskonContohSoal: "元の価格$750の靴が$525で売られた。割引率は何%か？",
    persenDiskonResult: "割引率は30%。",
    secContohTitle: "例題と解説",
    soalContoh: [
      { level: "基本", warna: "green", no: 1, judul: "単一割引 – 支払額を求める",
        soal: "$280のシャツが25%割引になった。支払額はいくらか？",
        langkah: [
          { label: "既知", isi: "元の価格 = $280、割引 = 25%" },
          { label: "求める", isi: "支払額 = ?" },
          { label: "解法", rumus: String.raw`\text{支払額} = (100\% - 25\%) \times 280 = 75\% \times 280 = \$210` },
        ],
        jawaban: "支払額 = $210（$70の節約）" },
      { level: "基本", warna: "green", no: 2, judul: "単一割引 – 割引率を求める",
        soal: "ジャケットの元の価格は$600で$420で売られた。割引率は何%か？",
        langkah: [
          { label: "既知", isi: "元の価格 = $600、支払額 = $420" },
          { label: "求める", isi: "割引率 = ?" },
          { label: "解法", rumus: String.raw`\%\text{割引} = \frac{600 - 420}{600} \times 100\% = 30\%` },
        ],
        jawaban: "割引率は30%" },
      { level: "標準", warna: "yellow", no: 3, judul: "支払額から元の価格を求める",
        soal: "バッグが35%割引で$312で売られた。元の価格はいくらか？",
        langkah: [
          { label: "既知", isi: "支払額 = $312、割引 = 35%" },
          { label: "求める", isi: "元の価格 = ?" },
          { label: "解法", rumus: String.raw`\text{元の価格} = \frac{312}{0.65} = \$480` },
        ],
        jawaban: "元の価格 = $480" },
      { level: "標準", warna: "yellow", no: 4, judul: "二重割引",
        soal: '店が$500の靴に"15%+10%割引"を提供した。支払額はいくらか？実効割引率は？',
        langkah: [
          { label: "既知", isi: "元の価格 = $500、d₁ = 15%、d₂ = 10%" },
          { label: "求める", isi: "支払額と実効割引率" },
          { label: "ステップ1 – 15%割引後", rumus: String.raw`85\% \times 500 = \$425` },
          { label: "ステップ2 – 10%割引後", rumus: String.raw`90\% \times 425 = \$382.50` },
          { label: "実効割引", rumus: String.raw`\%\text{実効} = \frac{500 - 382.50}{500} \times 100\% = 23.5\%` },
        ],
        jawaban: "支払額 = $382.50 | 実効割引 = 23.5%（25%ではない！）" },
      { level: "発展", warna: "red", no: 5, judul: "二重割引 + 利益・損失",
        soal: "商人がジャケットを$400で仕入れ、定価$650で20%+10%割引を提供した。利益か損失か？",
        langkah: [
          { label: "既知", isi: "仕入れ価格 = $400、定価 = $650、二重割引20%+10%" },
          { label: "ステップ1 – 20%割引後", rumus: String.raw`80\% \times 650 = \$520` },
          { label: "ステップ2 – 10%割引後", rumus: String.raw`90\% \times 520 = \$468` },
          { label: "ステップ3 – 利益・損失", rumus: String.raw`\text{利益} = 468 - 400 = \$68` },
        ],
        jawaban: "二重割引にもかかわらず商人は$68の利益を得た。" },
    ],
    pembahasan: "解説：",
    secKesalahanTitle: "よくある間違い",
    kesalahan: [
      { salah: "20%割引+10%割引を30%割引と考える", benar: "二重割引は足し算しません。段階的に計算します：2つ目の割引は1つ目の割引後の価格に適用。実効割引 = 28%、30%ではありません。" },
      { salah: "支払額から割引を計算する", benar: "割引は常に元の（割引前の）価格から計算します。支払額は最終結果に過ぎません。" },
      { salah: "%を小数に変換し忘れる（例：0.25ではなく25と書く）", benar: "常に100で割ります：25% = 25 ÷ 100 = 0.25。元の価格に25ではなく0.25を掛けます。" },
      { salah: "元の価格を「支払額＋割引額」で求める", benar: "元の価格を求めるには：元の価格 = 支払額 ÷ (1 − %割引)。直接足し引きしないこと。" },
    ],
    secKuisTitle: "理解度チェック — ミニクイズ（5問）",
    kuisIntro: "この5問を解いて理解度を確認しましょう。選択後すぐに答えと解説が表示されます！",
    soalLabel: "問題",
    quizBenar: "✓ 正解！",
    quizSalah: "✗ 惜しい。",
    sebelumnya: "← 前へ",
    lanjut: "次へ →",
    lihatHasil: "結果を見る",
    hasilKuis: "クイズ結果",
    benar: "正解",
    cobaLagi: "もう一度",
    quizPesan: ["すばらしい！割引をよく理解しています。", "よくできました！間違えた部分を復習しましょう。", "頑張って！教材を読み直してもう一度挑戦しましょう。"],
    quiz: [
      { soal: "$450の靴が20%割引になった。支払額はいくらか？", pilihan: ["$90","$360","$380","$400"], benar: 1, penjelasan: "支払額 = (100% − 20%) × $450 = 80% × $450 = $360" },
      { soal: "$312で買えるバッグは35%割引後の価格。元の価格はいくらか？", pilihan: ["$420","$460","$480","$500"], benar: 2, penjelasan: "元の価格 = $312 ÷ (100% − 35%) = $312 ÷ 0.65 = $480" },
      { soal: "$200の商品に「20%+10%割引」。支払額はいくらか？", pilihan: ["$140","$144","$160","$180"], benar: 1, penjelasan: "20%割引：$200 × 80% = $160。10%割引：$160 × 90% = $144。" },
      { soal: "$600のジャケットが$420で売られた。割引率は何%か？", pilihan: ["25%","28%","30%","35%"], benar: 2, penjelasan: "差額 = $600 − $420 = $180。割引率 = $180 ÷ $600 × 100% = 30%" },
      { soal: "25%割引後のズボンの値段は$225。元の価格はいくらか？", pilihan: ["$280","$300","$320","$350"], benar: 1, penjelasan: "元の価格 = $225 ÷ (100% − 25%) = $225 ÷ 0.75 = $300" },
    ],
    secRangkumanTitle: "割引まとめ",
    rangkuman: [
      "割引 = 価格の値引きで割合（%）で表される。常に元の価格から計算。",
      "割引額（$）= (%割引 ÷ 100) × 元の価格。",
      "支払額 = (100% − %割引) × 元の価格。残りの%を直接掛けるだけ。",
      "元の価格 = 支払額 ÷ (1 − %割引)。支払額がわかっているときに使う。",
      "%割引 = (差額 ÷ 元の価格) × 100%。2つの価格がわかっているときに使う。",
      "二重割引（例：20%+10%）は30%と同じではない。段階的に計算；実効割引 = 28%。",
      "割引は文章問題でVATや利益・損失と組み合わさることが多い。",
    ],
    rangkumanKoneksiTitle: "他のトピックとのつながり：",
    rangkumanKoneksiBody: "消費税：割引を先に計算し、消費税は割引後の価格から計算。\n利益・損失：商人が割引を提供しても最終的な支払額は仕入れ価格を上回る必要がある。\n割合：割引は割合と比例の実際の応用例。",
    kalkModeHarga: "支払額を計算",
    kalkModeCari: "元の価格を求める",
    kalkModePersen: "割引率を求める",
    kalkModeGanda: "二重割引",
    kalkHargaAwalLabel: "元の価格",
    kalkHargaBayarLabel: "支払額",
    kalkDiskonLabel: "割引率 (%)",
    kalkD1Label: "割引1 (%)",
    kalkD2Label: "割引2 (%)",
    kalkHasilDiskon: "割引額",
    kalkHasilBayar: "支払額",
    kalkHasilAsli: "元の価格",
    kalkHasilPersen: "割引率",
    kalkEfektif: "実効割引",
    kalkPH: "例：300",
    kalkPHBayar: "例：240",
    kalkPHPersen: "例：25",
    kalkDesc1: "元の価格と割引率を入力 → 割引額と支払額を計算。",
    kalkDesc2: "支払額と割引率を入力 → 割引前の元の価格を計算。",
    kalkDesc3: "元の価格と支払額を入力 → 割引率を計算。",
    kalkDesc4: "2段階の割引率を入力 → 実際の実効割引を確認。",
    contoRumus: "例：",
  },
  "ms-MY": {
    title: "DISKAUN",
    subtitle: "Tingkatan 1 · Aritmetik Sosial · Matematik",
    back: "← Kembali ke Aritmetik Sosial",
    secIntroTitle: "Apakah Diskaun?",
    introBody: "Apabila membeli-belah dalam talian atau di pusat membeli-belah, kita sering melihat harga yang dicoret dengan harga baharu di bawahnya. Itulah diskaun — pengurangan harga yang diberikan oleh penjual, dinyatakan sebagai peratusan daripada harga asal.",
    cardHargaAwal: "Harga Asal", cardHargaAwalDesc: "Harga sebelum sebarang pengurangan (biasanya dicoret)",
    cardBesarDiskon: "Jumlah Diskaun", cardBesarDiskonDesc: "Jumlah dolar yang ditolak daripada harga asal",
    cardHargaBayar: "Harga Dibayar", cardHargaBayarDesc: "Harga sebenar yang dibayar pembeli",
    prinsipTitle: "🔑 Prinsip Terpenting:",
    prinsipBody: "Diskaun sentiasa dikira daripada harga ASAL, bukan harga yang dibayar. Ini peraturan asas yang tidak boleh dikelirukan!",
    contohLabel: "Contoh kehidupan sebenar:",
    hematLabel: "Jimat",
    bayarHanya: "bayar hanya",
    diskonBadge: "DISKAUN",
    secRumusTitle: "Semua Rumus Diskaun",
    rumusIntro: "Terdapat 4 jenis rumus untuk dikuasai:",
    rumus: [
      { no: "1", warna: "green", judul: "Mengira Jumlah Diskaun (dalam dolar)",
        rumus: String.raw`\text{Discount} = \frac{\%\text{Discount}}{100} \times \text{Original Price}`,
        contoh: "Diskaun 25% atas $400 = 0.25 × $400 = $100" },
      { no: "2", warna: "cyan", judul: "Mengira Harga Dibayar",
        rumus: String.raw`\text{Price Paid} = \left(1 - \frac{\%\text{Discount}}{100}\right) \times \text{Original Price}`,
        contoh: "Diskaun 25%: Harga Dibayar = (1 − 0.25) × $400 = 0.75 × $400 = $300" },
      { no: "3", warna: "purple", judul: "Mencari Harga Asal (apabila harga dibayar diketahui)",
        rumus: String.raw`\text{Original Price} = \frac{\text{Price Paid}}{1 - \frac{\%\text{Discount}}{100}}`,
        contoh: "Harga dibayar $300 selepas diskaun 25%: Asal = $300 ÷ 0.75 = $400" },
      { no: "4", warna: "orange", judul: "Mencari Peratusan Diskaun",
        rumus: String.raw`\%\text{Discount} = \frac{\text{Original} - \text{Price Paid}}{\text{Original}} \times 100\%`,
        contoh: "Asal $400, dibayar $300: % diskaun = (100 ÷ 400) × 100% = 25%" },
    ],
    tipsCepat: "Petua Pantas: Jika diskaun ialah",
    tipsCepatMid: "anda hanya membayar",
    tipsCepatEnd: "daripada harga asal. Diskaun 30% → bayar 70%. Diskaun 15% → bayar 85%. Darabkan terus sahaja!",
    secVisualTitle: "Visualisasi: Memahami Diskaun secara Visual",
    visualDesc: "Anggap harga asal sebagai 100%. Bahagian merah ditolak (diskaun), bahagian biru ialah apa yang anda bayar.",
    visualBarLabel: "Diskaun {p}% → Bayar {q}%",
    visualNote: "Perhatikan: Semakin besar diskaun (merah), semakin sedikit anda bayar (biru). Jumlahnya sentiasa 100% — diskaun + dibayar tidak pernah melebihi atau kurang daripada harga asal.",
    secKalkTitle: "Kalkulator Diskaun Interaktif",
    kalkIntro: "Cuba sendiri! Pilih jenis pengiraan, masukkan nilai, dan lihat hasilnya serta-merta.",
    secGandaTitle: "Diskaun Berganda",
    gandaBody: "Promosi \"Diskaun 20% + 10%\" BUKAN sama dengan diskaun 30%!",
    gandaRumusTitle: "Rumus Diskaun Berganda (Kaedah Pantas):",
    gandaD1: "diskaun pertama (%),",
    gandaD2: "diskaun kedua (%)",
    gandaIlust: "ILUSTRASI PENUH: Diskaun 20% + 10% daripada",
    gandaHargaAwal: "Harga Asal",
    gandaSetelah1: "Selepas diskaun 20%: 80% ×",
    gandaSetelah2: "Selepas diskaun 10%: 90% ×",
    gandaSalahLabel: "Jika dijumlahkan (SALAH)",
    gandaBenarLabel: "Diskaun Berganda (BETUL)",
    gandaSelisih: "Diskaun efektif = 28%, bukan 30%! (Beza",
    secPersenDiskonTitle: "Mencari % Diskaun daripada Dua Harga",
    persenDiskonBody: "Kadangkala kita tahu harga asal dan harga jualan, kemudian perlu mencari peratusan diskaun. Ini sering muncul dalam soalan cerita.",
    persenDiskonRumusTitle: "Rumus untuk mencari peratusan diskaun:",
    persenDiskonContohLabel: "SOALAN CONTOH:",
    persenDiskonContohSoal: "Kasut berharga asal $750 dijual pada $525. Berapakah peratusan diskaun?",
    persenDiskonResult: "Diskaunnya ialah 30%.",
    secContohTitle: "Contoh Berfungsi",
    soalContoh: [
      { level: "MUDAH", warna: "green", no: 1, judul: "Diskaun Tunggal – Mencari Harga Dibayar",
        soal: "Sehelai baju berharga $280 mendapat diskaun 25%. Berapakah harga yang perlu dibayar?",
        langkah: [
          { label: "Diberi", isi: "Harga asal = $280, Diskaun = 25%" },
          { label: "Cari", isi: "Harga dibayar = ?" },
          { label: "Penyelesaian", rumus: String.raw`\text{Price Paid} = (100\% - 25\%) \times 280 = 75\% \times 280 = \$210` },
        ],
        jawaban: "Harga dibayar = $210 (jimat $70)" },
      { level: "MUDAH", warna: "green", no: 2, judul: "Diskaun Tunggal – Mencari % Diskaun",
        soal: "Harga asal sehelai jaket ialah $600 dan dijual pada $420. Berapakah peratusan diskaun?",
        langkah: [
          { label: "Diberi", isi: "Asal = $600, Harga dibayar = $420" },
          { label: "Cari", isi: "% Diskaun = ?" },
          { label: "Penyelesaian", rumus: String.raw`\%\text{Discount} = \frac{600 - 420}{600} \times 100\% = 30\%` },
        ],
        jawaban: "Diskaunnya ialah 30%" },
      { level: "SEDERHANA", warna: "yellow", no: 3, judul: "Mencari Harga Asal daripada Harga Dibayar",
        soal: "Sebuah beg dijual dengan diskaun 35% dan anda membayar $312. Berapakah harga asal beg itu?",
        langkah: [
          { label: "Diberi", isi: "Harga dibayar = $312, Diskaun = 35%" },
          { label: "Cari", isi: "Harga asal = ?" },
          { label: "Penyelesaian", rumus: String.raw`\text{Original} = \frac{312}{0.65} = \$480` },
        ],
        jawaban: "Harga asal beg = $480" },
      { level: "SEDERHANA", warna: "yellow", no: 4, judul: "Diskaun Berganda",
        soal: "Sebuah kedai menawarkan \"Diskaun 15% + 10%\" untuk kasut berharga asal $500. Berapakah harga yang dibayar? Berapakah diskaun efektif?",
        langkah: [
          { label: "Diberi", isi: "Asal = $500, d₁ = 15%, d₂ = 10%" },
          { label: "Cari", isi: "Harga dibayar dan % diskaun efektif" },
          { label: "Langkah 1 – Selepas diskaun 15%", rumus: String.raw`85\% \times 500 = \$425` },
          { label: "Langkah 2 – Selepas diskaun 10%", rumus: String.raw`90\% \times 425 = \$382.50` },
          { label: "Diskaun Efektif", rumus: String.raw`\%\text{eff} = \frac{500 - 382.50}{500} \times 100\% = 23.5\%` },
        ],
        jawaban: "Harga dibayar = $382.50 | Diskaun efektif = 23.5% (bukan 25%!)" },
      { level: "SUKAR", warna: "red", no: 5, judul: "Diskaun Berganda + Untung/Rugi",
        soal: "Seorang peniaga membeli sehelai jaket dengan harga $400. Dia melabelkannya $650, kemudian menawarkan diskaun 20% + 10%. Adakah peniaga itu untung atau rugi? Berapa banyak?",
        langkah: [
          { label: "Diberi", isi: "Kos = $400, Harga label = $650, Diskaun berganda 20% + 10%" },
          { label: "Langkah 1 – Selepas diskaun 20%", rumus: String.raw`80\% \times 650 = \$520` },
          { label: "Langkah 2 – Selepas diskaun 10%", rumus: String.raw`90\% \times 520 = \$468` },
          { label: "Langkah 3 – Untung/Rugi", rumus: String.raw`\text{Profit} = 468 - 400 = \$68` },
        ],
        jawaban: "Peniaga masih UNTUNG $68 walaupun diskaun berganda." },
    ],
    pembahasan: "PENYELESAIAN:",
    secKesalahanTitle: "Kesilapan Lazim",
    kesalahan: [
      { salah: "Menganggap diskaun 20% + 10% sebagai diskaun 30%", benar: "Diskaun berganda TIDAK dijumlahkan. Kira langkah demi langkah: diskaun kedua dikenakan pada harga selepas diskaun pertama. Diskaun efektif = 28%, bukan 30%." },
      { salah: "Mengira diskaun daripada harga dibayar dan bukannya harga asal", benar: "Diskaun sentiasa dikira daripada harga ASAL (sebelum diskaun). Harga dibayar hanyalah hasil akhir." },
      { salah: "Lupa menukar % kepada perpuluhan (cth., menulis 25 dan bukannya 0.25)", benar: "Sentiasa bahagi dengan 100: 25% = 25 ÷ 100 = 0.25. Darabkan harga asal dengan 0.25, bukan 25." },
      { salah: "Mencari harga asal dengan menambah semula diskaun kepada harga dibayar", benar: "Untuk mencari harga asal: Asal = Harga Dibayar ÷ (1 − %Diskaun). Jangan tambah atau tolak terus." },
    ],
    secKuisTitle: "Uji Kefahaman Anda — Kuiz Mini (5 Soalan)",
    kuisIntro: "Lengkapkan 5 soalan ini untuk menyemak kefahaman anda. Jawapan dan penjelasan muncul serta-merta selepas anda memilih!",
    soalLabel: "Soalan",
    quizBenar: "✓ Betul!",
    quizSalah: "✗ Kurang tepat.",
    sebelumnya: "← Sebelumnya",
    lanjut: "Seterusnya →",
    lihatHasil: "Lihat Keputusan",
    hasilKuis: "Keputusan Kuiz",
    benar: "Betul",
    cobaLagi: "Cuba Lagi",
    quizPesan: ["Cemerlang! Anda sangat memahami diskaun.", "Bagus! Semak semula bahagian yang salah.", "Teruskan! Baca semula bahan dan cuba lagi."],
    quiz: [
      { soal: "Sepasang kasut berharga $450 mendapat diskaun 20%. Berapakah harga yang perlu dibayar?", pilihan: ["$90","$360","$380","$400"], benar: 1, penjelasan: "Harga Dibayar = (100% − 20%) × $450 = 80% × $450 = $360" },
      { soal: "Sebuah beg dijual pada $312 selepas diskaun 35%. Berapakah harga asalnya?", pilihan: ["$420","$460","$480","$500"], benar: 2, penjelasan: "Asal = $312 ÷ (100% − 35%) = $312 ÷ 0.65 = $480" },
      { soal: "Promosi \"Diskaun 20% + 10%\" daripada harga $200. Berapakah harga yang dibayar?", pilihan: ["$140","$144","$160","$180"], benar: 1, penjelasan: "Diskaun 20%: $200 × 80% = $160. Diskaun 10%: $160 × 90% = $144." },
      { soal: "Sehelai jaket berharga asal $600 dijual pada $420. Berapakah peratusan diskaun?", pilihan: ["25%","28%","30%","35%"], benar: 2, penjelasan: "Beza = $600 − $420 = $180. % Diskaun = $180 ÷ $600 × 100% = 30%" },
      { soal: "Seluar berharga $225 selepas diskaun 25%. Berapakah harga asalnya?", pilihan: ["$280","$300","$320","$350"], benar: 1, penjelasan: "Asal = $225 ÷ (100% − 25%) = $225 ÷ 0.75 = $300" },
    ],
    secRangkumanTitle: "Ringkasan Diskaun",
    rangkuman: [
      "Diskaun = pengurangan harga yang dinyatakan sebagai peratusan, sentiasa dikira daripada harga ASAL.",
      "Jumlah Diskaun ($) = (%Diskaun ÷ 100) × Harga Asal.",
      "Harga Dibayar = (100% − %Diskaun) × Harga Asal. Kaedah pantas: darab dengan peratusan yang tinggal.",
      "Harga Asal = Harga Dibayar ÷ (1 − %Diskaun). Gunakan apabila harga dibayar diketahui.",
      "%Diskaun = (Beza ÷ Harga Asal) × 100%. Gunakan apabila kedua-dua harga diketahui.",
      "Diskaun berganda (cth. 20%+10%) TIDAK sama dengan 30%. Kira langkah demi langkah; diskaun efektif = 28%.",
      "Diskaun sering digabungkan dengan cukai (VAT) dan untung/rugi dalam soalan cerita.",
    ],
    rangkumanKoneksiTitle: "Kaitan dengan Topik Lain:",
    rangkumanKoneksiBody: "VAT: Diskaun dikira dahulu, VAT dikira daripada harga SELEPAS diskaun.\nUntung/Rugi: Peniaga memberi diskaun tetapi harga akhir yang dibayar mesti melebihi modal.\nPeratusan: Diskaun ialah aplikasi sebenar peratusan dan perkadaran.",
    kalkModeHarga: "Kira Harga Dibayar",
    kalkModeCari: "Cari Harga Asal",
    kalkModePersen: "Cari % Diskaun",
    kalkModeGanda: "Diskaun Berganda",
    kalkHargaAwalLabel: "Harga Asal",
    kalkHargaBayarLabel: "Harga Dibayar",
    kalkDiskonLabel: "Diskaun (%)",
    kalkD1Label: "Diskaun 1 (%)",
    kalkD2Label: "Diskaun 2 (%)",
    kalkHasilDiskon: "Diskaun",
    kalkHasilBayar: "Harga Dibayar",
    kalkHasilAsli: "Harga Asal",
    kalkHasilPersen: "% Diskaun",
    kalkEfektif: "Diskaun Efektif",
    kalkPH: "e.g. 300",
    kalkPHBayar: "e.g. 240",
    kalkPHPersen: "e.g. 25",
    kalkDesc1: "Masukkan harga asal dan % diskaun → dapatkan jumlah diskaun & harga dibayar.",
    kalkDesc2: "Masukkan harga dibayar dan % diskaun → cari harga asal sebelum diskaun.",
    kalkDesc3: "Masukkan harga asal dan harga dibayar → kira peratusan diskaun.",
    kalkDesc4: "Masukkan dua diskaun berperingkat → lihat diskaun efektif yang sebenar.",
    contoRumus: "Contoh:",
  },
  "zh-CN": {
    title: "折扣",
    subtitle: "七年级 · 社会算术 · 数学",
    back: "← 返回社会算术",
    secIntroTitle: "什么是折扣？",
    introBody: "在网上或商场购物时，我们常看到一个被划掉的价格，下面是新的价格。这就是折扣——卖家给出的降价，用占原价的百分比表示。",
    cardHargaAwal: "原价", cardHargaAwalDesc: "任何减价之前的价格（通常被划掉）",
    cardBesarDiskon: "折扣金额", cardBesarDiskonDesc: "从原价中扣除的金额",
    cardHargaBayar: "实付价格", cardHargaBayarDesc: "买家实际支付的价格",
    prinsipTitle: "🔑 最重要的原则：",
    prinsipBody: "折扣始终按“原价”计算，而不是实付价格。这是绝对不能混淆的基本规则！",
    contohLabel: "生活中的例子：",
    hematLabel: "节省",
    bayarHanya: "只需支付",
    diskonBadge: "折扣",
    secRumusTitle: "所有折扣公式",
    rumusIntro: "需要掌握 4 类公式：",
    rumus: [
      { no: "1", warna: "green", judul: "计算折扣金额（美元）",
        rumus: String.raw`\text{Discount} = \frac{\%\text{Discount}}{100} \times \text{Original Price}`,
        contoh: "$400 打 25% 折扣 = 0.25 × $400 = $100" },
      { no: "2", warna: "cyan", judul: "计算实付价格",
        rumus: String.raw`\text{Price Paid} = \left(1 - \frac{\%\text{Discount}}{100}\right) \times \text{Original Price}`,
        contoh: "25% 折扣：实付价格 = (1 − 0.25) × $400 = 0.75 × $400 = $300" },
      { no: "3", warna: "purple", judul: "求原价（已知实付价格时）",
        rumus: String.raw`\text{Original Price} = \frac{\text{Price Paid}}{1 - \frac{\%\text{Discount}}{100}}`,
        contoh: "打 25% 折扣后实付 $300：原价 = $300 ÷ 0.75 = $400" },
      { no: "4", warna: "orange", judul: "求折扣百分比",
        rumus: String.raw`\%\text{Discount} = \frac{\text{Original} - \text{Price Paid}}{\text{Original}} \times 100\%`,
        contoh: "原价 $400，实付 $300：折扣% = (100 ÷ 400) × 100% = 25%" },
    ],
    tipsCepat: "速算小窍门：如果折扣是",
    tipsCepatMid: "你只需支付",
    tipsCepatEnd: "原价。减 30% → 付 70%。减 15% → 付 85%。直接相乘就行！",
    secVisualTitle: "可视化：直观理解折扣",
    visualDesc: "把原价看作 100%。红色部分是被扣除的（折扣），蓝色部分是你要支付的。",
    visualBarLabel: "折扣 {p}% → 支付 {q}%",
    visualNote: "注意：折扣（红色）越大，你付的（蓝色）越少。总和始终是 100%——折扣 + 实付永远不会超过或低于原价。",
    secKalkTitle: "互动折扣计算器",
    kalkIntro: "自己试一试！选择计算类型，输入数值，立即看到结果。",
    secGandaTitle: "双重折扣",
    gandaBody: "“20% + 10% 折扣”的促销并不等于 30% 折扣！",
    gandaRumusTitle: "双重折扣公式（速算法）：",
    gandaD1: "第一次折扣（%），",
    gandaD2: "第二次折扣（%）",
    gandaIlust: "完整图示：从原价打 20% + 10% 折扣",
    gandaHargaAwal: "原价",
    gandaSetelah1: "打 20% 折扣后：80% ×",
    gandaSetelah2: "打 10% 折扣后：90% ×",
    gandaSalahLabel: "如果直接相加（错误）",
    gandaBenarLabel: "双重折扣（正确）",
    gandaSelisih: "实际折扣 = 28%，不是 30%！（相差",
    secPersenDiskonTitle: "由两个价格求折扣百分比",
    persenDiskonBody: "有时我们知道原价和售价，需要求折扣百分比。这在应用题中经常出现。",
    persenDiskonRumusTitle: "求折扣百分比的公式：",
    persenDiskonContohLabel: "例题：",
    persenDiskonContohSoal: "原价 $750 的鞋以 $525 出售。折扣百分比是多少？",
    persenDiskonResult: "折扣为 30%。",
    secContohTitle: "例题",
    soalContoh: [
      { level: "简单", warna: "green", no: 1, judul: "单次折扣——求实付价格",
        soal: "一件标价 $280 的衬衫打 25% 折扣。应付多少钱？",
        langkah: [
          { label: "已知", isi: "原价 = $280，折扣 = 25%" },
          { label: "求", isi: "实付价格 = ？" },
          { label: "解答", rumus: String.raw`\text{Price Paid} = (100\% - 25\%) \times 280 = 75\% \times 280 = \$210` },
        ],
        jawaban: "实付价格 = $210（节省 $70）" },
      { level: "简单", warna: "green", no: 2, judul: "单次折扣——求折扣%",
        soal: "一件夹克原价 $600，以 $420 出售。折扣百分比是多少？",
        langkah: [
          { label: "已知", isi: "原价 = $600，实付价格 = $420" },
          { label: "求", isi: "折扣% = ？" },
          { label: "解答", rumus: String.raw`\%\text{Discount} = \frac{600 - 420}{600} \times 100\% = 30\%` },
        ],
        jawaban: "折扣为 30%" },
      { level: "中等", warna: "yellow", no: 3, judul: "由实付价格求原价",
        soal: "一个包打 35% 折扣出售，你付了 $312。这个包的原价是多少？",
        langkah: [
          { label: "已知", isi: "实付价格 = $312，折扣 = 35%" },
          { label: "求", isi: "原价 = ？" },
          { label: "解答", rumus: String.raw`\text{Original} = \frac{312}{0.65} = \$480` },
        ],
        jawaban: "包的原价 = $480" },
      { level: "中等", warna: "yellow", no: 4, judul: "双重折扣",
        soal: "一家商店对原价 $500 的鞋推出“15% + 10% 折扣”。实付价格是多少？实际折扣是多少？",
        langkah: [
          { label: "已知", isi: "原价 = $500，d₁ = 15%，d₂ = 10%" },
          { label: "求", isi: "实付价格和实际折扣%" },
          { label: "第 1 步 – 打 15% 折扣后", rumus: String.raw`85\% \times 500 = \$425` },
          { label: "第 2 步 – 打 10% 折扣后", rumus: String.raw`90\% \times 425 = \$382.50` },
          { label: "实际折扣", rumus: String.raw`\%\text{eff} = \frac{500 - 382.50}{500} \times 100\% = 23.5\%` },
        ],
        jawaban: "实付价格 = $382.50 | 实际折扣 = 23.5%（不是 25%！）" },
      { level: "困难", warna: "red", no: 5, judul: "双重折扣 + 盈亏",
        soal: "一位商人以 $400 买进一件夹克。他标价 $650，然后推出 20% + 10% 折扣。这位商人是赚了还是亏了？赚或亏了多少？",
        langkah: [
          { label: "已知", isi: "成本 = $400，标价 = $650，双重折扣 20% + 10%" },
          { label: "第 1 步 – 打 20% 折扣后", rumus: String.raw`80\% \times 650 = \$520` },
          { label: "第 2 步 – 打 10% 折扣后", rumus: String.raw`90\% \times 520 = \$468` },
          { label: "第 3 步 – 盈亏", rumus: String.raw`\text{Profit} = 468 - 400 = \$68` },
        ],
        jawaban: "尽管有双重折扣，商人仍然盈利 $68。" },
    ],
    pembahasan: "解答：",
    secKesalahanTitle: "常见错误",
    kesalahan: [
      { salah: "把 20% + 10% 折扣当成 30% 折扣", benar: "双重折扣不能直接相加。要一步一步算：第二次折扣是在第一次折扣后的价格上进行的。实际折扣 = 28%，不是 30%。" },
      { salah: "按实付价格而不是原价来计算折扣", benar: "折扣始终按“原价”（折扣前）计算。实付价格只是最终结果。" },
      { salah: "忘记把 % 化成小数（例如写成 25 而不是 0.25）", benar: "一定要除以 100：25% = 25 ÷ 100 = 0.25。用原价乘以 0.25，而不是 25。" },
      { salah: "把折扣加回实付价格来求原价", benar: "求原价：原价 = 实付价格 ÷ (1 − 折扣%)。不要直接加或减。" },
    ],
    secKuisTitle: "检验你的理解——迷你测验（5 题）",
    kuisIntro: "完成这 5 道题来检查你的理解。选择后立即显示答案和解析！",
    soalLabel: "题目",
    quizBenar: "✓ 正确！",
    quizSalah: "✗ 不太对。",
    sebelumnya: "← 上一题",
    lanjut: "下一题 →",
    lihatHasil: "查看结果",
    hasilKuis: "测验结果",
    benar: "正确",
    cobaLagi: "再试一次",
    quizPesan: ["太棒了！你对折扣理解得很好。", "不错！复习一下做错的部分。", "继续加油！重新阅读内容再试一次。"],
    quiz: [
      { soal: "一双原价 $450 的鞋打 20% 折扣。应付多少钱？", pilihan: ["$90","$360","$380","$400"], benar: 1, penjelasan: "实付价格 = (100% − 20%) × $450 = 80% × $450 = $360" },
      { soal: "一个包打 35% 折扣后售价 $312。原价是多少？", pilihan: ["$420","$460","$480","$500"], benar: 2, penjelasan: "原价 = $312 ÷ (100% − 35%) = $312 ÷ 0.65 = $480" },
      { soal: "价格 $200 的商品推出“20% + 10% 折扣”。实付价格是多少？", pilihan: ["$140","$144","$160","$180"], benar: 1, penjelasan: "打 20% 折扣：$200 × 80% = $160。再打 10% 折扣：$160 × 90% = $144。" },
      { soal: "一件原价 $600 的夹克以 $420 出售。折扣百分比是多少？", pilihan: ["25%","28%","30%","35%"], benar: 2, penjelasan: "差额 = $600 − $420 = $180。折扣% = $180 ÷ $600 × 100% = 30%" },
      { soal: "一条裤子打 25% 折扣后是 $225。原价是多少？", pilihan: ["$280","$300","$320","$350"], benar: 1, penjelasan: "原价 = $225 ÷ (100% − 25%) = $225 ÷ 0.75 = $300" },
    ],
    secRangkumanTitle: "折扣小结",
    rangkuman: [
      "折扣 = 用百分比表示的降价，始终按“原价”计算。",
      "折扣金额（$）= (折扣% ÷ 100) × 原价。",
      "实付价格 = (100% − 折扣%) × 原价。速算法：乘以剩下的百分比。",
      "原价 = 实付价格 ÷ (1 − 折扣%)。已知实付价格时使用。",
      "折扣% = (差额 ÷ 原价) × 100%。两个价格都已知时使用。",
      "双重折扣（如 20%+10%）不等于 30%。要分步计算；实际折扣 = 28%。",
      "折扣常与税（VAT）和盈亏一起出现在应用题中。",
    ],
    rangkumanKoneksiTitle: "与其他主题的联系：",
    rangkumanKoneksiBody: "VAT：先算折扣，VAT 按折扣“之后”的价格计算。\n盈亏：商人给了折扣，但最终实付价格仍必须高于成本。\n百分数：折扣是百分数和比例在现实中的应用。",
    kalkModeHarga: "计算实付价格",
    kalkModeCari: "求原价",
    kalkModePersen: "求折扣%",
    kalkModeGanda: "双重折扣",
    kalkHargaAwalLabel: "原价",
    kalkHargaBayarLabel: "实付价格",
    kalkDiskonLabel: "折扣（%）",
    kalkD1Label: "折扣 1（%）",
    kalkD2Label: "折扣 2（%）",
    kalkHasilDiskon: "折扣",
    kalkHasilBayar: "实付价格",
    kalkHasilAsli: "原价",
    kalkHasilPersen: "折扣%",
    kalkEfektif: "实际折扣",
    kalkPH: "e.g. 300",
    kalkPHBayar: "e.g. 240",
    kalkPHPersen: "e.g. 25",
    kalkDesc1: "输入原价和折扣% → 得到折扣金额和实付价格。",
    kalkDesc2: "输入实付价格和折扣% → 求折扣前的原价。",
    kalkDesc3: "输入原价和实付价格 → 计算折扣百分比。",
    kalkDesc4: "输入两次连续折扣 → 看看真正的实际折扣。",
    contoRumus: "例如：",
  },
  "ru": {
    title: "СКИДКА",
    subtitle: "7 класс · Социальная арифметика · Математика",
    back: "← Назад к социальной арифметике",
    secIntroTitle: "Что такое скидка?",
    introBody: "Когда мы покупаем онлайн или в торговом центре, мы часто видим зачёркнутую цену, а под ней новую. Это скидка — снижение цены, которое даёт продавец, выраженное в процентах от первоначальной цены.",
    cardHargaAwal: "Первоначальная цена", cardHargaAwalDesc: "Цена до любого снижения (обычно зачёркнута)",
    cardBesarDiskon: "Сумма скидки", cardBesarDiskonDesc: "Сумма в долларах, вычитаемая из первоначальной цены",
    cardHargaBayar: "Цена к оплате", cardHargaBayarDesc: "Фактическая цена, которую платит покупатель",
    prinsipTitle: "🔑 Самый важный принцип:",
    prinsipBody: "Скидка всегда считается от ПЕРВОНАЧАЛЬНОЙ цены, а не от цены к оплате. Это основное правило, которое нельзя путать!",
    contohLabel: "Пример из жизни:",
    hematLabel: "Экономия",
    bayarHanya: "платите всего",
    diskonBadge: "СКИДКА",
    secRumusTitle: "Все формулы скидки",
    rumusIntro: "Нужно освоить 4 вида формул:",
    rumus: [
      { no: "1", warna: "green", judul: "Вычисление суммы скидки (в долларах)",
        rumus: String.raw`\text{Discount} = \frac{\%\text{Discount}}{100} \times \text{Original Price}`,
        contoh: "Скидка 25% на $400 = 0,25 × $400 = $100" },
      { no: "2", warna: "cyan", judul: "Вычисление цены к оплате",
        rumus: String.raw`\text{Price Paid} = \left(1 - \frac{\%\text{Discount}}{100}\right) \times \text{Original Price}`,
        contoh: "Скидка 25%: цена к оплате = (1 − 0,25) × $400 = 0,75 × $400 = $300" },
      { no: "3", warna: "purple", judul: "Нахождение первоначальной цены (когда известна цена к оплате)",
        rumus: String.raw`\text{Original Price} = \frac{\text{Price Paid}}{1 - \frac{\%\text{Discount}}{100}}`,
        contoh: "Цена к оплате $300 после скидки 25%: первоначальная = $300 ÷ 0,75 = $400" },
      { no: "4", warna: "orange", judul: "Нахождение процента скидки",
        rumus: String.raw`\%\text{Discount} = \frac{\text{Original} - \text{Price Paid}}{\text{Original}} \times 100\%`,
        contoh: "Первоначальная $400, оплачено $300: % скидки = (100 ÷ 400) × 100% = 25%" },
    ],
    tipsCepat: "Быстрый совет: если скидка",
    tipsCepatMid: "вы платите только",
    tipsCepatEnd: "от первоначальной цены. Скидка 30% → платите 70%. Скидка 15% → платите 85%. Просто умножайте напрямую!",
    secVisualTitle: "Визуализация: наглядно о скидках",
    visualDesc: "Представьте первоначальную цену как 100%. Красная часть вычитается (скидка), синяя — то, что вы платите.",
    visualBarLabel: "Скидка {p}% → платите {q}%",
    visualNote: "Обратите внимание: чем больше скидка (красное), тем меньше вы платите (синее). Сумма всегда равна 100% — скидка + оплата никогда не больше и не меньше первоначальной цены.",
    secKalkTitle: "Интерактивный калькулятор скидок",
    kalkIntro: "Попробуйте сами! Выберите тип расчёта, введите значения и сразу увидите результат.",
    secGandaTitle: "Двойная скидка",
    gandaBody: "Акция «Скидка 20% + 10%» — это НЕ то же самое, что скидка 30%!",
    gandaRumusTitle: "Формула двойной скидки (быстрый способ):",
    gandaD1: "первая скидка (%),",
    gandaD2: "вторая скидка (%)",
    gandaIlust: "ПОЛНАЯ ИЛЛЮСТРАЦИЯ: скидка 20% + 10% от",
    gandaHargaAwal: "Первоначальная цена",
    gandaSetelah1: "После скидки 20%: 80% ×",
    gandaSetelah2: "После скидки 10%: 90% ×",
    gandaSalahLabel: "Если сложить (НЕВЕРНО)",
    gandaBenarLabel: "Двойная скидка (ВЕРНО)",
    gandaSelisih: "Эффективная скидка = 28%, а не 30%! (Разница",
    secPersenDiskonTitle: "Нахождение % скидки по двум ценам",
    persenDiskonBody: "Иногда мы знаем первоначальную цену и цену продажи и нужно найти процент скидки. Это часто встречается в текстовых задачах.",
    persenDiskonRumusTitle: "Формула для нахождения процента скидки:",
    persenDiskonContohLabel: "ПРИМЕР ЗАДАЧИ:",
    persenDiskonContohSoal: "Обувь первоначальной ценой $750 продаётся за $525. Каков процент скидки?",
    persenDiskonResult: "Скидка составляет 30%.",
    secContohTitle: "Разобранные примеры",
    soalContoh: [
      { level: "ЛЕГКО", warna: "green", no: 1, judul: "Одинарная скидка – нахождение цены к оплате",
        soal: "Рубашка стоимостью $280 продаётся со скидкой 25%. Какую цену нужно заплатить?",
        langkah: [
          { label: "Дано", isi: "Первоначальная цена = $280, скидка = 25%" },
          { label: "Найдите", isi: "Цена к оплате = ?" },
          { label: "Решение", rumus: String.raw`\text{Price Paid} = (100\% - 25\%) \times 280 = 75\% \times 280 = \$210` },
        ],
        jawaban: "Цена к оплате = $210 (экономия $70)" },
      { level: "ЛЕГКО", warna: "green", no: 2, judul: "Одинарная скидка – нахождение % скидки",
        soal: "Первоначальная цена куртки $600, продаётся за $420. Каков процент скидки?",
        langkah: [
          { label: "Дано", isi: "Первоначальная = $600, цена к оплате = $420" },
          { label: "Найдите", isi: "% скидки = ?" },
          { label: "Решение", rumus: String.raw`\%\text{Discount} = \frac{600 - 420}{600} \times 100\% = 30\%` },
        ],
        jawaban: "Скидка составляет 30%" },
      { level: "СРЕДНЕ", warna: "yellow", no: 3, judul: "Нахождение первоначальной цены по цене к оплате",
        soal: "Сумка продаётся со скидкой 35%, и вы платите $312. Какова была первоначальная цена сумки?",
        langkah: [
          { label: "Дано", isi: "Цена к оплате = $312, скидка = 35%" },
          { label: "Найдите", isi: "Первоначальная цена = ?" },
          { label: "Решение", rumus: String.raw`\text{Original} = \frac{312}{0.65} = \$480` },
        ],
        jawaban: "Первоначальная цена сумки = $480" },
      { level: "СРЕДНЕ", warna: "yellow", no: 4, judul: "Двойная скидка",
        soal: "Магазин предлагает «Скидка 15% + 10%» на обувь с первоначальной ценой $500. Какова цена к оплате? Какова эффективная скидка?",
        langkah: [
          { label: "Дано", isi: "Первоначальная = $500, d₁ = 15%, d₂ = 10%" },
          { label: "Найдите", isi: "Цена к оплате и эффективный % скидки" },
          { label: "Шаг 1 – после скидки 15%", rumus: String.raw`85\% \times 500 = \$425` },
          { label: "Шаг 2 – после скидки 10%", rumus: String.raw`90\% \times 425 = \$382.50` },
          { label: "Эффективная скидка", rumus: String.raw`\%\text{eff} = \frac{500 - 382.50}{500} \times 100\% = 23.5\%` },
        ],
        jawaban: "Цена к оплате = $382,50 | Эффективная скидка = 23,5% (не 25%!)" },
      { level: "СЛОЖНО", warna: "red", no: 5, judul: "Двойная скидка + прибыль/убыток",
        soal: "Торговец покупает куртку за $400. Он ставит ценник $650, затем предлагает скидку 20% + 10%. Получил ли торговец прибыль или убыток? Какой?",
        langkah: [
          { label: "Дано", isi: "Себестоимость = $400, цена по ценнику = $650, двойная скидка 20% + 10%" },
          { label: "Шаг 1 – после скидки 20%", rumus: String.raw`80\% \times 650 = \$520` },
          { label: "Шаг 2 – после скидки 10%", rumus: String.raw`90\% \times 520 = \$468` },
          { label: "Шаг 3 – прибыль/убыток", rumus: String.raw`\text{Profit} = 468 - 400 = \$68` },
        ],
        jawaban: "Торговец всё равно получил ПРИБЫЛЬ $68, несмотря на двойную скидку." },
    ],
    pembahasan: "РЕШЕНИЕ:",
    secKesalahanTitle: "Частые ошибки",
    kesalahan: [
      { salah: "Считать скидку 20% + 10% как скидку 30%", benar: "Двойные скидки НЕ складываются. Считайте по шагам: вторая скидка применяется к цене после первой скидки. Эффективная скидка = 28%, а не 30%." },
      { salah: "Считать скидку от цены к оплате, а не от первоначальной цены", benar: "Скидка всегда считается от ПЕРВОНАЧАЛЬНОЙ цены (до скидки). Цена к оплате — лишь конечный результат." },
      { salah: "Забывать переводить % в десятичную дробь (например, писать 25 вместо 0,25)", benar: "Всегда делите на 100: 25% = 25 ÷ 100 = 0,25. Умножайте первоначальную цену на 0,25, а не на 25." },
      { salah: "Находить первоначальную цену, прибавляя скидку обратно к цене к оплате", benar: "Чтобы найти первоначальную цену: первоначальная = цена к оплате ÷ (1 − %скидки). Не складывайте и не вычитайте напрямую." },
    ],
    secKuisTitle: "Проверьте себя — мини-тест (5 вопросов)",
    kuisIntro: "Ответьте на эти 5 вопросов, чтобы проверить понимание. Ответы и пояснения появляются сразу после выбора!",
    soalLabel: "Вопрос",
    quizBenar: "✓ Верно!",
    quizSalah: "✗ Не совсем.",
    sebelumnya: "← Назад",
    lanjut: "Далее →",
    lihatHasil: "Смотреть результат",
    hasilKuis: "Результаты теста",
    benar: "Верно",
    cobaLagi: "Попробовать снова",
    quizPesan: ["Отлично! Вы очень хорошо понимаете скидки.", "Хорошо! Повторите то, где ошиблись.", "Продолжайте! Перечитайте материал и попробуйте снова."],
    quiz: [
      { soal: "Пара обуви стоимостью $450 продаётся со скидкой 20%. Какую цену нужно заплатить?", pilihan: ["$90","$360","$380","$400"], benar: 1, penjelasan: "Цена к оплате = (100% − 20%) × $450 = 80% × $450 = $360" },
      { soal: "Сумка продана за $312 после скидки 35%. Какова была первоначальная цена?", pilihan: ["$420","$460","$480","$500"], benar: 2, penjelasan: "Первоначальная = $312 ÷ (100% − 35%) = $312 ÷ 0,65 = $480" },
      { soal: "Акция «Скидка 20% + 10%» с цены $200. Какова цена к оплате?", pilihan: ["$140","$144","$160","$180"], benar: 1, penjelasan: "Скидка 20%: $200 × 80% = $160. Скидка 10%: $160 × 90% = $144." },
      { soal: "Куртка с первоначальной ценой $600 продаётся за $420. Каков процент скидки?", pilihan: ["25%","28%","30%","35%"], benar: 2, penjelasan: "Разница = $600 − $420 = $180. % скидки = $180 ÷ $600 × 100% = 30%" },
      { soal: "Брюки стоят $225 после скидки 25%. Какова была первоначальная цена?", pilihan: ["$280","$300","$320","$350"], benar: 1, penjelasan: "Первоначальная = $225 ÷ (100% − 25%) = $225 ÷ 0,75 = $300" },
    ],
    secRangkumanTitle: "Итоги: скидка",
    rangkuman: [
      "Скидка = снижение цены, выраженное в процентах, всегда считается от ПЕРВОНАЧАЛЬНОЙ цены.",
      "Сумма скидки ($) = (%скидки ÷ 100) × первоначальная цена.",
      "Цена к оплате = (100% − %скидки) × первоначальная цена. Быстрый способ: умножить на оставшийся процент.",
      "Первоначальная цена = цена к оплате ÷ (1 − %скидки). Используйте, когда известна цена к оплате.",
      "%скидки = (разница ÷ первоначальная цена) × 100%. Используйте, когда известны обе цены.",
      "Двойная скидка (например, 20%+10%) — НЕ то же самое, что 30%. Считайте по шагам; эффективная скидка = 28%.",
      "Скидки часто сочетаются с налогом (VAT) и прибылью/убытком в текстовых задачах.",
    ],
    rangkumanKoneksiTitle: "Связь с другими темами:",
    rangkumanKoneksiBody: "VAT: сначала считается скидка, VAT считается от цены ПОСЛЕ скидки.\nПрибыль/убыток: торговец даёт скидку, но итоговая цена всё равно должна превышать себестоимость.\nПроценты: скидки — реальное применение процентов и пропорций.",
    kalkModeHarga: "Рассчитать цену к оплате",
    kalkModeCari: "Найти первоначальную цену",
    kalkModePersen: "Найти % скидки",
    kalkModeGanda: "Двойная скидка",
    kalkHargaAwalLabel: "Первоначальная цена",
    kalkHargaBayarLabel: "Цена к оплате",
    kalkDiskonLabel: "Скидка (%)",
    kalkD1Label: "Скидка 1 (%)",
    kalkD2Label: "Скидка 2 (%)",
    kalkHasilDiskon: "Скидка",
    kalkHasilBayar: "Цена к оплате",
    kalkHasilAsli: "Первоначальная цена",
    kalkHasilPersen: "% скидки",
    kalkEfektif: "Эффективная скидка",
    kalkPH: "e.g. 300",
    kalkPHBayar: "e.g. 240",
    kalkPHPersen: "e.g. 25",
    kalkDesc1: "Введите первоначальную цену и % скидки → получите сумму скидки и цену к оплате.",
    kalkDesc2: "Введите цену к оплате и % скидки → найдите первоначальную цену до скидки.",
    kalkDesc3: "Введите первоначальную цену и цену к оплате → вычислите процент скидки.",
    kalkDesc4: "Введите две последовательные скидки → увидите реальную эффективную скидку.",
    contoRumus: "Например:",
  },
};

const DiskonBar = ({ persen }: { persen: number }) => (
  <div className="flex h-6 rounded-lg overflow-hidden w-full">
    <div className="bg-red-500/70 flex items-center justify-center transition-all duration-500" style={{ width: `${persen}%` }}>
      {persen >= 15 && <span className="text-[10px] text-white font-bold">{persen}%</span>}
    </div>
    <div className="bg-blue-500/70 flex items-center justify-center transition-all duration-500" style={{ width: `${100 - persen}%` }}>
      {(100 - persen) >= 15 && <span className="text-[10px] text-white font-bold">{100 - persen}%</span>}
    </div>
  </div>
);

const KalkulatorDiskon = ({ lang, t }: { lang: Lang; t: typeof translations.id }) => {
  const fmt = makeFmt(lang);
  const [mode, setMode] = useState<"harga" | "cari" | "persen" | "ganda">("harga");
  const [hargaAwal, setHargaAwal] = useState("");
  const [diskon, setDiskon] = useState("");
  const [hargaBayar, setHargaBayar] = useState("");
  const [d1, setD1] = useState(""); const [d2, setD2] = useState("");

  const HA = parse(hargaAwal), D = parse(diskon), HB = parse(hargaBayar);
  const D1 = parse(d1), D2 = parse(d2);
  const bigDiskon = HA * D / 100;
  const bayar = HA * (1 - D / 100);
  const asliDari = D < 100 ? HB / (1 - D / 100) : 0;
  const pctDiskon = HA > 0 ? (HA - HB) / HA * 100 : 0;
  const afterD1 = HA * (1 - D1 / 100);
  const afterD2 = afterD1 * (1 - D2 / 100);
  const efektif = HA > 0 ? (HA - afterD2) / HA * 100 : 0;

  const modes = [
    { id: "harga" as const, label: t.kalkModeHarga },
    { id: "cari" as const, label: t.kalkModeCari },
    { id: "persen" as const, label: t.kalkModePersen },
    { id: "ganda" as const, label: t.kalkModeGanda },
  ];
  const inputCls = "w-full bg-slate-900/70 border border-border rounded-lg px-3 py-2 text-sm text-white font-body focus:outline-none focus:border-primary";
  const labelCls = "font-body text-xs text-white/60 mb-1 block";

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {modes.map(m => (
          <button key={m.id} onClick={() => { playPopSound(); setMode(m.id); }}
            className={`px-2 py-2 rounded-lg text-xs font-semibold font-body transition-all border ${mode === m.id ? "bg-primary/20 border-primary text-primary" : "bg-slate-800/60 border-border text-white/60 hover:border-primary/50"}`}>
            {m.label}
          </button>
        ))}
      </div>

      {mode === "harga" && (
        <div className="bg-slate-800/60 rounded-xl p-4 space-y-3">
          <p className="font-body text-xs text-white/50">{t.kalkDesc1}</p>
          <div className="grid grid-cols-2 gap-3">
            <div><label className={labelCls}>{t.kalkHargaAwalLabel}</label><input type="number" value={hargaAwal} onChange={e => setHargaAwal(e.target.value)} placeholder={t.kalkPH} className={inputCls} /></div>
            <div><label className={labelCls}>{t.kalkDiskonLabel}</label><input type="number" value={diskon} onChange={e => setDiskon(e.target.value)} placeholder={t.kalkPHPersen} min={0} max={100} className={inputCls} /></div>
          </div>
          {HA > 0 && D > 0 && (
            <div className="space-y-2 pt-1">
              <DiskonBar persen={D} />
              <div className="grid grid-cols-3 gap-2 text-center text-xs font-body">
                <div className="bg-slate-900/60 rounded-lg p-2">
                  <p className="text-white/50 mb-1">{t.kalkHargaAwalLabel}</p>
                  <p className="font-bold text-white">{fmt(HA)}</p>
                </div>
                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-2">
                  <p className="text-red-400 mb-1">{t.kalkHasilDiskon}</p>
                  <p className="font-bold text-red-300">{fmt(bigDiskon)}</p>
                </div>
                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-2">
                  <p className="text-green-400 mb-1">{t.kalkHasilBayar}</p>
                  <p className="font-bold text-green-300">{fmt(bayar)}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {mode === "cari" && (
        <div className="bg-slate-800/60 rounded-xl p-4 space-y-3">
          <p className="font-body text-xs text-white/50">{t.kalkDesc2}</p>
          <div className="grid grid-cols-2 gap-3">
            <div><label className={labelCls}>{t.kalkHargaBayarLabel}</label><input type="number" value={hargaBayar} onChange={e => setHargaBayar(e.target.value)} placeholder={t.kalkPHBayar} className={inputCls} /></div>
            <div><label className={labelCls}>{t.kalkDiskonLabel}</label><input type="number" value={diskon} onChange={e => setDiskon(e.target.value)} placeholder={t.kalkPHPersen} min={0} max={99} className={inputCls} /></div>
          </div>
          {HB > 0 && D > 0 && D < 100 && (
            <div className="bg-primary/10 border border-primary/30 rounded-lg p-3 text-center">
              <p className="font-body text-xs text-white/50 mb-1">{t.kalkHasilAsli}:</p>
              <p className="font-body text-lg font-bold text-primary">{fmt(asliDari)}</p>
              <p className="font-body text-xs text-white/40 mt-1">{fmt(HB)} ÷ {(1 - D / 100).toFixed(2)} = {fmt(asliDari)}</p>
            </div>
          )}
        </div>
      )}

      {mode === "persen" && (
        <div className="bg-slate-800/60 rounded-xl p-4 space-y-3">
          <p className="font-body text-xs text-white/50">{t.kalkDesc3}</p>
          <div className="grid grid-cols-2 gap-3">
            <div><label className={labelCls}>{t.kalkHargaAwalLabel}</label><input type="number" value={hargaAwal} onChange={e => setHargaAwal(e.target.value)} placeholder={t.kalkPH} className={inputCls} /></div>
            <div><label className={labelCls}>{t.kalkHargaBayarLabel}</label><input type="number" value={hargaBayar} onChange={e => setHargaBayar(e.target.value)} placeholder={t.kalkPHBayar} className={inputCls} /></div>
          </div>
          {HA > 0 && HB > 0 && HB < HA && (
            <div className="space-y-2 pt-1">
              <DiskonBar persen={Math.round(pctDiskon)} />
              <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-3 text-center">
                <p className="font-body text-xs text-white/50 mb-1">{t.kalkHasilPersen}:</p>
                <p className="font-body text-xl font-bold text-purple-300">{pctDiskon.toFixed(2)}%</p>
                <p className="font-body text-xs text-white/40 mt-1">({fmt(HA)} − {fmt(HB)}) ÷ {fmt(HA)} × 100%</p>
              </div>
            </div>
          )}
        </div>
      )}

      {mode === "ganda" && (
        <div className="bg-slate-800/60 rounded-xl p-4 space-y-3">
          <p className="font-body text-xs text-white/50">{t.kalkDesc4}</p>
          <div className="grid grid-cols-3 gap-3">
            <div><label className={labelCls}>{t.kalkHargaAwalLabel}</label><input type="number" value={hargaAwal} onChange={e => setHargaAwal(e.target.value)} placeholder={t.kalkPH} className={inputCls} /></div>
            <div><label className={labelCls}>{t.kalkD1Label}</label><input type="number" value={d1} onChange={e => setD1(e.target.value)} placeholder={t.kalkPHPersen} min={0} max={100} className={inputCls} /></div>
            <div><label className={labelCls}>{t.kalkD2Label}</label><input type="number" value={d2} onChange={e => setD2(e.target.value)} placeholder={t.kalkPHPersen} min={0} max={100} className={inputCls} /></div>
          </div>
          {HA > 0 && D1 > 0 && D2 > 0 && (
            <div className="space-y-2 pt-1">
              <div className="grid grid-cols-3 gap-2 text-center text-xs font-body">
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-2">
                  <p className="text-blue-400 mb-1">{t.kalkHargaAwalLabel}</p>
                  <p className="font-bold text-blue-300">{fmt(HA)}</p>
                </div>
                <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-2">
                  <p className="text-orange-400 mb-1">{pickLang({ id: "Setelah D1", en: "After D1", ja: "D1後", "ms-MY": "Selepas D1", "zh-CN": "D1 之后", ru: "После D1" }, lang)}</p>
                  <p className="font-bold text-orange-300">{fmt(afterD1)}</p>
                </div>
                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-2">
                  <p className="text-green-400 mb-1">{pickLang({ id: "Setelah D2", en: "After D2", ja: "D2後", "ms-MY": "Selepas D2", "zh-CN": "D2 之后", ru: "После D2" }, lang)}</p>
                  <p className="font-bold text-green-300">{fmt(afterD2)}</p>
                </div>
              </div>
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-center">
                <p className="font-body text-xs text-white/60 mb-1">{pickLang({ id: `Diskon ${D1}% + ${D2}% ≠ diskon ${D1 + D2}%`, en: `${D1}% + ${D2}% off ≠ ${D1+D2}% off`, ja: `${D1}%割引 + ${D2}%割引 ≠ ${D1+D2}%割引`, "ms-MY": `Diskaun ${D1}% + ${D2}% ≠ diskaun ${D1 + D2}%`, "zh-CN": `折扣 ${D1}% + ${D2}% ≠ 折扣 ${D1 + D2}%`, ru: `Скидка ${D1}% + ${D2}% ≠ скидка ${D1 + D2}%` }, lang)}</p>
                <p className="font-body text-sm text-red-300 font-semibold">{t.kalkEfektif}: <strong>{efektif.toFixed(2)}%</strong></p>
                <p className="font-body text-xs text-white/40 mt-1">({pickLang({ id: `Bukan ${D1+D2}%`, en: `Not ${D1+D2}%`, ja: `${D1+D2}%ではない`, "ms-MY": `Bukan ${D1+D2}%`, "zh-CN": `不是 ${D1+D2}%`, ru: `Не ${D1+D2}%` }, lang)})</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const MiniKuis = ({ t }: { t: typeof translations.id }) => {
  const quizData = t.quiz;
  const [idx, setIdx] = useState(0);
  const [dipilih, setDipilih] = useState<number | null>(null);
  const [selesai, setSelesai] = useState(false);
  const [skor, setSkor] = useState(0);
  const [jawaban, setJawaban] = useState<(number | null)[]>(Array(quizData.length).fill(null));
  const q = quizData[idx];

  const pilih = (i: number) => {
    if (dipilih !== null) return;
    playPopSound();
    setDipilih(i);
    const baru = [...jawaban]; baru[idx] = i; setJawaban(baru);
    if (i === q.benar) setSkor(s => s + 1);
  };
  const lanjut = () => { playPopSound(); if (idx < quizData.length - 1) { setIdx(idx + 1); setDipilih(jawaban[idx + 1]); } else setSelesai(true); };
  const kembali = () => { playPopSound(); if (idx > 0) { setIdx(idx - 1); setDipilih(jawaban[idx - 1]); } };
  const ulang = () => { playPopSound(); setIdx(0); setDipilih(null); setSelesai(false); setSkor(0); setJawaban(Array(quizData.length).fill(null)); };

  if (selesai) {
    const pct = Math.round((skor / quizData.length) * 100);
    const warna = pct >= 80 ? "text-green-400" : pct >= 60 ? "text-yellow-400" : "text-red-400";
    return (
      <div className="text-center space-y-4 py-4">
        <Star className="w-12 h-12 text-yellow-400 mx-auto" />
        <p className="font-body text-lg font-bold text-white">{t.hasilKuis}</p>
        <p className={`font-display text-4xl font-bold ${warna}`}>{skor}/{quizData.length}</p>
        <p className={`font-body text-sm ${warna}`}>{pct}% {t.benar}</p>
        <p className="font-body text-sm text-white/60">{pct >= 80 ? t.quizPesan[0] : pct >= 60 ? t.quizPesan[1] : t.quizPesan[2]}</p>
        <div className="grid grid-cols-5 gap-2 max-w-xs mx-auto">
          {quizData.map((q, i) => (
            <div key={i} className={`h-8 rounded-lg flex items-center justify-center ${jawaban[i] === q.benar ? "bg-green-500/30 border border-green-500" : "bg-red-500/30 border border-red-500"}`}>
              {jawaban[i] === q.benar ? <CheckCircle className="w-4 h-4 text-green-400" /> : <XCircle className="w-4 h-4 text-red-400" />}
            </div>
          ))}
        </div>
        <button onClick={ulang} className="inline-flex items-center gap-2 bg-primary/20 border border-primary text-primary px-4 py-2 rounded-lg text-sm font-body font-semibold hover:bg-primary/30 transition-colors">
          <RefreshCw className="w-4 h-4" /> {t.cobaLagi}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex gap-1">{quizData.map((_, i) => (<div key={i} className={`h-1.5 rounded-full transition-all ${i === idx ? "w-6 bg-primary" : jawaban[i] !== null ? (jawaban[i] === quizData[i].benar ? "w-3 bg-green-500" : "w-3 bg-red-500") : "w-3 bg-white/20"}`} />))}</div>
        <span className="font-body text-xs text-white/40">{t.soalLabel} {idx + 1}/{quizData.length}</span>
      </div>
      <div className="bg-slate-900/60 rounded-xl p-4"><p className="font-body text-sm text-white leading-relaxed">{q.soal}</p></div>
      <div className="space-y-2">
        {q.pilihan.map((p, i) => {
          let cls = "bg-slate-800/60 border-border text-white/80 hover:border-primary/50";
          if (dipilih !== null) {
            if (i === q.benar) cls = "bg-green-500/20 border-green-500 text-green-300";
            else if (i === dipilih && i !== q.benar) cls = "bg-red-500/20 border-red-500 text-red-300";
            else cls = "bg-slate-800/30 border-border text-white/30";
          }
          return (
            <button key={i} onClick={() => pilih(i)} className={`w-full text-left px-4 py-3 rounded-lg border font-body text-sm transition-all flex items-center gap-3 ${cls}`}>
              <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center text-xs font-bold shrink-0">{String.fromCharCode(65 + i)}</span>
              {p}
              {dipilih !== null && i === q.benar && <CheckCircle className="w-4 h-4 text-green-400 ml-auto shrink-0" />}
              {dipilih !== null && i === dipilih && i !== q.benar && <XCircle className="w-4 h-4 text-red-400 ml-auto shrink-0" />}
            </button>
          );
        })}
      </div>
      {dipilih !== null && (
        <div className={`rounded-lg p-4 border ${dipilih === q.benar ? "bg-green-500/10 border-green-500/30" : "bg-red-500/10 border-red-500/30"}`}>
          <p className={`font-body text-xs font-semibold mb-1 ${dipilih === q.benar ? "text-green-400" : "text-red-400"}`}>{dipilih === q.benar ? t.quizBenar : t.quizSalah}</p>
          <p className="font-body text-xs text-white/70">{q.penjelasan}</p>
        </div>
      )}
      <div className="flex justify-between gap-3">
        <button onClick={kembali} disabled={idx === 0} className="px-4 py-2 rounded-lg text-sm font-body font-semibold border border-border text-white/60 hover:border-primary/50 disabled:opacity-30 transition-all">{t.sebelumnya}</button>
        <button onClick={lanjut} disabled={dipilih === null} className="flex-1 px-4 py-2 rounded-lg text-sm font-body font-semibold bg-primary/20 border border-primary text-primary hover:bg-primary/30 disabled:opacity-30 transition-all">{idx < quizData.length - 1 ? t.lanjut : t.lihatHasil}</button>
      </div>
    </div>
  );
};

const Section = ({ id, expanded, onToggle, icon, title, children }: {
  id: string; expanded: boolean; onToggle: (id: string) => void;
  icon: React.ReactNode; title: string; children: React.ReactNode;
}) => (
  <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
    <button onClick={() => onToggle(id)} className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer">
      <div className="flex items-center gap-3">{icon}<span className="font-body font-semibold text-white">{title}</span></div>
      {expanded ? <ChevronUp className="w-5 h-5 text-primary" /> : <ChevronDown className="w-5 h-5 text-primary" />}
    </button>
    {expanded && <div className="px-5 pb-5">{children}</div>}
  </div>
);

const DiskonPage = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const lang = (language as Lang) ?? "id";
  const t = translations[lang] ?? translations.id;
  const imageText = pickLang(discountImageText, language);
  const fmt = makeFmt(lang);
  const [expandedSections, setExpandedSections] = useState<string[]>(["intro","rumus","visual","kalkulator","ganda","persenDiskon","contoh","kesalahan","kuis","rangkuman"]);
  const toggleSection = (s: string) => { playPopSound(); setExpandedSections(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]); };

  const sampleOrig = lang === "id" ? 200000 : 200;
  const samplePaid = lang === "id" ? 150000 : 150;
  const sampleSave = lang === "id" ? 50000 : 50;
  const exOrig = lang === "id" ? 500000 : 500;
  const exStep1 = lang === "id" ? 400000 : 400;
  const exStep2 = lang === "id" ? 360000 : 360;
  const exShoeEx = lang === "id" ? 750000 : 750;
  const exShoePaid = lang === "id" ? 525000 : 525;
  const exShoeDisc = lang === "id" ? 225000 : 225;

  return (
    <div className="relative min-h-screen flex flex-col items-center gradient-space overflow-hidden">
      <Starfield />
      <PageNavigation />
      <div className="relative z-10 max-w-3xl w-full px-4 py-10">
        <BookOpen className="w-10 h-10 text-primary mx-auto mb-3" />
        <h1 className="font-display text-xl md:text-2xl font-bold text-primary text-glow-cyan mb-2 text-center">{t.title}</h1>
        <p className="text-white/50 text-xs text-center mb-6 font-body">{t.subtitle}</p>

        <div className="flex flex-col gap-4 animate-slide-up">

          <Section id="intro" expanded={expandedSections.includes("intro")} onToggle={toggleSection}
            icon={<Lightbulb className="w-5 h-5 text-yellow-400" />} title={t.secIntroTitle}>
            <div className="space-y-4">
              <p className="font-body text-sm text-white/80 leading-relaxed">{t.introBody}</p>
              <figure className="rounded-xl overflow-hidden border border-border">
                <img
                  src="https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,fl_progressive/v1795831645/diskon-akhir-tahun-pusat-belanja--antarafoto_ratio-16x9_fp2hkv.webp"
                  alt={imageText.alt}
                  className="w-full object-cover max-h-64"
                />
                <figcaption className="bg-slate-900/70 px-4 py-2 text-center">
                  <a
                    href="https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,fl_progressive/v1795831645/diskon-akhir-tahun-pusat-belanja--antarafoto_ratio-16x9_fp2hkv.webp"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-xs text-white/40 hover:text-primary transition-colors"
                  >
                    {imageText.source}
                  </a>
                </figcaption>
              </figure>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { icon: <ShoppingBag className="w-5 h-5 text-cyan-400" />, judul: t.cardHargaAwal, desc: t.cardHargaAwalDesc, warna: "cyan" },
                  { icon: <TrendingDown className="w-5 h-5 text-red-400" />, judul: t.cardBesarDiskon, desc: t.cardBesarDiskonDesc, warna: "red" },
                  { icon: <Tag className="w-5 h-5 text-green-400" />, judul: t.cardHargaBayar, desc: t.cardHargaBayarDesc, warna: "green" },
                ].map((c, i) => (
                  <div key={i} className={`bg-${c.warna}-500/10 border border-${c.warna}-500/30 rounded-lg p-3`}>
                    <div className="flex items-center gap-2 mb-2">{c.icon}<p className={`font-body text-sm font-semibold text-${c.warna}-300`}>{c.judul}</p></div>
                    <p className="font-body text-xs text-white/60">{c.desc}</p>
                  </div>
                ))}
              </div>
              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                <p className="font-body text-xs font-semibold text-yellow-300 mb-1">{t.prinsipTitle}</p>
                <p className="font-body text-sm text-white/80">{t.prinsipBody}</p>
              </div>
              <div className="bg-slate-800/60 rounded-lg p-4">
                <p className="font-body text-xs font-semibold text-white/60 mb-2">{t.contohLabel}</p>
                <div className="space-y-2 font-body text-sm text-white/80">
                  <div className="flex items-center gap-2">
                    <span className="text-red-400 line-through text-xs">{fmt(sampleOrig)}</span>
                    <ArrowRight className="w-3 h-3 text-white/40" />
                    <span className="text-green-400 font-bold">{fmt(samplePaid)}</span>
                    <span className="bg-red-500/20 text-red-300 text-xs px-2 py-0.5 rounded">{t.diskonBadge} 25%</span>
                  </div>
                  <p className="text-xs text-white/50">{t.hematLabel} {fmt(sampleSave)} → {t.bayarHanya} {fmt(samplePaid)}</p>
                </div>
              </div>
            </div>
          </Section>

          <Section id="rumus" expanded={expandedSections.includes("rumus")} onToggle={toggleSection}
            icon={<Target className="w-5 h-5 text-green-400" />} title={t.secRumusTitle}>
            <div className="space-y-4">
              <p className="font-body text-xs text-white/50 mb-3">{t.rumusIntro}</p>
              {t.rumus.map(r => (
                <div key={r.no} className={`bg-${r.warna}-500/10 border border-${r.warna}-500/30 rounded-xl p-4 space-y-2`}>
                  <div className="flex items-center gap-2">
                    <span className={`bg-${r.warna}-500/20 text-${r.warna}-300 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shrink-0`}>{r.no}</span>
                    <p className={`font-body text-sm font-semibold text-${r.warna}-300`}>{r.judul}</p>
                  </div>
                  <div className="bg-slate-900/50 rounded-lg p-3"><BlockMath math={r.rumus} /></div>
                  <p className="font-body text-xs text-white/50 italic">{t.contoRumus} {r.contoh}</p>
                </div>
              ))}
              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                <p className="font-body text-sm text-yellow-200">
                  <strong>{t.tipsCepat}</strong> <InlineMath math="d\%" />{pickLang({ id: ",", en: ",", ja: ",", "ms-MY": ",", "zh-CN": "，", ru: "," }, lang)} {t.tipsCepatMid} <InlineMath math="(100 - d)\%" /> {t.tipsCepatEnd}
                </p>
              </div>
            </div>
          </Section>

          <Section id="visual" expanded={expandedSections.includes("visual")} onToggle={toggleSection}
            icon={<Percent className="w-5 h-5 text-blue-400" />} title={t.secVisualTitle}>
            <div className="space-y-4">
              <p className="font-body text-sm text-white/70">{t.visualDesc}</p>
              <div className="space-y-5">
                {[10,25,40,60,75].map(p => (
                  <div key={p} className="space-y-1">
                    <p className="font-body text-xs text-white/50">{pickLang({ id: `Diskon ${p}% → Bayar ${100-p}%`, en: `${p}% Off → Pay ${100-p}%`, ja: `${p}%割引 → ${100-p}%支払い`, "ms-MY": `Diskaun ${p}% → Bayar ${100-p}%`, "zh-CN": `折扣 ${p}% → 支付 ${100-p}%`, ru: `Скидка ${p}% → Оплата ${100-p}%` }, lang)}</p>
                    <DiskonBar persen={p} />
                  </div>
                ))}
              </div>
              <div className="bg-slate-800/60 rounded-lg p-4">
                <p className="font-body text-xs text-white/60 leading-relaxed">{t.visualNote}</p>
              </div>
            </div>
          </Section>

          <WarungDiskon />

          <Section id="kalkulator" expanded={expandedSections.includes("kalkulator")} onToggle={toggleSection}
            icon={<Calculator className="w-5 h-5 text-primary" />} title={t.secKalkTitle}>
            <div className="space-y-2">
              <p className="font-body text-xs text-white/50 mb-3">{t.kalkIntro}</p>
              <KalkulatorDiskon lang={lang} t={t} />
            </div>
          </Section>

          <Section id="ganda" expanded={expandedSections.includes("ganda")} onToggle={toggleSection}
            icon={<Tag className="w-5 h-5 text-orange-400" />} title={t.secGandaTitle}>
            <div className="space-y-4">
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                <p className="font-body text-sm text-white/80 leading-relaxed">
                  {lang === "ms-MY" ? (
                    <>Promosi <strong className="text-orange-300">"Diskaun 20% + 10%"</strong> <strong className="text-red-400">TIDAK SAMA</strong> dengan diskaun 30%!</>
                  ) : lang === "zh-CN" ? (
                    <><strong className="text-orange-300">"折扣 20% + 10%"</strong> 的促销<strong className="text-red-400">不等于</strong>折扣 30%！</>
                  ) : lang === "ru" ? (
                    <>Акция <strong className="text-orange-300">"Скидка 20% + 10%"</strong> <strong className="text-red-400">НЕ РАВНА</strong> скидке 30%!</>
                  ) : lang === "id" ? (
                    <>Promo <strong className="text-orange-300">"Diskon 20% + 10%"</strong> <strong className="text-red-400">TIDAK SAMA</strong> dengan diskon 30%!</>
                  ) : lang === "ja" ? (
                    <><strong className="text-orange-300">"20%割引+10%割引"</strong>のプロモは<strong className="text-red-400">30%割引とは異なります！</strong></>
                  ) : (
                    <><strong className="text-orange-300">"20% + 10% Off"</strong> promo is <strong className="text-red-400">NOT</strong> the same as 30% off!</>
                  )}
                  <br />{pickLang({ id: "Diskon kedua dihitung dari harga setelah diskon pertama, bukan dari harga aslinya.", en: "The second discount is applied to the price after the first discount, not the original price.", ja: "2つ目の割引は1つ目の割引後の価格から計算します。", "ms-MY": "Diskaun kedua dikira daripada harga selepas diskaun pertama, bukan harga asal.", "zh-CN": "第二次折扣是按第一次折扣后的价格计算的，而不是原价。", ru: "Вторая скидка считается от цены после первой скидки, а не от исходной цены." }, lang)}
                </p>
              </div>
              <div className="bg-orange-500/10 border border-orange-500/30 rounded-xl p-4 space-y-3">
                <p className="font-body text-sm font-semibold text-orange-300">{t.gandaRumusTitle}</p>
                <div className="bg-slate-900/50 rounded-lg p-3">
                  <BlockMath math={lang === "ms-MY" ? String.raw`\text{Harga Bayar} = \frac{100 - d_1}{100} \times \frac{100 - d_2}{100} \times \text{Harga Asal}` : lang === "zh-CN" ? String.raw`\text{实付价} = \frac{100 - d_1}{100} \times \frac{100 - d_2}{100} \times \text{原价}` : lang === "ru" ? String.raw`\text{К оплате} = \frac{100 - d_1}{100} \times \frac{100 - d_2}{100} \times \text{Исходная цена}` : lang === "id"
                    ? String.raw`\text{Harga Bayar} = \frac{100 - d_1}{100} \times \frac{100 - d_2}{100} \times \text{Harga Awal}`
                    : lang === "ja"
                    ? String.raw`\text{支払額} = \frac{100 - d_1}{100} \times \frac{100 - d_2}{100} \times \text{元の価格}`
                    : String.raw`\text{Price Paid} = \frac{100 - d_1}{100} \times \frac{100 - d_2}{100} \times \text{Original Price}`} />
                </div>
                <p className="font-body text-xs text-white/50">
                  <InlineMath math="d_1" /> = {t.gandaD1} <InlineMath math="d_2" /> = {t.gandaD2}
                </p>
              </div>
              <div className="bg-slate-800/60 rounded-xl p-4 space-y-3">
                <p className="font-body text-xs font-semibold text-white/60">{t.gandaIlust} {fmt(exOrig)}</p>
                <div className="space-y-3">
                  {[
                    { step: "1", label: t.gandaHargaAwal, val: fmt(exOrig), color: "blue" },
                    { step: "2", label: `${t.gandaSetelah1} ${fmt(exOrig)}`, val: fmt(exStep1), color: "orange" },
                    { step: "3", label: `${t.gandaSetelah2} ${fmt(exStep1)}`, val: fmt(exStep2), color: "yellow" },
                  ].map(s => (
                    <div key={s.step} className="flex items-center gap-3 bg-slate-900/40 rounded-lg p-3">
                      <div className={`w-8 h-8 bg-${s.color}-500/20 rounded-full flex items-center justify-center shrink-0`}>
                        <span className={`text-${s.color}-400 text-xs font-bold`}>{s.step}</span>
                      </div>
                      <div>
                        <p className="font-body text-xs text-white/60">{s.label}</p>
                        <p className={`font-body text-sm font-bold text-${s.color}-300`}>= {s.val}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-center">
                    <p className="font-body text-xs text-red-400 mb-1">{t.gandaSalahLabel}</p>
                    <p className="font-body text-sm font-bold text-red-300">{pickLang({ id: `Diskon 30% → ${fmt(350000)}`, en: `30% off → ${fmt(350)}`, ja: `30% off → ${fmt(350)}`, "ms-MY": `Diskaun 30% → ${fmt(350)}`, "zh-CN": `折扣 30% → ${fmt(350)}`, ru: `Скидка 30% → ${fmt(350)}` }, lang)}</p>
                  </div>
                  <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3 text-center">
                    <p className="font-body text-xs text-green-400 mb-1">{t.gandaBenarLabel}</p>
                    <p className="font-body text-sm font-bold text-green-300">{pickLang({ id: `Diskon 28% → ${fmt(360000)}`, en: `28% eff. → ${fmt(360)}`, ja: `28% eff. → ${fmt(360)}`, "ms-MY": `Berkesan 28% → ${fmt(360)}`, "zh-CN": `实际 28% → ${fmt(360)}`, ru: `Эфф. 28% → ${fmt(360)}` }, lang)}</p>
                  </div>
                </div>
                <p className="font-body text-xs text-white/50 text-center">{t.gandaSelisih} {lang === "id" ? `Rp${(10000).toLocaleString("id-ID")}` : `$10`})</p>
              </div>
            </div>
          </Section>

          <Section id="persenDiskon" expanded={expandedSections.includes("persenDiskon")} onToggle={toggleSection}
            icon={<Percent className="w-5 h-5 text-purple-400" />} title={t.secPersenDiskonTitle}>
            <div className="space-y-4">
              <p className="font-body text-sm text-white/80 leading-relaxed">{t.persenDiskonBody}</p>
              <div className="bg-purple-500/10 border border-purple-500/30 rounded-xl p-4 space-y-3">
                <p className="font-body text-sm font-semibold text-purple-300">{t.persenDiskonRumusTitle}</p>
                <div className="bg-slate-900/50 rounded-lg p-3">
                  <BlockMath math={lang === "ms-MY" ? String.raw`\%\text{Diskaun} = \frac{\text{Harga Asal} - \text{Harga Bayar}}{\text{Harga Asal}} \times 100\%` : lang === "zh-CN" ? String.raw`\%\text{折扣} = \frac{\text{原价} - \text{实付价}}{\text{原价}} \times 100\%` : lang === "ru" ? String.raw`\%\text{Скидка} = \frac{\text{Исходная цена} - \text{К оплате}}{\text{Исходная цена}} \times 100\%` : lang === "id"
                    ? String.raw`\%\text{Diskon} = \frac{\text{Harga Awal} - \text{Harga Bayar}}{\text{Harga Awal}} \times 100\%`
                    : lang === "ja"
                    ? String.raw`\%\text{割引} = \frac{\text{元の価格} - \text{支払額}}{\text{元の価格}} \times 100\%`
                    : String.raw`\%\text{Discount} = \frac{\text{Original} - \text{Paid}}{\text{Original}} \times 100\%`} />
                </div>
              </div>
              <div className="bg-slate-800/60 rounded-xl p-4 space-y-3">
                <p className="font-body text-xs font-semibold text-white/60">{t.persenDiskonContohLabel}</p>
                <p className="font-body text-sm text-white">{t.persenDiskonContohSoal}</p>
                <div className="bg-slate-900/50 rounded-lg p-3 space-y-1">
                  <BlockMath math={lang === "ms-MY" ? String.raw`\text{Beza} = 750 - 525 = \$225` : lang === "zh-CN" ? String.raw`\text{差额} = 750 - 525 = \$225` : lang === "ru" ? String.raw`\text{Разница} = 750 - 525 = \$225` : lang === "id"
                    ? String.raw`\text{Selisih} = 750.000 - 525.000 = \text{Rp}225.000`
                    : lang === "ja"
                    ? String.raw`\text{差額} = 750 - 525 = \$225`
                    : String.raw`\text{Difference} = 750 - 525 = \$225`} />
                  <BlockMath math={lang === "ms-MY" ? String.raw`\%\text{Diskaun} = \frac{225}{750} \times 100\% = 30\%` : lang === "zh-CN" ? String.raw`\%\text{折扣} = \frac{225}{750} \times 100\% = 30\%` : lang === "ru" ? String.raw`\%\text{Скидка} = \frac{225}{750} \times 100\% = 30\%` : lang === "id"
                    ? String.raw`\%\text{Diskon} = \frac{225.000}{750.000} \times 100\% = 30\%`
                    : lang === "ja"
                    ? String.raw`\%\text{割引} = \frac{225}{750} \times 100\% = 30\%`
                    : String.raw`\%\text{Discount} = \frac{225}{750} \times 100\% = 30\%`} />
                </div>
                <p className="font-body text-sm text-primary font-semibold">{t.persenDiskonResult}</p>
              </div>
            </div>
          </Section>

          <Section id="contoh" expanded={expandedSections.includes("contoh")} onToggle={toggleSection}
            icon={<BookOpen className="w-5 h-5 text-blue-400" />} title={t.secContohTitle}>
            <div className="space-y-6">
              {t.soalContoh.map(c => (
                <div key={c.no} className={`border-l-4 border-${c.warna}-500 pl-4 space-y-3`}>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`bg-${c.warna}-500/20 text-${c.warna}-400 text-xs font-bold px-2 py-1 rounded`}>{c.level}</span>
                    <span className="font-body font-semibold text-white text-sm">{pickLang({ id: `Contoh ${c.no}`, en: `Example ${c.no}`, ja: `例題${c.no}`, "ms-MY": `Contoh ${c.no}`, "zh-CN": `例题 ${c.no}`, ru: `Пример ${c.no}` }, lang)} – {c.judul}</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4"><p className="font-body text-sm text-white">{c.soal}</p></div>
                  <div className={`bg-${c.warna}-500/5 border border-${c.warna}-500/20 rounded-lg p-4 space-y-3`}>
                    <p className={`font-body text-xs font-semibold text-${c.warna}-400`}>{t.pembahasan}</p>
                    {c.langkah.map((l, li) => (
                      <div key={li}>
                        <p className="font-body text-xs text-white/50 mb-1">✦ {l.label}:</p>
                        {"rumus" in l ? <div className="bg-slate-900/50 rounded p-3"><BlockMath math={l.rumus} /></div> : <p className="font-body text-sm text-white/80 pl-3">{l.isi}</p>}
                      </div>
                    ))}
                    <div className={`bg-${c.warna}-500/10 rounded-lg p-3`}>
                      <p className={`font-body text-sm font-semibold text-${c.warna}-300`}>✓ {c.jawaban}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section id="kesalahan" expanded={expandedSections.includes("kesalahan")} onToggle={toggleSection}
            icon={<AlertCircle className="w-5 h-5 text-red-400" />} title={t.secKesalahanTitle}>
            <div className="space-y-3">
              {t.kesalahan.map((item, i) => (
                <div key={i} className="bg-slate-800/50 rounded-xl p-4 space-y-2">
                  <div className="flex items-start gap-2"><XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" /><p className="font-body text-xs text-red-300">{item.salah}</p></div>
                  <div className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" /><p className="font-body text-xs text-green-300">{item.benar}</p></div>
                </div>
              ))}
            </div>
          </Section>

          <Section id="kuis" expanded={expandedSections.includes("kuis")} onToggle={toggleSection}
            icon={<HelpCircle className="w-5 h-5 text-pink-400" />} title={t.secKuisTitle}>
            <div>
              <p className="font-body text-xs text-white/50 mb-4">{t.kuisIntro}</p>
              <MiniKuis t={t} />
            </div>
          </Section>

          <Section id="rangkuman" expanded={expandedSections.includes("rangkuman")} onToggle={toggleSection}
            icon={<Star className="w-5 h-5 text-yellow-400" />} title={t.secRangkumanTitle}>
            <div className="space-y-4">
              <div className="bg-slate-800/60 border border-border rounded-xl p-4 space-y-3">
                {t.rangkuman.map((poin, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="bg-primary/20 text-primary text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                    <p className="font-body text-sm text-white/80">{poin}</p>
                  </div>
                ))}
              </div>
              <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-xl p-4">
                <p className="font-body text-xs font-semibold text-cyan-300 mb-2">{t.rangkumanKoneksiTitle}</p>
                <p className="font-body text-xs text-white/70 leading-relaxed whitespace-pre-line">{t.rangkumanKoneksiBody}</p>
              </div>
            </div>
          </Section>

        </div>

        <div className="mt-8 text-center">
          <button onClick={() => { playPopSound(); navigate("/buku-animasi-matematika/aritmetika-sosial"); }}
            className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer font-body">
            {t.back}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DiskonPage;
