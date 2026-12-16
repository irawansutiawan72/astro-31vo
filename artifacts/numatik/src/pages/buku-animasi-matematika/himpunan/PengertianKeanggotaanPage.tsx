import { pickLang } from "@/lib/pickLang";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import {
  BookOpen, ChevronDown, ChevronUp, Lightbulb,
  Calculator, Target, Layers, Star,
} from "lucide-react";
import { playPopSound } from "@/hooks/useAudio";
import "katex/dist/katex.min.css";
import { InlineMath, BlockMath } from "react-katex";

const translations = {
  id: {
    title: "PENGERTIAN & KEANGGOTAAN HIMPUNAN",
    breadcrumb: "Kelas 7 · Himpunan · Materi Matematika",
    back: "Kembali ke Himpunan",
    easy: "MUDAH", medium: "SEDANG", hard: "SULIT",
    summary: "📌 Ringkasan Intisari",
    problems: "📝 Contoh Soal & Pembahasan",
    solution: "PEMBAHASAN",
    example: "Contoh",
    step: "Langkah",

    // Intro
    introTitle: "Apa Itu Himpunan? Kenapa Penting?",
    introP: "Bayangkan kamu sedang merapikan kamar dan mengelompokkan benda-benda: semua buku di rak, semua pakaian di lemari, semua mainan di kotak. Tanpa sadar, kamu baru saja membuat",
    introHimpunan: "himpunan",
    introP2: "! Di matematika, konsep ini punya aturan yang lebih jelas dan sangat berguna dalam kehidupan sehari-hari.",
    introFact: "🚀 Fakta Seru: Teori himpunan pertama kali dikembangkan oleh matematikawan Jerman bernama",
    introCantor: "Georg Cantor",
    introFactEnd: "pada tahun 1870-an. Ia dianggap sebagai \"Bapak Teori Himpunan\" modern!",

    // Sub-bab 1
    sub1: "Sub-Bab 1: Pengertian Himpunan",
    s1defTitle: "📌 Ringkasan Intisari",
    s1def: "adalah kumpulan objek atau benda yang memiliki",
    s1def2: "definisi yang jelas dan tegas",
    s1def3: "sehingga dapat dipastikan apakah suatu objek termasuk atau tidak termasuk ke dalam kelompok tersebut.",
    s1yes: "✅ Ini HIMPUNAN:",
    s1no: "❌ Ini BUKAN Himpunan:",
    s1yesList: ["Kumpulan bilangan prima", "Kumpulan huruf vokal", "Kumpulan siswa kelas 7A", "Kumpulan bilangan genap positif"],
    s1noList: ["Kumpulan anak pintar (subjektif!)", "Kumpulan makanan enak (tidak jelas)", "Kumpulan orang tinggi (relatif)", "Kumpulan warna indah (tidak pasti)"],
    s1memberTitle: "Simbol Keanggotaan:",
    s1memberIn: "termasuk",
    s1memberInText: "elemen",
    s1memberOut: "tidak termasuk",
    s1memberOutText: "bukan elemen",
    s1tip: "💡 Tips: Kunci utama himpunan adalah \"kejelasan\". Tanyakan dulu: \"Apakah bisa dipastikan objek ini masuk atau tidak?\" Kalau bisa → himpunan. Kalau tergantung pendapat orang → bukan himpunan!",

    s1e1q: "Manakah dari kelompok berikut yang merupakan himpunan?",
    s1e1opts: ["Kumpulan bilangan asli kurang dari 6", "Kumpulan artis yang cantik", "Kumpulan warna pelangi", "Kumpulan makanan yang lezat"],
    s1e1s1: "Langkah 1 — Cek kejelasan definisi setiap kelompok:",
    s1e1aYes: "A — Himpunan ✓:",
    s1e1aNo: "B — Bukan himpunan ✗:",
    s1e1cYes: "C — Himpunan ✓:",
    s1e1dNo: "D — Bukan himpunan ✗:",
    s1e1aYesText: "Bilangan asli kurang dari 6 → pasti:",
    s1e1aNoText: "\"Cantik\" bersifat subjektif, setiap orang punya pendapat berbeda.",
    s1e1cYesText: "Warna pelangi sudah pasti: merah, jingga, kuning, hijau, biru, nila, ungu.",
    s1e1dNoText: "\"Lezat\" sangat relatif dan subjektif.",
    s1e1ans: "Jawaban: A dan C merupakan himpunan.",

    s1e2q: "Diketahui himpunan",
    s1e2q2: "Tentukan apakah pernyataan berikut bernilai benar atau salah:",
    s1e2s1: "Langkah 1 — Identifikasi anggota himpunan P:",
    s1e2s1text: "Anggota",
    s1e2s1text2: "adalah",
    s1e2s1text3: "(bilangan genap dari 2 sampai 10).",
    s1e2s2: "Langkah 2 — Periksa satu per satu:",
    s1e2a: "→ BENAR (4 adalah anggota P)",
    s1e2b: "→ SALAH (7 bukan anggota P, 7 bilangan ganjil)",
    s1e2c: "→ SALAH (10 memang anggota P, bukan \"bukan anggota\")",
    s1e2d: "→ BENAR (3 memang bukan anggota P)",

    // Soal cerita: names replaced
    s1e3q: "Di kelas 7B terdapat 30 siswa. Himpunan",
    s1e3q2: "adalah siswa yang menyukai olahraga sepak bola, himpunan",
    s1e3q3: "adalah siswa yang menyukai olahraga basket. Diketahui",
    s1e3q4: "dan",
    s1e3q5: "Tentukan: (a) anggota yang menyukai kedua olahraga, (b) apakah \"Lane\"",
    s1e3q6: "atau",
    s1e3q7: "(c) berapa banyak anggota",
    s1e3q8: "dan berapa banyak anggota",
    s1e3s1: "Langkah 1 — Anggota yang ada di A dan B:",
    s1e3memberA: "Anggota",
    s1e3memberB: "Anggota",
    s1e3both: "Yang ada di keduanya:",
    s1e3bothAns: "River dan Ash",
    s1e3s2: "Langkah 2 — Status \"Lane\":",
    s1e3laneNot: "\"Lane\" tidak ada dalam daftar anggota",
    s1e3laneMath: "\\text{Lane} \\notin A",
    s1e3s3: "Langkah 3 — Banyak anggota:",
    s1e3notation: "Notasi banyak anggota:",
    s1e3nA: "(ada 5 anggota di A)",
    s1e3nB: "(ada 4 anggota di B)",

    // Sub-bab 2
    sub2: "Sub-Bab 2: Notasi & Cara Penyajian Himpunan",
    s2p1: "Himpunan biasanya diberi nama dengan",
    s2p1b: "huruf kapital",
    s2p2: "seperti",
    s2p3: "dan anggotanya ditulis menggunakan",
    s2p4: "kurung kurawal",
    s2p5: ". Ada",
    s2p6: "dua cara utama",
    s2p7: "menyajikan himpunan:",
    s2way1title: "① Dengan Kata-Kata (Deskripsi)",
    s2way1desc: "Menjelaskan syarat keanggotaan himpunan menggunakan kalimat.",
    s2way1ex: "Contoh:",
    s2way1exText: "\"Himpunan bilangan asli kurang dari 5\"",
    s2way1means: "Artinya:",
    s2way2title: "② Dengan Cara Mendaftar (Roster)",
    s2way2desc: "Menuliskan semua anggota himpunan satu per satu dalam kurung kurawal.",
    s2way2ex: "Contoh:",
    s2way2note: "(urutan bebas, tidak ada duplikasi)",
    s2rulesTitle: "Aturan Penulisan Penting:",
    s2rules: [
      "Setiap anggota hanya ditulis sekali (tidak ada duplikasi)",
      "Anggota dipisahkan dengan tanda koma",
      "Urutan anggota tidak mempengaruhi himpunan",
    ],
    s2rulesEnd: "sama dengan",
    s2tip: "💡 Tips: Untuk himpunan yang anggotanya sangat banyak atau tak terbatas, gunakan tanda titik-titik (...) untuk mewakili pola yang berlanjut. Contoh: {2, 4, 6, 8, ...} untuk semua bilangan genap positif.",

    s2e1q: "Nyatakan himpunan berikut dengan cara mendaftar:",
    s2e1opts: ["Himpunan huruf vokal dalam alfabet", "Himpunan bilangan asli kurang dari 8"],
    s2e1aTitle: "a. Huruf vokal:",
    s2e1aDesc: "Deskripsi: \"Himpunan huruf vokal dalam alfabet\"",
    s2e1aRoster: "Cara mendaftar:",
    s2e1bTitle: "b. Bilangan asli kurang dari 8:",
    s2e1bDesc: "Deskripsi: \"Himpunan bilangan asli yang kurang dari 8\"",
    s2e1bRoster: "Cara mendaftar:",

    s2e2q1: "Diketahui",
    s2e2q2: "Nyatakan himpunan",
    s2e2q3: "tersebut dengan kata-kata! Kemudian tentukan nilai",
    s2e2s1: "Langkah 1 — Cari pola dari anggotanya:",
    s2e2s2: "Langkah 2 — Rumuskan deskripsinya:",
    s2e2pattern: "Pola: bilangan kelipatan 3 dari 3 sampai 15",
    s2e2words: "Cara kata-kata:",
    s2e2wordsText: "\"Himpunan bilangan kelipatan 3 yang kurang dari atau sama dengan 15\"",
    s2e2s3: "Langkah 3 — Hitung banyak anggota:",
    s2e2count: "Ada 5 anggota, maka",

    s2e3q1: "Himpunan",
    s2e3q2: "didefinisikan dengan kata-kata sebagai:",
    s2e3q3: "\"Himpunan bilangan prima antara 1 dan 20\"",
    s2e3q4: "Himpunan",
    s2e3q5: "adalah himpunan bilangan genap antara 10 dan 20 (tidak termasuk 10 dan 20). Nyatakan",
    s2e3q6: "dan",
    s2e3q7: "dengan cara mendaftar, lalu tentukan anggota yang ada di kedua himpunan tersebut!",
    s2e3s1: "Langkah 1 — Daftar bilangan prima antara 1 dan 20:",
    s2e3primeNote: "Bilangan prima = bilangan yang hanya habis dibagi 1 dan dirinya sendiri.",
    s2e3s2: "Langkah 2 — Daftar bilangan genap antara 10 dan 20 (tidak termasuk keduanya):",
    s2e3between: "Bilangan antara 10 dan 20 (eksklusif): 11, 12, 13, 14, 15, 16, 17, 18, 19",
    s2e3even: "Yang genap: 12, 14, 16, 18",
    s2e3s3: "Langkah 3 — Cari anggota yang ada di K dan L sekaligus:",
    s2e3kMember: "Anggota K: 2, 3, 5, 7, 11, 13, 17, 19",
    s2e3lMember: "Anggota L: 12, 14, 16, 18",
    s2e3ans: "Tidak ada anggota yang sama! (Himpunan K dan L saling lepas)",
    s2e3ansNote: "Karena bilangan prima > 2 selalu ganjil, sedangkan semua anggota L genap.",

    // Sub-bab 3
    sub3: "Sub-Bab 3: Kesamaan Himpunan",
    s3def: "Dua himpunan dikatakan",
    s3defSame: "sama",
    s3def2: "jika dan hanya jika keduanya memiliki",
    s3def3: "anggota yang persis sama",
    s3def4: "tidak peduli urutan penulisannya. Simbol yang digunakan adalah",
    s3defFormal: "📌 Definisi Formal:",
    s3defFormalText: "jika setiap anggota",
    s3defFormalText2: "juga merupakan anggota",
    s3defFormalText3: "dan sebaliknya.",
    s3sameTitle: "✅ Himpunan yang SAMA:",
    s3notSameTitle: "❌ Himpunan yang TIDAK SAMA:",
    s3sameNote: "(anggota sama, urutan berbeda)",
    s3notSameNote: "(anggota ke-3 berbeda)",
    s3tip: "💡 Tips: Dua himpunan sama jika banyak anggotanya sama DAN setiap anggotanya identik. Kalau ada satu saja yang beda, himpunannya sudah tidak sama!",

    s3e1q: "Tentukan apakah pasangan himpunan berikut sama atau tidak:",
    s3e1a: "Anggota identik, urutan berbeda.",
    s3e1aConc: "✓",
    s3e1b: "Anggota ke-3 berbeda.",
    s3e1bConc: "✗",
    s3e1andBoth: "ada di R tapi tidak di S. Anggota",
    s3e1andBoth2: "ada di S tapi tidak di R.",

    s3e2q1: "Himpunan",
    s3e2q2: "adalah himpunan faktor dari 12. Himpunan",
    s3e2q3: "Apakah",
    s3e2q4: "? Jelaskan!",
    s3e2s1: "Langkah 1 — Cari semua faktor dari 12:",
    s3e2s2: "Langkah 2 — Bandingkan M dan N:",
    s3e2ans: "Semua anggota identik, maka",

    s3e3q1: "Himpunan",
    s3e3q2: "adalah himpunan bilangan asli yang jika dikuadratkan hasilnya kurang dari 30. Himpunan",
    s3e3q3: "Apakah",
    s3e3q4: "?",
    s3e3s1: "Langkah 1 — Tentukan anggota X:",
    s3e3cond: "Cari bilangan asli",
    s3e3cond2: "sedemikian sehingga",
    s3e3s2: "Langkah 2 — Bandingkan X dan Y:",
    s3e3ans: "Kedua himpunan sama!",

    // Sub-bab 4
    sub4: "Sub-Bab 4: Himpunan Berhingga, Kosong & Tak Hingga",
    s4p1: "Berdasarkan",
    s4p1b: "banyak anggotanya",
    s4p2: "himpunan dibedakan menjadi tiga jenis:",
    s4fin: "1️⃣ Himpunan Berhingga",
    s4finDef: "Himpunan yang memiliki anggota dalam jumlah tertentu dan bisa dihitung habis. Notasi:",
    s4finEx: "untuk suatu bilangan cacah",
    s4empty: "2️⃣ Himpunan Kosong",
    s4emptyDef: "Himpunan yang",
    s4emptyDefB: "tidak memiliki anggota sama sekali",
    s4emptyDef2: ". Ditulis",
    s4emptyDef3: "dan",
    s4emptyWarn: "⚠️ Perhatian:",
    s4emptyWarnText: "BUKAN himpunan kosong! Ia punya anggota: angka 0.",
    s4inf: "3️⃣ Himpunan Tak Hingga",
    s4infDef: "Himpunan yang memiliki anggota yang",
    s4infDefB: "tidak terbatas jumlahnya",
    s4infDef2: ". Selalu menggunakan tanda",
    s4infDef3: "saat didaftar.",
    s4tip: "💡 Tips: Cara mudah membedakan: kalau bisa dihitung sampai selesai → berhingga. Kalau tidak ada habisnya → tak hingga. Kalau tidak ada isinya sama sekali → kosong!",

    s4e1q: "Tentukan jenis himpunan (berhingga, kosong, atau tak hingga) dari himpunan berikut:",
    s4e1opts: ["Himpunan hari dalam seminggu", "Himpunan bilangan bulat negatif", "Himpunan bilangan asli antara 5 dan 6"],
    s4e1a: "Hari dalam seminggu: Senin, Selasa, Rabu, Kamis, Jumat, Sabtu, Minggu → ada 7 hari.",
    s4e1aType: "Berhingga",
    s4e1b: "Bilangan bulat negatif: ... tidak ada habisnya.",
    s4e1bType: "Tak Hingga",
    s4e1c: "Bilangan asli antara 5 dan 6 → tidak ada bilangan asli di sana.",
    s4e1cType: "Himpunan Kosong",

    s4e2q1: "Himpunan",
    s4e2q2: "adalah himpunan bilangan ganjil antara 10 dan 22. Tentukan anggota",
    s4e2q3: ", jenis himpunan, dan nilai",
    s4e2s1: "Langkah 1 — Daftar bilangan ganjil antara 10 dan 22:",
    s4e2between: "Bilangan di antara 10 dan 22: 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21",
    s4e2odd: "Yang ganjil: 11, 13, 15, 17, 19, 21",
    s4e2s2: "Langkah 2 — Tentukan jenis dan banyak anggota:",
    s4e2canCount: "Himpunan T memiliki anggota yang bisa dihitung dan habis.",
    s4e2type: "Jenis: Himpunan Berhingga",

    s4e3q: "Di bawah ini terdapat beberapa definisi himpunan. Untuk setiap himpunan, tentukan jenisnya (berhingga/kosong/tak hingga) dan berikan alasanmu!",
    s4e3opts: ["Himpunan bilangan bulat yang kuadratnya sama dengan", "Himpunan kelipatan 7 yang lebih dari 0", "Himpunan bilangan prima antara 1 dan 50"],
    s4e3aTitle: "a. Bilangan bulat yang kuadratnya = -4:",
    s4e3aText: "Kuadrat dari bilangan apapun pasti ≥ 0, tidak pernah negatif. Tidak ada bilangan bulat yang memenuhi",
    s4e3aType: "Jenis: Himpunan Kosong →",
    s4e3bTitle: "b. Kelipatan 7 yang lebih dari 0:",
    s4e3bText: "Kelipatan 7 tidak ada batasnya (7, 14, 21, ... terus bertambah tanpa henti).",
    s4e3bType: "Jenis: Himpunan Tak Hingga",
    s4e3cTitle: "c. Bilangan prima antara 1 dan 50:",
    s4e3cText: "Ada batas atas (50), sehingga anggotanya bisa dihitung habis.",
    s4e3cType: "Jenis: Himpunan Berhingga",
  },

  en: {
    title: "DEFINITION & MEMBERSHIP OF A SET",
    breadcrumb: "Grade 7 · Sets · Mathematics",
    back: "Back to Sets",
    easy: "Easy", medium: "Medium", hard: "Hard",
    summary: "📌 Summary",
    problems: "📝 Practice Problems & Solutions",
    solution: "SOLUTION",
    example: "Example",
    step: "Step",

    introTitle: "What Is a Set? Why Does It Matter?",
    introP: "Imagine tidying your room by grouping things: all books on the shelf, all clothes in the wardrobe, all toys in a box. Without realizing it, you just made",
    introHimpunan: "sets",
    introP2: "! In mathematics, this concept has clearer rules and is very useful in everyday life.",
    introFact: "🚀 Fun Fact: Set theory was first developed by German mathematician",
    introCantor: "Georg Cantor",
    introFactEnd: "in the 1870s. He is considered the \"Father of Modern Set Theory\"!",

    sub1: "Section 1: Definition of a Set",
    s1defTitle: "📌 Summary",
    s1def: "is a collection of objects that has a",
    s1def2: "clear and precise definition",
    s1def3: "so that it can be determined whether any object belongs to the group or not.",
    s1yes: "✅ This IS a Set:",
    s1no: "❌ This is NOT a Set:",
    s1yesList: ["Collection of prime numbers", "Collection of vowels", "Collection of Grade 7A students", "Collection of positive even numbers"],
    s1noList: ["Collection of smart students (subjective!)", "Collection of tasty foods (unclear)", "Collection of tall people (relative)", "Collection of beautiful colors (uncertain)"],
    s1memberTitle: "Membership Symbols:",
    s1memberIn: "belongs to",
    s1memberInText: "is an element of",
    s1memberOut: "does not belong to",
    s1memberOutText: "is not an element of",
    s1tip: "💡 Tip: The key to a set is \"clarity\". Ask first: \"Can we definitively say whether this object belongs?\" If yes → set. If it depends on opinion → not a set!",

    s1e1q: "Which of the following groups is a set?",
    s1e1opts: ["Collection of natural numbers less than 6", "Collection of beautiful celebrities", "Collection of rainbow colors", "Collection of delicious foods"],
    s1e1s1: "Step 1 — Check the clarity of each group's definition:",
    s1e1aYes: "A — Set ✓:",
    s1e1aNo: "B — Not a set ✗:",
    s1e1cYes: "C — Set ✓:",
    s1e1dNo: "D — Not a set ✗:",
    s1e1aYesText: "Natural numbers less than 6 → definite:",
    s1e1aNoText: "\"Beautiful\" is subjective — every person has a different opinion.",
    s1e1cYesText: "Rainbow colors are definite: red, orange, yellow, green, blue, indigo, violet.",
    s1e1dNoText: "\"Delicious\" is very relative and subjective.",
    s1e1ans: "Answer: A and C are sets.",

    s1e2q: "Given the set",
    s1e2q2: "Determine whether each statement is true or false:",
    s1e2s1: "Step 1 — Identify the members of set P:",
    s1e2s1text: "Members of",
    s1e2s1text2: "are",
    s1e2s1text3: "(even numbers from 2 to 10).",
    s1e2s2: "Step 2 — Check each statement:",
    s1e2a: "→ TRUE (4 is a member of P)",
    s1e2b: "→ FALSE (7 is not a member of P; 7 is odd)",
    s1e2c: "→ FALSE (10 is indeed a member of P, not \"not a member\")",
    s1e2d: "→ TRUE (3 is indeed not a member of P)",

    s1e3q: "In a class of 30 students, set",
    s1e3q2: "= students who like soccer, set",
    s1e3q3: "= students who like basketball. Given",
    s1e3q4: "and",
    s1e3q5: "Find: (a) members who like both sports, (b) whether 'Lane'",
    s1e3q6: "or",
    s1e3q7: "(c) how many members are in",
    s1e3q8: "and how many in",
    s1e3s1: "Step 1 — Members in both A and B:",
    s1e3memberA: "Members of",
    s1e3memberB: "Members of",
    s1e3both: "In both:",
    s1e3bothAns: "River and Ash",
    s1e3s2: "Step 2 — Status of 'Lane':",
    s1e3laneNot: "'Lane' is not in the member list of",
    s1e3laneMath: "\\text{Lane} \\notin A",
    s1e3s3: "Step 3 — Count members:",
    s1e3notation: "Cardinality notation:",
    s1e3nA: "(5 members in A)",
    s1e3nB: "(4 members in B)",

    sub2: "Section 2: Set Notation & Representation",
    s2p1: "Sets are usually named with",
    s2p1b: "capital letters",
    s2p2: "such as",
    s2p3: "and their members are written using",
    s2p4: "curly braces",
    s2p5: ". There are",
    s2p6: "two main ways",
    s2p7: "to represent a set:",
    s2way1title: "① In Words (Description)",
    s2way1desc: "Describes membership using a sentence.",
    s2way1ex: "Example:",
    s2way1exText: "\"The set of natural numbers less than 5\"",
    s2way1means: "Meaning:",
    s2way2title: "② By Listing (Roster)",
    s2way2desc: "Lists all members one by one inside curly braces.",
    s2way2ex: "Example:",
    s2way2note: "(order doesn't matter, no duplicates)",
    s2rulesTitle: "Important Writing Rules:",
    s2rules: [
      "Each member is written only once (no duplicates)",
      "Members are separated by commas",
      "Order of members does not affect the set",
    ],
    s2rulesEnd: "is the same as",
    s2tip: "💡 Tip: For sets with very many or infinitely many members, use ellipsis (...) to represent the continuing pattern. Example: {2, 4, 6, 8, ...} for all positive even numbers.",

    s2e1q: "Express the following sets by listing:",
    s2e1opts: ["The set of vowels in the alphabet", "The set of natural numbers less than 8"],
    s2e1aTitle: "a. Vowels:",
    s2e1aDesc: "Description: \"The set of vowels in the alphabet\"",
    s2e1aRoster: "By listing:",
    s2e1bTitle: "b. Natural numbers less than 8:",
    s2e1bDesc: "Description: \"The set of natural numbers less than 8\"",
    s2e1bRoster: "By listing:",

    s2e2q1: "Given",
    s2e2q2: "Express set",
    s2e2q3: "in words! Then find",
    s2e2s1: "Step 1 — Find the pattern:",
    s2e2s2: "Step 2 — Formulate the description:",
    s2e2pattern: "Pattern: multiples of 3 from 3 to 15",
    s2e2words: "In words:",
    s2e2wordsText: "\"The set of multiples of 3 that are less than or equal to 15\"",
    s2e2s3: "Step 3 — Count the members:",
    s2e2count: "There are 5 members, so",

    s2e3q1: "Set",
    s2e3q2: "is defined in words as:",
    s2e3q3: "\"The set of prime numbers between 1 and 20\"",
    s2e3q4: "Set",
    s2e3q5: "is the set of even numbers between 10 and 20 (not including 10 and 20). Express",
    s2e3q6: "and",
    s2e3q7: "by listing, then find members in both sets!",
    s2e3s1: "Step 1 — List primes between 1 and 20:",
    s2e3primeNote: "Prime = divisible only by 1 and itself.",
    s2e3s2: "Step 2 — List even numbers between 10 and 20 (exclusive):",
    s2e3between: "Numbers between 10 and 20 (exclusive): 11, 12, 13, 14, 15, 16, 17, 18, 19",
    s2e3even: "Even ones: 12, 14, 16, 18",
    s2e3s3: "Step 3 — Find members in both K and L:",
    s2e3kMember: "Members of K: 2, 3, 5, 7, 11, 13, 17, 19",
    s2e3lMember: "Members of L: 12, 14, 16, 18",
    s2e3ans: "No members in common! (Sets K and L are disjoint)",
    s2e3ansNote: "Because primes > 2 are always odd, while all members of L are even.",

    sub3: "Section 3: Equal Sets",
    s3def: "Two sets are called",
    s3defSame: "equal",
    s3def2: "if and only if they have",
    s3def3: "exactly the same members",
    s3def4: "regardless of the order. The symbol used is",
    s3defFormal: "📌 Formal Definition:",
    s3defFormalText: "if every member of",
    s3defFormalText2: "is also a member of",
    s3defFormalText3: "and vice versa.",
    s3sameTitle: "✅ EQUAL Sets:",
    s3notSameTitle: "❌ NOT EQUAL Sets:",
    s3sameNote: "(same members, different order)",
    s3notSameNote: "(3rd member differs)",
    s3tip: "💡 Tip: Two sets are equal if they have the same count AND every member is identical. If even one differs, the sets are not equal!",

    s3e1q: "Determine whether each pair of sets is equal or not:",
    s3e1a: "Members are identical, order differs.",
    s3e1aConc: "✓",
    s3e1b: "The 3rd member differs.",
    s3e1bConc: "✗",
    s3e1andBoth: "is in R but not in S. Member",
    s3e1andBoth2: "is in S but not in R.",

    s3e2q1: "Set",
    s3e2q2: "is the set of factors of 12. Set",
    s3e2q3: "Is",
    s3e2q4: "? Explain!",
    s3e2s1: "Step 1 — Find all factors of 12:",
    s3e2s2: "Step 2 — Compare M and N:",
    s3e2ans: "All members are identical, so",

    s3e3q1: "Set",
    s3e3q2: "is the set of natural numbers whose square is less than 30. Set",
    s3e3q3: "Is",
    s3e3q4: "?",
    s3e3s1: "Step 1 — Determine members of X:",
    s3e3cond: "Find natural numbers",
    s3e3cond2: "such that",
    s3e3s2: "Step 2 — Compare X and Y:",
    s3e3ans: "Both sets are equal!",

    sub4: "Section 4: Finite, Empty & Infinite Sets",
    s4p1: "Based on",
    s4p1b: "the number of members",
    s4p2: "sets are divided into three types:",
    s4fin: "1️⃣ Finite Set",
    s4finDef: "A set with a definite, countable number of members. Notation:",
    s4finEx: "for some non-negative integer",
    s4empty: "2️⃣ Empty Set",
    s4emptyDef: "A set with",
    s4emptyDefB: "no members at all",
    s4emptyDef2: ". Written",
    s4emptyDef3: "and",
    s4emptyWarn: "⚠️ Warning:",
    s4emptyWarnText: "is NOT an empty set! It has one member: the number 0.",
    s4inf: "3️⃣ Infinite Set",
    s4infDef: "A set with",
    s4infDefB: "an unlimited number of members",
    s4infDef2: ". Always uses",
    s4infDef3: "when listed.",
    s4tip: "💡 Tip: Easy way to tell: if you can count to the end → finite. If it goes on forever → infinite. If it has no content at all → empty!",

    s4e1q: "Classify each set (finite, empty, or infinite):",
    s4e1opts: ["Set of days in a week", "Set of negative integers", "Set of natural numbers between 5 and 6"],
    s4e1a: "Days in a week: Mon, Tue, Wed, Thu, Fri, Sat, Sun → 7 days.",
    s4e1aType: "Finite",
    s4e1b: "Negative integers: ... goes on forever.",
    s4e1bType: "Infinite",
    s4e1c: "Natural numbers between 5 and 6 → none exist.",
    s4e1cType: "Empty Set",

    s4e2q1: "Set",
    s4e2q2: "is the set of odd numbers between 10 and 22. Find the members of",
    s4e2q3: ", the type, and the value of",
    s4e2s1: "Step 1 — List odd numbers between 10 and 22:",
    s4e2between: "Numbers between 10 and 22: 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21",
    s4e2odd: "Odd ones: 11, 13, 15, 17, 19, 21",
    s4e2s2: "Step 2 — Determine type and count:",
    s4e2canCount: "Set T has a countable, finite number of members.",
    s4e2type: "Type: Finite Set",

    s4e3q: "For each set definition below, determine its type (finite/empty/infinite) and give your reason!",
    s4e3opts: ["Set of integers whose square equals", "Set of multiples of 7 greater than 0", "Set of prime numbers between 1 and 50"],
    s4e3aTitle: "a. Integers whose square = -4:",
    s4e3aText: "The square of any number is always ≥ 0, never negative. No integer satisfies",
    s4e3aType: "Type: Empty Set →",
    s4e3bTitle: "b. Multiples of 7 greater than 0:",
    s4e3bText: "Multiples of 7 are unlimited (7, 14, 21, ... continues without end).",
    s4e3bType: "Type: Infinite Set",
    s4e3cTitle: "c. Primes between 1 and 50:",
    s4e3cText: "There is an upper limit (50), so the members can be fully counted.",
    s4e3cType: "Type: Finite Set",
  },

  ja: {
    title: "集合の定義と要素",
    breadcrumb: "中学1年 · 集合 · 数学教材",
    back: "集合に戻る",
    easy: "基本", medium: "標準", hard: "発展",
    summary: "📌 まとめ",
    problems: "📝 練習問題と解説",
    solution: "解説",
    example: "例題",
    step: "ステップ",

    introTitle: "集合とは？なぜ重要？",
    introP: "部屋を片付けて、物をグループに分けていることを想像してください：本は本棚に、服はタンスに、おもちゃは箱に。気づかないうちに",
    introHimpunan: "集合",
    introP2: "を作っていたのです！数学では、この概念にはより明確なルールがあり、日常生活に非常に役立ちます。",
    introFact: "🚀 楽しい事実：集合論は、ドイツの数学者",
    introCantor: "ゲオルク・カントール",
    introFactEnd: "によって1870年代に初めて開発されました。彼は「現代集合論の父」と考えられています！",

    sub1: "第1節：集合の定義",
    s1defTitle: "📌 まとめ",
    s1def: "とは、",
    s1def2: "明確で厳密な定義",
    s1def3: "を持つ物の集まりで、ある物がそのグループに属するかどうかを確実に決められるものです。",
    s1yes: "✅ これは集合：",
    s1no: "❌ これは集合ではない：",
    s1yesList: ["素数の集まり", "母音の集まり", "中学1年A組の生徒の集まり", "正の偶数の集まり"],
    s1noList: ["頭のいい生徒の集まり（主観的！）", "おいしい食べ物の集まり（不明確）", "背が高い人の集まり（相対的）", "美しい色の集まり（不確か）"],
    s1memberTitle: "要素の記号：",
    s1memberIn: "属する",
    s1memberInText: "の要素",
    s1memberOut: "属さない",
    s1memberOutText: "の要素ではない",
    s1tip: "💡 コツ：集合のカギは「明確さ」です。まず「この物が属するかどうか確実に決められるか？」と問いなさい。できるなら → 集合。人の意見による → 集合ではない！",

    s1e1q: "次のグループのうち、どれが集合ですか？",
    s1e1opts: ["6未満の自然数の集まり", "きれいな芸能人の集まり", "虹の色の集まり", "おいしい食べ物の集まり"],
    s1e1s1: "ステップ1 — 各グループの定義の明確さを確認:",
    s1e1aYes: "A — 集合 ✓：",
    s1e1aNo: "B — 集合ではない ✗：",
    s1e1cYes: "C — 集合 ✓：",
    s1e1dNo: "D — 集合ではない ✗：",
    s1e1aYesText: "6未満の自然数 → 確実：",
    s1e1aNoText: "「きれい」は主観的で、人によって意見が異なります。",
    s1e1cYesText: "虹の色は確実：赤、橙、黄、緑、青、藍、紫。",
    s1e1dNoText: "「おいしい」は非常に相対的で主観的です。",
    s1e1ans: "答え：AとCが集合です。",

    s1e2q: "集合",
    s1e2q2: "が与えられています。次の命題が真か偽か答えなさい：",
    s1e2s1: "ステップ1 — 集合Pの要素を確認:",
    s1e2s1text: "集合",
    s1e2s1text2: "の要素は",
    s1e2s1text3: "（2から10の偶数）です。",
    s1e2s2: "ステップ2 — 一つずつ確認:",
    s1e2a: "→ 真（4はPの要素）",
    s1e2b: "→ 偽（7はPの要素ではない；7は奇数）",
    s1e2c: "→ 偽（10は確かにPの要素であり「要素でない」わけではない）",
    s1e2d: "→ 真（3は確かにPの要素ではない）",

    s1e3q: "30人のクラスで、集合",
    s1e3q2: "＝サッカーが好きな生徒、集合",
    s1e3q3: "＝バスケットボールが好きな生徒。",
    s1e3q4: "および",
    s1e3q5: "求めよ：(a) 両方のスポーツが好きな要素、(b) 「Lane」が",
    s1e3q6: "または",
    s1e3q7: "(c)",
    s1e3q8: "の要素数はそれぞれ何人？",
    s1e3s1: "ステップ1 — AとBの両方にある要素:",
    s1e3memberA: "集合",
    s1e3memberB: "集合",
    s1e3both: "両方にある：",
    s1e3bothAns: "RiverとAsh",
    s1e3s2: "ステップ2 — 「Lane」の状況:",
    s1e3laneNot: "「Lane」は集合",
    s1e3laneMath: "\\text{Lane} \\notin A",
    s1e3s3: "ステップ3 — 要素数:",
    s1e3notation: "要素数の記法：",
    s1e3nA: "（Aに5つの要素）",
    s1e3nB: "（Bに4つの要素）",

    sub2: "第2節：集合の記法と表し方",
    s2p1: "集合は通常",
    s2p1b: "大文字",
    s2p2: "（例：",
    s2p3: "）で名前をつけ、要素は",
    s2p4: "波かっこ",
    s2p5: "で書きます。集合を表す",
    s2p6: "2つの主な方法",
    s2p7: "があります：",
    s2way1title: "① 言葉による表し方（記述法）",
    s2way1desc: "文を使って要素の条件を説明します。",
    s2way1ex: "例：",
    s2way1exText: "「5未満の自然数の集合」",
    s2way1means: "意味：",
    s2way2title: "② 列挙による表し方（外延法）",
    s2way2desc: "波かっこの中に要素を一つずつ書きます。",
    s2way2ex: "例：",
    s2way2note: "（順序は問わず、重複なし）",
    s2rulesTitle: "重要な書き方のルール：",
    s2rules: [
      "各要素は一度だけ書く（重複なし）",
      "要素はカンマで区切る",
      "要素の順序は集合に影響しない",
    ],
    s2rulesEnd: "は",
    s2tip: "💡 コツ：要素が非常に多いか無限の集合には、継続するパターンを表す省略記号（...）を使います。例：{2, 4, 6, 8, ...} はすべての正の偶数。",

    s2e1q: "次の集合を列挙法で表しなさい：",
    s2e1opts: ["アルファベットの母音の集合", "8未満の自然数の集合"],
    s2e1aTitle: "a. 母音：",
    s2e1aDesc: "記述：「アルファベットの母音の集合」",
    s2e1aRoster: "列挙法：",
    s2e1bTitle: "b. 8未満の自然数：",
    s2e1bDesc: "記述：「8未満の自然数の集合」",
    s2e1bRoster: "列挙法：",

    s2e2q1: "",
    s2e2q2: "集合",
    s2e2q3: "を言葉で表しなさい！次に",
    s2e2s1: "ステップ1 — パターンを探す:",
    s2e2s2: "ステップ2 — 記述を作る:",
    s2e2pattern: "パターン：3から15までの3の倍数",
    s2e2words: "言葉で：",
    s2e2wordsText: "「15以下の3の倍数の集合」",
    s2e2s3: "ステップ3 — 要素数を数える:",
    s2e2count: "5つの要素があるので",

    s2e3q1: "集合",
    s2e3q2: "は言葉で次のように定義されています：",
    s2e3q3: "「1から20の間の素数の集合」",
    s2e3q4: "集合",
    s2e3q5: "は10から20の間の偶数の集合（10と20は含まない）。",
    s2e3q6: "と",
    s2e3q7: "を列挙法で表し、両方の集合に共通する要素を求めなさい！",
    s2e3s1: "ステップ1 — 1から20の間の素数を列挙:",
    s2e3primeNote: "素数 = 1と自分自身でしか割り切れない数。",
    s2e3s2: "ステップ2 — 10から20の間の偶数を列挙（排他的）:",
    s2e3between: "10から20の間の数（排他的）：11, 12, 13, 14, 15, 16, 17, 18, 19",
    s2e3even: "偶数のもの：12, 14, 16, 18",
    s2e3s3: "ステップ3 — KとLの共通要素を求める:",
    s2e3kMember: "Kの要素：2, 3, 5, 7, 11, 13, 17, 19",
    s2e3lMember: "Lの要素：12, 14, 16, 18",
    s2e3ans: "共通要素なし！（KとLは互いに素）",
    s2e3ansNote: "2より大きい素数は常に奇数で、Lの要素はすべて偶数だから。",

    sub3: "第3節：等しい集合",
    s3def: "2つの集合が",
    s3defSame: "等しい",
    s3def2: "とは、書く順序に関わらず",
    s3def3: "まったく同じ要素",
    s3def4: "を持つ場合に限ります。使う記号は",
    s3defFormal: "📌 形式的な定義：",
    s3defFormalText: "のすべての要素が",
    s3defFormalText2: "の要素でもあり、",
    s3defFormalText3: "その逆も成り立つとき。",
    s3sameTitle: "✅ 等しい集合：",
    s3notSameTitle: "❌ 等しくない集合：",
    s3sameNote: "（要素は同じ、順序が違う）",
    s3notSameNote: "（3番目の要素が異なる）",
    s3tip: "💡 コツ：2つの集合は要素数が同じで、かつすべての要素が一致する場合に等しい。1つでも違えば等しくない！",

    s3e1q: "次の集合の組が等しいかどうか答えなさい：",
    s3e1a: "要素は同じで、順序が違います。",
    s3e1aConc: "✓",
    s3e1b: "3番目の要素が異なります。",
    s3e1bConc: "✗",
    s3e1andBoth: "はRにあってSにない。要素",
    s3e1andBoth2: "はSにあってRにない。",

    s3e2q1: "集合",
    s3e2q2: "は12の約数の集合。集合",
    s3e2q3: "",
    s3e2q4: "か？説明しなさい！",
    s3e2s1: "ステップ1 — 12のすべての約数を求める:",
    s3e2s2: "ステップ2 — MとNを比較:",
    s3e2ans: "すべての要素が一致するので",

    s3e3q1: "集合",
    s3e3q2: "は二乗が30未満となる自然数の集合。集合",
    s3e3q3: "",
    s3e3q4: "か？",
    s3e3s1: "ステップ1 — Xの要素を求める:",
    s3e3cond: "自然数",
    s3e3cond2: "で",
    s3e3s2: "ステップ2 — XとYを比較:",
    s3e3ans: "2つの集合は等しい！",

    sub4: "第4節：有限集合・空集合・無限集合",
    s4p1: "要素の",
    s4p1b: "個数に基づいて",
    s4p2: "集合は3種類に分けられます：",
    s4fin: "1️⃣ 有限集合",
    s4finDef: "要素の個数が有限で数え終わることができる集合。記法：",
    s4finEx: "（ある非負整数",
    s4empty: "2️⃣ 空集合",
    s4emptyDef: "要素が",
    s4emptyDefB: "まったくない",
    s4emptyDef2: "集合。",
    s4emptyDef3: "と書き、",
    s4emptyWarn: "⚠️ 注意：",
    s4emptyWarnText: "は空集合ではありません！要素が1つあります：数字の0。",
    s4inf: "3️⃣ 無限集合",
    s4infDef: "要素の個数が",
    s4infDefB: "無限である",
    s4infDef2: "集合。列挙するときは必ず",
    s4infDef3: "を使います。",
    s4tip: "💡 コツ：簡単な見分け方：最後まで数えられる → 有限集合。終わりがない → 無限集合。中身がない → 空集合！",

    s4e1q: "次の集合の種類（有限・空・無限）を分類しなさい：",
    s4e1opts: ["1週間の日の集合", "負の整数の集合", "5と6の間の自然数の集合"],
    s4e1a: "1週間の日：月、火、水、木、金、土、日 → 7日。",
    s4e1aType: "有限集合",
    s4e1b: "負の整数：... 終わりがない。",
    s4e1bType: "無限集合",
    s4e1c: "5と6の間の自然数 → 存在しない。",
    s4e1cType: "空集合",

    s4e2q1: "集合",
    s4e2q2: "は10から22の間の奇数の集合。集合",
    s4e2q3: "の要素・種類・",
    s4e2s1: "ステップ1 — 10から22の間の奇数を列挙:",
    s4e2between: "10から22の間の数：11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21",
    s4e2odd: "奇数：11, 13, 15, 17, 19, 21",
    s4e2s2: "ステップ2 — 種類と要素数を決める:",
    s4e2canCount: "集合Tの要素は数え終わることができます。",
    s4e2type: "種類：有限集合",

    s4e3q: "次の集合の定義について、種類（有限/空/無限）とその理由を答えなさい！",
    s4e3opts: ["二乗が", "に等しい整数の集合", "0より大きい7の倍数の集合", "1から50の間の素数の集合"],
    s4e3aTitle: "a. 二乗が -4 に等しい整数：",
    s4e3aText: "どんな数の二乗も常に ≥ 0 で、負にはなりません。",
    s4e3aType: "種類：空集合 →",
    s4e3bTitle: "b. 0より大きい7の倍数：",
    s4e3bText: "7の倍数には限りがありません（7, 14, 21, ... 際限なく続く）。",
    s4e3bType: "種類：無限集合",
    s4e3cTitle: "c. 1から50の間の素数：",
    s4e3cText: "上限（50）があるので、要素を数え終わることができます。",
    s4e3cType: "種類：有限集合",
  },
  "ms-MY": {
    title: "TAKRIF & KEAHLIAN SESUATU SET",
    breadcrumb: "Tingkatan 1 · Set · Matematik",
    back: "Kembali ke Set",
    easy: "Mudah", medium: "Sederhana", hard: "Sukar",
    summary: "📌 Ringkasan",
    problems: "📝 Soalan Latihan & Penyelesaian",
    solution: "PENYELESAIAN",
    example: "Contoh",
    step: "Langkah",

    introTitle: "Apakah Set? Mengapa Penting?",
    introP: "Bayangkan anda mengemas bilik dengan mengumpulkan barang: semua buku di rak, semua pakaian di almari, semua mainan dalam kotak. Tanpa sedar, anda baru sahaja membuat",
    introHimpunan: "set",
    introP2: "! Dalam matematik, konsep ini mempunyai peraturan yang lebih jelas dan sangat berguna dalam kehidupan harian.",
    introFact: "🚀 Tahukah Anda: Teori set mula dibangunkan oleh ahli matematik Jerman",
    introCantor: "Georg Cantor",
    introFactEnd: "pada tahun 1870-an. Beliau dianggap \"Bapa Teori Set Moden\"!",

    sub1: "Bahagian 1: Takrif Set",
    s1defTitle: "📌 Ringkasan",
    s1def: "ialah kumpulan objek yang mempunyai",
    s1def2: "takrif yang jelas dan tepat",
    s1def3: "supaya dapat ditentukan sama ada sesuatu objek tergolong dalam kumpulan itu atau tidak.",
    s1yes: "✅ Ini ialah Set:",
    s1no: "❌ Ini BUKAN Set:",
    s1yesList: ["Koleksi nombor perdana", "Koleksi huruf vokal", "Koleksi murid Tingkatan 1A", "Koleksi nombor genap positif"],
    s1noList: ["Koleksi murid pandai (subjektif!)", "Koleksi makanan sedap (tidak jelas)", "Koleksi orang tinggi (relatif)", "Koleksi warna cantik (tidak pasti)"],
    s1memberTitle: "Simbol Keahlian:",
    s1memberIn: "tergolong dalam",
    s1memberInText: "ialah ahli bagi",
    s1memberOut: "tidak tergolong dalam",
    s1memberOutText: "bukan ahli bagi",
    s1tip: "💡 Petua: Kunci set ialah \"kejelasan\". Tanya dahulu: \"Bolehkah kita tentukan dengan pasti sama ada objek ini tergolong?\" Jika ya → set. Jika bergantung pada pendapat → bukan set!",

    s1e1q: "Antara kumpulan berikut, yang manakah set?",
    s1e1opts: ["Koleksi nombor asli kurang daripada 6", "Koleksi selebriti yang cantik", "Koleksi warna pelangi", "Koleksi makanan yang sedap"],
    s1e1s1: "Langkah 1 — Semak kejelasan takrif setiap kumpulan:",
    s1e1aYes: "A — Set ✓:",
    s1e1aNo: "B — Bukan set ✗:",
    s1e1cYes: "C — Set ✓:",
    s1e1dNo: "D — Bukan set ✗:",
    s1e1aYesText: "Nombor asli kurang daripada 6 → pasti:",
    s1e1aNoText: "\"Cantik\" bersifat subjektif — setiap orang mempunyai pendapat berbeza.",
    s1e1cYesText: "Warna pelangi adalah pasti: merah, jingga, kuning, hijau, biru, nila, ungu.",
    s1e1dNoText: "\"Sedap\" sangat relatif dan subjektif.",
    s1e1ans: "Jawapan: A dan C ialah set.",

    s1e2q: "Diberi set",
    s1e2q2: "Tentukan sama ada setiap pernyataan benar atau palsu:",
    s1e2s1: "Langkah 1 — Kenal pasti ahli set P:",
    s1e2s1text: "Ahli",
    s1e2s1text2: "ialah",
    s1e2s1text3: "(nombor genap dari 2 hingga 10).",
    s1e2s2: "Langkah 2 — Semak setiap pernyataan:",
    s1e2a: "→ BENAR (4 ialah ahli P)",
    s1e2b: "→ PALSU (7 bukan ahli P; 7 ialah nombor ganjil)",
    s1e2c: "→ PALSU (10 sememangnya ahli P, bukan \"bukan ahli\")",
    s1e2d: "→ BENAR (3 sememangnya bukan ahli P)",

    s1e3q: "Dalam sebuah kelas 30 murid, set",
    s1e3q2: "= murid yang suka bola sepak, set",
    s1e3q3: "= murid yang suka bola keranjang. Diberi",
    s1e3q4: "dan",
    s1e3q5: "Cari: (a) ahli yang suka kedua-dua sukan, (b) sama ada 'Lane'",
    s1e3q6: "atau",
    s1e3q7: "(c) berapa ahli dalam",
    s1e3q8: "dan berapa dalam",
    s1e3s1: "Langkah 1 — Ahli dalam A dan B:",
    s1e3memberA: "Ahli",
    s1e3memberB: "Ahli",
    s1e3both: "Dalam kedua-duanya:",
    s1e3bothAns: "River dan Ash",
    s1e3s2: "Langkah 2 — Status 'Lane':",
    s1e3laneNot: "'Lane' tiada dalam senarai ahli",
    s1e3laneMath: "\\text{Lane} \notin A",
    s1e3s3: "Langkah 3 — Kira ahli:",
    s1e3notation: "Tatatanda kardinal:",
    s1e3nA: "(5 ahli dalam A)",
    s1e3nB: "(4 ahli dalam B)",

    sub2: "Bahagian 2: Tatatanda & Perwakilan Set",
    s2p1: "Set biasanya dinamakan dengan",
    s2p1b: "huruf besar",
    s2p2: "seperti",
    s2p3: "dan ahlinya ditulis menggunakan",
    s2p4: "tanda kurung kerinting",
    s2p5: ". Terdapat",
    s2p6: "dua cara utama",
    s2p7: "untuk mewakili set:",
    s2way1title: "① Secara Perkataan (Penerangan)",
    s2way1desc: "Menerangkan keahlian menggunakan ayat.",
    s2way1ex: "Contoh:",
    s2way1exText: "\"Set nombor asli kurang daripada 5\"",
    s2way1means: "Maksud:",
    s2way2title: "② Secara Penyenaraian (Roster)",
    s2way2desc: "Menyenaraikan semua ahli satu demi satu dalam tanda kurung kerinting.",
    s2way2ex: "Contoh:",
    s2way2note: "(tertib tidak penting, tiada pengulangan)",
    s2rulesTitle: "Peraturan Penulisan Penting:",
    s2rules: [
      "Setiap ahli ditulis sekali sahaja (tiada pengulangan)",
      "Ahli dipisahkan dengan koma",
      "Tertib ahli tidak menjejaskan set",
    ],
    s2rulesEnd: "sama dengan",
    s2tip: "💡 Petua: Untuk set yang mempunyai ahli sangat banyak atau tak terhingga, gunakan elipsis (...) untuk mewakili pola yang berterusan. Contoh: {2, 4, 6, 8, ...} bagi semua nombor genap positif.",

    s2e1q: "Nyatakan set berikut dengan penyenaraian:",
    s2e1opts: ["Set huruf vokal dalam abjad", "Set nombor asli kurang daripada 8"],
    s2e1aTitle: "a. Vokal:",
    s2e1aDesc: "Penerangan: \"Set huruf vokal dalam abjad\"",
    s2e1aRoster: "Secara penyenaraian:",
    s2e1bTitle: "b. Nombor asli kurang daripada 8:",
    s2e1bDesc: "Penerangan: \"Set nombor asli kurang daripada 8\"",
    s2e1bRoster: "Secara penyenaraian:",

    s2e2q1: "Diberi",
    s2e2q2: "Nyatakan set",
    s2e2q3: "dengan perkataan! Kemudian cari",
    s2e2s1: "Langkah 1 — Cari pola:",
    s2e2s2: "Langkah 2 — Rumuskan penerangan:",
    s2e2pattern: "Pola: gandaan 3 dari 3 hingga 15",
    s2e2words: "Dengan perkataan:",
    s2e2wordsText: "\"Set gandaan 3 yang kurang daripada atau sama dengan 15\"",
    s2e2s3: "Langkah 3 — Kira ahli:",
    s2e2count: "Terdapat 5 ahli, maka",

    s2e3q1: "Set",
    s2e3q2: "ditakrifkan dengan perkataan sebagai:",
    s2e3q3: "\"Set nombor perdana antara 1 dan 20\"",
    s2e3q4: "Set",
    s2e3q5: "ialah set nombor genap antara 10 dan 20 (tidak termasuk 10 dan 20). Nyatakan",
    s2e3q6: "dan",
    s2e3q7: "dengan penyenaraian, kemudian cari ahli yang terdapat dalam kedua-dua set!",
    s2e3s1: "Langkah 1 — Senaraikan nombor perdana antara 1 dan 20:",
    s2e3primeNote: "Perdana = hanya boleh dibahagi dengan 1 dan dirinya sendiri.",
    s2e3s2: "Langkah 2 — Senaraikan nombor genap antara 10 dan 20 (tidak termasuk):",
    s2e3between: "Nombor antara 10 dan 20 (tidak termasuk): 11, 12, 13, 14, 15, 16, 17, 18, 19",
    s2e3even: "Yang genap: 12, 14, 16, 18",
    s2e3s3: "Langkah 3 — Cari ahli dalam K dan L:",
    s2e3kMember: "Ahli K: 2, 3, 5, 7, 11, 13, 17, 19",
    s2e3lMember: "Ahli L: 12, 14, 16, 18",
    s2e3ans: "Tiada ahli sepunya! (Set K dan L ialah set saling lenyap)",
    s2e3ansNote: "Kerana nombor perdana > 2 sentiasa ganjil, manakala semua ahli L ialah nombor genap.",

    sub3: "Bahagian 3: Set Sama",
    s3def: "Dua set dipanggil",
    s3defSame: "sama",
    s3def2: "jika dan hanya jika kedua-duanya mempunyai",
    s3def3: "ahli yang tepat sama",
    s3def4: "tanpa mengira tertib. Simbol yang digunakan ialah",
    s3defFormal: "📌 Takrif Formal:",
    s3defFormalText: "jika setiap ahli",
    s3defFormalText2: "juga ahli",
    s3defFormalText3: "dan sebaliknya.",
    s3sameTitle: "✅ Set SAMA:",
    s3notSameTitle: "❌ Set TIDAK SAMA:",
    s3sameNote: "(ahli sama, tertib berbeza)",
    s3notSameNote: "(ahli ke-3 berbeza)",
    s3tip: "💡 Petua: Dua set sama jika bilangan ahlinya sama DAN setiap ahli adalah serupa. Jika satu pun berbeza, set itu tidak sama!",

    s3e1q: "Tentukan sama ada setiap pasangan set sama atau tidak:",
    s3e1a: "Ahlinya serupa, tertib berbeza.",
    s3e1aConc: "✓",
    s3e1b: "Ahli ke-3 berbeza.",
    s3e1bConc: "✗",
    s3e1andBoth: "ada dalam R tetapi tiada dalam S. Ahli",
    s3e1andBoth2: "ada dalam S tetapi tiada dalam R.",

    s3e2q1: "Set",
    s3e2q2: "ialah set faktor bagi 12. Set",
    s3e2q3: "Adakah",
    s3e2q4: "? Jelaskan!",
    s3e2s1: "Langkah 1 — Cari semua faktor bagi 12:",
    s3e2s2: "Langkah 2 — Bandingkan M dan N:",
    s3e2ans: "Semua ahli serupa, maka",

    s3e3q1: "Set",
    s3e3q2: "ialah set nombor asli yang kuasa duanya kurang daripada 30. Set",
    s3e3q3: "Adakah",
    s3e3q4: "?",
    s3e3s1: "Langkah 1 — Tentukan ahli X:",
    s3e3cond: "Cari nombor asli",
    s3e3cond2: "supaya",
    s3e3s2: "Langkah 2 — Bandingkan X dan Y:",
    s3e3ans: "Kedua-dua set adalah sama!",

    sub4: "Bahagian 4: Set Terhingga, Set Kosong & Set Tak Terhingga",
    s4p1: "Berdasarkan",
    s4p1b: "bilangan ahli",
    s4p2: "set dibahagikan kepada tiga jenis:",
    s4fin: "1️⃣ Set Terhingga",
    s4finDef: "Set dengan bilangan ahli yang tertentu dan boleh dikira. Tatatanda:",
    s4finEx: "bagi suatu integer bukan negatif",
    s4empty: "2️⃣ Set Kosong",
    s4emptyDef: "Set yang",
    s4emptyDefB: "langsung tiada ahli",
    s4emptyDef2: ". Ditulis",
    s4emptyDef3: "dan",
    s4emptyWarn: "⚠️ Amaran:",
    s4emptyWarnText: "BUKAN set kosong! Ia mempunyai satu ahli: nombor 0.",
    s4inf: "3️⃣ Set Tak Terhingga",
    s4infDef: "Set yang",
    s4infDefB: "bilangan ahli yang tidak terhad",
    s4infDef2: ". Sentiasa menggunakan",
    s4infDef3: "apabila disenaraikan.",
    s4tip: "💡 Petua: Cara mudah membezakan: jika boleh dikira sampai habis → terhingga. Jika berterusan selama-lamanya → tak terhingga. Jika langsung tiada isi → kosong!",

    s4e1q: "Kelaskan setiap set (terhingga, kosong, atau tak terhingga):",
    s4e1opts: ["Set hari dalam seminggu", "Set integer negatif", "Set nombor asli antara 5 dan 6"],
    s4e1a: "Hari dalam seminggu: Isn, Sel, Rab, Kha, Jum, Sab, Ahd → 7 hari.",
    s4e1aType: "Terhingga",
    s4e1b: "Integer negatif: ... berterusan selama-lamanya.",
    s4e1bType: "Tak terhingga",
    s4e1c: "Nombor asli antara 5 dan 6 → tiada.",
    s4e1cType: "Set Kosong",

    s4e2q1: "Set",
    s4e2q2: "ialah set nombor ganjil antara 10 dan 22. Cari ahli",
    s4e2q3: ", jenisnya, dan nilai",
    s4e2s1: "Langkah 1 — Senaraikan nombor ganjil antara 10 dan 22:",
    s4e2between: "Nombor antara 10 dan 22: 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21",
    s4e2odd: "Yang ganjil: 11, 13, 15, 17, 19, 21",
    s4e2s2: "Langkah 2 — Tentukan jenis dan bilangan:",
    s4e2canCount: "Set T mempunyai bilangan ahli yang boleh dikira dan terhingga.",
    s4e2type: "Jenis: Set Terhingga",

    s4e3q: "Bagi setiap takrif set di bawah, tentukan jenisnya (terhingga/kosong/tak terhingga) dan beri sebabnya!",
    s4e3opts: ["Set integer yang kuasa duanya bersamaan", "Set gandaan 7 yang lebih besar daripada 0", "Set nombor perdana antara 1 dan 50"],
    s4e3aTitle: "a. Integer yang kuasa duanya = -4:",
    s4e3aText: "Kuasa dua sebarang nombor sentiasa ≥ 0, tidak pernah negatif. Tiada integer yang memenuhi",
    s4e3aType: "Jenis: Set Kosong →",
    s4e3bTitle: "b. Gandaan 7 yang lebih besar daripada 0:",
    s4e3bText: "Gandaan 7 tidak terhad (7, 14, 21, ... berterusan tanpa penghujung).",
    s4e3bType: "Jenis: Set Tak Terhingga",
    s4e3cTitle: "c. Nombor perdana antara 1 dan 50:",
    s4e3cText: "Terdapat had atas (50), maka ahlinya boleh dikira sepenuhnya.",
    s4e3cType: "Jenis: Set Terhingga",
  },
  "zh-CN": {
    title: "集合的定义与元素",
    breadcrumb: "七年级 · 集合 · 数学",
    back: "返回集合",
    easy: "简单", medium: "中等", hard: "困难",
    summary: "📌 要点",
    problems: "📝 练习题与解答",
    solution: "解答",
    example: "例题",
    step: "步骤",

    introTitle: "什么是集合？为什么重要？",
    introP: "想象你在整理房间，把东西分类：书架上所有的书，衣柜里所有的衣服，盒子里所有的玩具。你不知不觉就创造了",
    introHimpunan: "集合",
    introP2: "！在数学中，这个概念有更清晰的规则，在日常生活中非常有用。",
    introFact: "🚀 趣闻：集合论由德国数学家",
    introCantor: "格奥尔格·康托尔",
    introFactEnd: "在19世纪70年代创立。他被称为“现代集合论之父”！",

    sub1: "第1节：集合的定义",
    s1defTitle: "📌 要点",
    s1def: "是具有",
    s1def2: "明确且精确定义",
    s1def3: "的一组对象，使得能够判断任何一个对象是否属于这个组。",
    s1yes: "✅ 这是集合：",
    s1no: "❌ 这不是集合：",
    s1yesList: ["质数的全体", "元音字母的全体", "七年级A班学生的全体", "正偶数的全体"],
    s1noList: ["聪明学生的全体（主观的！）", "好吃的食物的全体（不明确）", "高个子的人的全体（相对的）", "漂亮的颜色的全体（不确定）"],
    s1memberTitle: "属于关系的符号：",
    s1memberIn: "属于",
    s1memberInText: "是……的元素",
    s1memberOut: "不属于",
    s1memberOutText: "不是……的元素",
    s1tip: "💡 小贴士：集合的关键是“确定性”。先问：“我们能明确判断这个对象是否属于它吗？”如果能 → 是集合。如果取决于个人看法 → 不是集合！",

    s1e1q: "下列哪一组是集合？",
    s1e1opts: ["小于6的自然数的全体", "漂亮的明星的全体", "彩虹的颜色的全体", "美味的食物的全体"],
    s1e1s1: "第1步——检查每一组定义是否明确：",
    s1e1aYes: "A — 是集合 ✓：",
    s1e1aNo: "B — 不是集合 ✗：",
    s1e1cYes: "C — 是集合 ✓：",
    s1e1dNo: "D — 不是集合 ✗：",
    s1e1aYesText: "小于6的自然数 → 确定：",
    s1e1aNoText: "“漂亮”是主观的——每个人看法不同。",
    s1e1cYesText: "彩虹的颜色是确定的：红、橙、黄、绿、蓝、靛、紫。",
    s1e1dNoText: "“美味”非常相对且主观。",
    s1e1ans: "答案：A和C是集合。",

    s1e2q: "已知集合",
    s1e2q2: "判断每个说法是对还是错：",
    s1e2s1: "第1步——找出集合P的元素：",
    s1e2s1text: "的元素",
    s1e2s1text2: "即",
    s1e2s1text3: "（2到10的偶数）。",
    s1e2s2: "第2步——检查每个说法：",
    s1e2a: "→ 对（4是P的元素）",
    s1e2b: "→ 错（7不是P的元素；7是奇数）",
    s1e2c: "→ 错（10确实是P的元素，并非“不是元素”）",
    s1e2d: "→ 对（3确实不是P的元素）",

    s1e3q: "某班有30名学生，集合",
    s1e3q2: "= 喜欢足球的学生，集合",
    s1e3q3: "= 喜欢篮球的学生。已知",
    s1e3q4: "和",
    s1e3q5: "求：(a) 两种运动都喜欢的成员，(b) “Lane”是否",
    s1e3q6: "或",
    s1e3q7: "(c) 集合",
    s1e3q8: "的成员数，以及集合",
    s1e3s1: "第1步——同属A和B的成员：",
    s1e3memberA: "的元素",
    s1e3memberB: "的元素",
    s1e3both: "同属两者：",
    s1e3bothAns: "River 和 Ash",
    s1e3s2: "第2步——“Lane”的情况：",
    s1e3laneNot: "“Lane”不在成员名单中",
    s1e3laneMath: "\\text{Lane} \notin A",
    s1e3s3: "第3步——数成员：",
    s1e3notation: "基数记号：",
    s1e3nA: "（A中有5个成员）",
    s1e3nB: "（B中有4个成员）",

    sub2: "第2节：集合的记号与表示",
    s2p1: "集合通常用",
    s2p1b: "大写字母",
    s2p2: "如",
    s2p3: "命名，其元素写在",
    s2p4: "花括号",
    s2p5: "内。表示集合有",
    s2p6: "两种主要方法",
    s2p7: "：",
    s2way1title: "① 描述法（用文字）",
    s2way1desc: "用一句话描述元素。",
    s2way1ex: "例如：",
    s2way1exText: "“小于5的自然数的集合”",
    s2way1means: "含义：",
    s2way2title: "② 列举法",
    s2way2desc: "在花括号内逐个列出所有元素。",
    s2way2ex: "例如：",
    s2way2note: "（顺序无关，不重复）",
    s2rulesTitle: "书写的重要规则：",
    s2rules: [
      "每个元素只写一次（不重复）",
      "元素之间用逗号隔开",
      "元素的顺序不影响集合",
    ],
    s2rulesEnd: "等同于",
    s2tip: "💡 小贴士：对于元素很多或无限多的集合，用省略号（...）表示继续的规律。例如：{2, 4, 6, 8, ...} 表示所有正偶数。",

    s2e1q: "用列举法表示下列集合：",
    s2e1opts: ["字母表中元音字母的集合", "小于8的自然数的集合"],
    s2e1aTitle: "a. 元音字母：",
    s2e1aDesc: "描述：“字母表中元音字母的集合”",
    s2e1aRoster: "列举法：",
    s2e1bTitle: "b. 小于8的自然数：",
    s2e1bDesc: "描述：“小于8的自然数的集合”",
    s2e1bRoster: "列举法：",

    s2e2q1: "已知",
    s2e2q2: "用文字表示集合",
    s2e2q3: "！然后求",
    s2e2s1: "第1步——找规律：",
    s2e2s2: "第2步——写出描述：",
    s2e2pattern: "规律：3到15的3的倍数",
    s2e2words: "用文字：",
    s2e2wordsText: "“不大于15的3的倍数的集合”",
    s2e2s3: "第3步——数元素个数：",
    s2e2count: "共有5个元素，所以",

    s2e3q1: "集合",
    s2e3q2: "用文字定义为：",
    s2e3q3: "“1到20之间的质数的集合”",
    s2e3q4: "集合",
    s2e3q5: "是10到20之间（不含10和20）的偶数的集合。用列举法表示",
    s2e3q6: "和",
    s2e3q7: "，然后求同属两个集合的元素！",
    s2e3s1: "第1步——列出1到20之间的质数：",
    s2e3primeNote: "质数 = 只能被1和它本身整除。",
    s2e3s2: "第2步——列出10到20之间（不含）的偶数：",
    s2e3between: "10到20之间（不含）的数：11, 12, 13, 14, 15, 16, 17, 18, 19",
    s2e3even: "其中偶数：12, 14, 16, 18",
    s2e3s3: "第3步——求同属K和L的元素：",
    s2e3kMember: "K的元素：2, 3, 5, 7, 11, 13, 17, 19",
    s2e3lMember: "L的元素：12, 14, 16, 18",
    s2e3ans: "没有公共元素！（集合K和L互不相交）",
    s2e3ansNote: "因为大于2的质数总是奇数，而L的所有元素都是偶数。",

    sub3: "第3节：相等集合",
    s3def: "两个集合称为",
    s3defSame: "相等",
    s3def2: "当且仅当它们",
    s3def3: "元素完全相同",
    s3def4: "，与顺序无关。所用符号是",
    s3defFormal: "📌 正式定义：",
    s3defFormalText: "如果",
    s3defFormalText2: "的每个元素也是",
    s3defFormalText3: "的元素，反之亦然。",
    s3sameTitle: "✅ 相等的集合：",
    s3notSameTitle: "❌ 不相等的集合：",
    s3sameNote: "（元素相同，顺序不同）",
    s3notSameNote: "（第3个元素不同）",
    s3tip: "💡 小贴士：两个集合相等，需要元素个数相同且每个元素都一样。只要有一个不同，集合就不相等！",

    s3e1q: "判断每一对集合是否相等：",
    s3e1a: "元素相同，只是顺序不同。",
    s3e1aConc: "✓",
    s3e1b: "第3个元素不同。",
    s3e1bConc: "✗",
    s3e1andBoth: "在R中但不在S中。元素",
    s3e1andBoth2: "在S中但不在R中。",

    s3e2q1: "集合",
    s3e2q2: "是12的因数的集合。集合",
    s3e2q3: "是否",
    s3e2q4: "？请说明！",
    s3e2s1: "第1步——求12的所有因数：",
    s3e2s2: "第2步——比较M和N：",
    s3e2ans: "所有元素都相同，所以",

    s3e3q1: "集合",
    s3e3q2: "是平方小于30的自然数的集合。集合",
    s3e3q3: "是否",
    s3e3q4: "?",
    s3e3s1: "第1步——确定X的元素：",
    s3e3cond: "求自然数",
    s3e3cond2: "使得",
    s3e3s2: "第2步——比较X和Y：",
    s3e3ans: "两个集合相等！",

    sub4: "第4节：有限集、空集与无限集",
    s4p1: "根据",
    s4p1b: "元素的个数",
    s4p2: "，集合分为三类：",
    s4fin: "1️⃣ 有限集",
    s4finDef: "元素个数确定且可数的集合。记号：",
    s4finEx: "某个非负整数",
    s4empty: "2️⃣ 空集",
    s4emptyDef: "",
    s4emptyDefB: "完全没有元素",
    s4emptyDef2: "的集合。记作",
    s4emptyDef3: "和",
    s4emptyWarn: "⚠️ 注意：",
    s4emptyWarnText: "不是空集！它有一个元素：数0。",
    s4inf: "3️⃣ 无限集",
    s4infDef: "",
    s4infDefB: "元素个数没有限制",
    s4infDef2: "。列举时总用",
    s4infDef3: "表示。",
    s4tip: "💡 小贴士：简单区分：能数到头 → 有限集。无休止地延续 → 无限集。里面什么都没有 → 空集！",

    s4e1q: "判断每个集合是有限集、空集还是无限集：",
    s4e1opts: ["一周中的天数的集合", "负整数的集合", "5和6之间的自然数的集合"],
    s4e1a: "一周的天数：周一、周二、周三、周四、周五、周六、周日 → 7天。",
    s4e1aType: "有限集",
    s4e1b: "负整数：……无休止地延续。",
    s4e1bType: "无限集",
    s4e1c: "5和6之间的自然数 → 不存在。",
    s4e1cType: "空集",

    s4e2q1: "集合",
    s4e2q2: "是10到22之间的奇数的集合。求",
    s4e2q3: "的元素、类型以及基数",
    s4e2s1: "第1步——列出10到22之间的奇数：",
    s4e2between: "10到22之间的数：11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21",
    s4e2odd: "其中奇数：11, 13, 15, 17, 19, 21",
    s4e2s2: "第2步——确定类型和个数：",
    s4e2canCount: "集合T的元素个数有限且可数。",
    s4e2type: "类型：有限集",

    s4e3q: "对下面每个集合的定义，判断其类型（有限/空/无限）并说明理由！",
    s4e3opts: ["平方等于以下数值的整数的集合：", "大于0的7的倍数的集合", "1到50之间的质数的集合"],
    s4e3aTitle: "a. 平方 = -4 的整数：",
    s4e3aText: "任何数的平方总是 ≥ 0，不会是负数。没有整数满足",
    s4e3aType: "类型：空集 →",
    s4e3bTitle: "b. 大于0的7的倍数：",
    s4e3bText: "7的倍数没有限制（7, 14, 21, ……无休止地延续）。",
    s4e3bType: "类型：无限集",
    s4e3cTitle: "c. 1到50之间的质数：",
    s4e3cText: "存在上界（50），所以元素可以完全数清。",
    s4e3cType: "类型：有限集",
  },
  "ru": {
    title: "ПОНЯТИЕ МНОЖЕСТВА И ПРИНАДЛЕЖНОСТЬ ЕГО ЭЛЕМЕНТОВ",
    breadcrumb: "7 класс · Множества · Математика",
    back: "Назад к множествам",
    easy: "Легко", medium: "Средне", hard: "Сложно",
    summary: "📌 Кратко",
    problems: "📝 Задачи для практики и решения",
    solution: "РЕШЕНИЕ",
    example: "Пример",
    step: "Шаг",

    introTitle: "Что такое множество? Зачем оно нужно?",
    introP: "Представьте, что вы убираете в комнате и раскладываете вещи по группам: все книги на полке, вся одежда в шкафу, все игрушки в коробке. Сами того не замечая, вы создали",
    introHimpunan: "множества",
    introP2: "! В математике у этого понятия более чёткие правила, и оно очень полезно в повседневной жизни.",
    introFact: "🚀 Интересный факт: теорию множеств создал в 1870-х годах немецкий математик",
    introCantor: "Георг Кантор",
    introFactEnd: ". Его считают «отцом современной теории множеств»!",

    sub1: "Раздел 1: Определение множества",
    s1defTitle: "📌 Кратко",
    s1def: "— это совокупность объектов, имеющая",
    s1def2: "чёткое и точное определение",
    s1def3: "так, что для любого объекта можно определить, принадлежит он этой группе или нет.",
    s1yes: "✅ Это множество:",
    s1no: "❌ Это НЕ множество:",
    s1yesList: ["Совокупность простых чисел", "Совокупность гласных букв", "Совокупность учеников 7 «А»", "Совокупность положительных чётных чисел"],
    s1noList: ["Совокупность умных учеников (субъективно!)", "Совокупность вкусных блюд (нечётко)", "Совокупность высоких людей (относительно)", "Совокупность красивых цветов (неопределённо)"],
    s1memberTitle: "Символы принадлежности:",
    s1memberIn: "принадлежит",
    s1memberInText: "является элементом",
    s1memberOut: "не принадлежит",
    s1memberOutText: "не является элементом",
    s1tip: "💡 Совет: ключ к множеству — «чёткость». Сначала спросите: «Можем ли мы точно сказать, принадлежит ли объект?» Если да → множество. Если зависит от мнения → не множество!",

    s1e1q: "Какая из следующих групп является множеством?",
    s1e1opts: ["Совокупность натуральных чисел меньше 6", "Совокупность красивых знаменитостей", "Совокупность цветов радуги", "Совокупность вкусных блюд"],
    s1e1s1: "Шаг 1 — Проверяем чёткость определения каждой группы:",
    s1e1aYes: "A — множество ✓:",
    s1e1aNo: "B — не множество ✗:",
    s1e1cYes: "C — множество ✓:",
    s1e1dNo: "D — не множество ✗:",
    s1e1aYesText: "Натуральные числа меньше 6 → определённо:",
    s1e1aNoText: "«Красивый» — субъективно, у каждого своё мнение.",
    s1e1cYesText: "Цвета радуги определённы: красный, оранжевый, жёлтый, зелёный, голубой, синий, фиолетовый.",
    s1e1dNoText: "«Вкусный» очень относительно и субъективно.",
    s1e1ans: "Ответ: A и C — множества.",

    s1e2q: "Дано множество",
    s1e2q2: "Определите, верно или неверно каждое утверждение:",
    s1e2s1: "Шаг 1 — Определяем элементы множества P:",
    s1e2s1text: "Элементы",
    s1e2s1text2: "— это",
    s1e2s1text3: "(чётные числа от 2 до 10).",
    s1e2s2: "Шаг 2 — Проверяем каждое утверждение:",
    s1e2a: "→ ВЕРНО (4 — элемент P)",
    s1e2b: "→ НЕВЕРНО (7 не элемент P; 7 нечётное)",
    s1e2c: "→ НЕВЕРНО (10 действительно элемент P, а не «не элемент»)",
    s1e2d: "→ ВЕРНО (3 действительно не элемент P)",

    s1e3q: "В классе 30 учеников, множество",
    s1e3q2: "= ученики, любящие футбол, множество",
    s1e3q3: "= ученики, любящие баскетбол. Дано",
    s1e3q4: "и",
    s1e3q5: "Найдите: (а) элементы, любящие оба вида спорта, (б) входит ли «Lane»",
    s1e3q6: "или",
    s1e3q7: "(в) сколько элементов в",
    s1e3q8: "и сколько в",
    s1e3s1: "Шаг 1 — Элементы, входящие и в A, и в B:",
    s1e3memberA: "Элементы",
    s1e3memberB: "Элементы",
    s1e3both: "В обоих:",
    s1e3bothAns: "River и Ash",
    s1e3s2: "Шаг 2 — Статус «Lane»:",
    s1e3laneNot: "«Lane» нет в списке элементов",
    s1e3laneMath: "\\text{Lane} \notin A",
    s1e3s3: "Шаг 3 — Считаем элементы:",
    s1e3notation: "Обозначение мощности:",
    s1e3nA: "(5 элементов в A)",
    s1e3nB: "(4 элемента в B)",

    sub2: "Раздел 2: Запись и способы задания множества",
    s2p1: "Множества обычно обозначают",
    s2p1b: "заглавными буквами",
    s2p2: "например",
    s2p3: "а их элементы записывают в",
    s2p4: "фигурных скобках",
    s2p5: ". Есть",
    s2p6: "два основных способа",
    s2p7: "задать множество:",
    s2way1title: "① Словами (описание)",
    s2way1desc: "Описывает принадлежность предложением.",
    s2way1ex: "Например:",
    s2way1exText: "«Множество натуральных чисел меньше 5»",
    s2way1means: "Значит:",
    s2way2title: "② Перечислением",
    s2way2desc: "Перечисляет все элементы по одному в фигурных скобках.",
    s2way2ex: "Например:",
    s2way2note: "(порядок не важен, повторов нет)",
    s2rulesTitle: "Важные правила записи:",
    s2rules: [
      "Каждый элемент записывается только один раз (без повторов)",
      "Элементы разделяются запятыми",
      "Порядок элементов не влияет на множество",
    ],
    s2rulesEnd: "равно",
    s2tip: "💡 Совет: для множеств с очень большим или бесконечным числом элементов используйте многоточие (...) для продолжающейся закономерности. Пример: {2, 4, 6, 8, ...} для всех положительных чётных чисел.",

    s2e1q: "Задайте следующие множества перечислением:",
    s2e1opts: ["Множество гласных букв алфавита", "Множество натуральных чисел меньше 8"],
    s2e1aTitle: "а. Гласные:",
    s2e1aDesc: "Описание: «Множество гласных букв алфавита»",
    s2e1aRoster: "Перечислением:",
    s2e1bTitle: "б. Натуральные числа меньше 8:",
    s2e1bDesc: "Описание: «Множество натуральных чисел меньше 8»",
    s2e1bRoster: "Перечислением:",

    s2e2q1: "Дано",
    s2e2q2: "Задайте множество",
    s2e2q3: "словами! Затем найдите",
    s2e2s1: "Шаг 1 — Находим закономерность:",
    s2e2s2: "Шаг 2 — Формулируем описание:",
    s2e2pattern: "Закономерность: числа, кратные 3, от 3 до 15",
    s2e2words: "Словами:",
    s2e2wordsText: "«Множество чисел, кратных 3, не больше 15»",
    s2e2s3: "Шаг 3 — Считаем элементы:",
    s2e2count: "Всего 5 элементов, значит",

    s2e3q1: "Множество",
    s2e3q2: "задаётся словами как:",
    s2e3q3: "«Множество простых чисел между 1 и 20»",
    s2e3q4: "Множество",
    s2e3q5: "— это множество чётных чисел между 10 и 20 (не включая 10 и 20). Задайте",
    s2e3q6: "и",
    s2e3q7: "перечислением, затем найдите элементы, входящие в оба множества!",
    s2e3s1: "Шаг 1 — Выписываем простые числа между 1 и 20:",
    s2e3primeNote: "Простое число делится только на 1 и на себя.",
    s2e3s2: "Шаг 2 — Выписываем чётные числа между 10 и 20 (не включая):",
    s2e3between: "Числа между 10 и 20 (не включая): 11, 12, 13, 14, 15, 16, 17, 18, 19",
    s2e3even: "Чётные: 12, 14, 16, 18",
    s2e3s3: "Шаг 3 — Находим элементы, входящие и в K, и в L:",
    s2e3kMember: "Элементы K: 2, 3, 5, 7, 11, 13, 17, 19",
    s2e3lMember: "Элементы L: 12, 14, 16, 18",
    s2e3ans: "Общих элементов нет! (Множества K и L не пересекаются)",
    s2e3ansNote: "Потому что простые числа > 2 всегда нечётные, а все элементы L чётные.",

    sub3: "Раздел 3: Равные множества",
    s3def: "Два множества называются",
    s3defSame: "равными",
    s3def2: "тогда и только тогда, когда у них",
    s3def3: "в точности одни и те же элементы",
    s3def4: "независимо от порядка. Используется символ",
    s3defFormal: "📌 Формальное определение:",
    s3defFormalText: "если каждый элемент",
    s3defFormalText2: "является также элементом",
    s3defFormalText3: "и наоборот.",
    s3sameTitle: "✅ РАВНЫЕ множества:",
    s3notSameTitle: "❌ НЕ РАВНЫЕ множества:",
    s3sameNote: "(те же элементы, другой порядок)",
    s3notSameNote: "(3-й элемент отличается)",
    s3tip: "💡 Совет: два множества равны, если число элементов одинаково И каждый элемент совпадает. Если хоть один отличается, множества не равны!",

    s3e1q: "Определите, равны ли множества в каждой паре:",
    s3e1a: "Элементы одинаковы, порядок разный.",
    s3e1aConc: "✓",
    s3e1b: "3-й элемент отличается.",
    s3e1bConc: "✗",
    s3e1andBoth: "есть в R, но нет в S. Элемент",
    s3e1andBoth2: "есть в S, но нет в R.",

    s3e2q1: "Множество",
    s3e2q2: "— множество делителей числа 12. Множество",
    s3e2q3: "Верно ли, что",
    s3e2q4: "? Объясните!",
    s3e2s1: "Шаг 1 — Находим все делители числа 12:",
    s3e2s2: "Шаг 2 — Сравниваем M и N:",
    s3e2ans: "Все элементы одинаковы, значит",

    s3e3q1: "Множество",
    s3e3q2: "— множество натуральных чисел, квадрат которых меньше 30. Множество",
    s3e3q3: "Верно ли, что",
    s3e3q4: "?",
    s3e3s1: "Шаг 1 — Определяем элементы X:",
    s3e3cond: "Найдите натуральные числа",
    s3e3cond2: "такие, что",
    s3e3s2: "Шаг 2 — Сравниваем X и Y:",
    s3e3ans: "Оба множества равны!",

    sub4: "Раздел 4: Конечные, пустые и бесконечные множества",
    s4p1: "По",
    s4p1b: "числу элементов",
    s4p2: "множества делятся на три вида:",
    s4fin: "1️⃣ Конечное множество",
    s4finDef: "Множество с определённым, поддающимся подсчёту числом элементов. Запись:",
    s4finEx: "для некоторого неотрицательного целого",
    s4empty: "2️⃣ Пустое множество",
    s4emptyDef: "Множество, в котором",
    s4emptyDefB: "совсем нет элементов",
    s4emptyDef2: "",
    s4emptyDef3: "и",
    s4emptyWarn: "⚠️ Внимание:",
    s4emptyWarnText: ". Записывается",
    s4inf: "НЕ является пустым множеством! В нём один элемент — число 0.",
    s4infDef: "Множество, в котором",
    s4infDefB: "3️⃣ Бесконечное множество",
    s4infDef2: "неограниченное число элементов",
    s4infDef3: ". При перечислении всегда используется",
    s4tip: "💡 Совет: простой способ: если можно досчитать до конца → конечное. Если тянется бесконечно → бесконечное. Если внутри ничего нет → пустое!",

    s4e1q: "Определите вид каждого множества (конечное, пустое или бесконечное):",
    s4e1opts: ["Множество дней недели", "Множество отрицательных целых чисел", "Множество натуральных чисел между 5 и 6"],
    s4e1a: "Дни недели: Пн, Вт, Ср, Чт, Пт, Сб, Вс → 7 дней.",
    s4e1aType: "Конечное",
    s4e1b: "Отрицательные целые числа: ... тянутся бесконечно.",
    s4e1bType: "Бесконечное",
    s4e1c: "Натуральных чисел между 5 и 6 → нет.",
    s4e1cType: "Пустое множество",

    s4e2q1: "Множество",
    s4e2q2: "— множество нечётных чисел между 10 и 22. Найдите элементы",
    s4e2q3: ", вид и значение",
    s4e2s1: "Шаг 1 — Выписываем нечётные числа между 10 и 22:",
    s4e2between: "Числа между 10 и 22: 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21",
    s4e2odd: "Нечётные: 11, 13, 15, 17, 19, 21",
    s4e2s2: "Шаг 2 — Определяем вид и число элементов:",
    s4e2canCount: "У множества T конечное, поддающееся подсчёту число элементов.",
    s4e2type: "Вид: конечное множество",

    s4e3q: "Для каждого определения множества ниже определите его вид (конечное/пустое/бесконечное) и обоснуйте!",
    s4e3opts: ["Множество целых чисел, квадрат которых равен", "Множество положительных чисел, кратных 7", "Множество простых чисел между 1 и 50"],
    s4e3aTitle: "а. Целые числа с квадратом = -4:",
    s4e3aText: "Квадрат любого числа всегда ≥ 0, никогда не отрицателен. Ни одно целое число не удовлетворяет",
    s4e3aType: "Вид: пустое множество →",
    s4e3bTitle: "б. Положительные числа, кратные 7:",
    s4e3bText: "Чисел, кратных 7, неограниченно много (7, 14, 21, ... без конца).",
    s4e3bType: "Вид: бесконечное множество",
    s4e3cTitle: "в. Простые числа между 1 и 50:",
    s4e3cText: "Есть верхняя граница (50), поэтому элементы можно полностью сосчитать.",
    s4e3cType: "Вид: конечное множество",
  },
};

const PengertianKeanggotaanPage = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const lang = language as "id" | "en" | "ja";
  const t = pickLang(translations, lang);

  const [expandedSections, setExpandedSections] = useState<string[]>([
    "intro", "pengertian", "notasi", "kesamaan", "jenis",
  ]);

  const toggleSection = (section: string) => {
    playPopSound();
    setExpandedSections((prev) =>
      prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]
    );
  };

  const SectionToggle = ({ id, icon, label, iconColor }: { id: string; icon: React.ReactNode; label: string; iconColor: string }) => (
    <button onClick={() => toggleSection(id)} className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer">
      <div className="flex items-center gap-3">
        <span className={iconColor}>{icon}</span>
        <span className="font-body font-semibold text-white">{label}</span>
      </div>
      {true ? <ChevronUp className="w-5 h-5 text-primary" /> : <ChevronDown className="w-5 h-5 text-primary" />}
    </button>
  );

  const easyBadge   = <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded">{t.easy}</span>;
  const mediumBadge = <span className="bg-yellow-500/20 text-yellow-400 text-xs font-bold px-2 py-1 rounded">{t.medium}</span>;
  const hardBadge   = <span className="bg-red-500/20 text-red-400 text-xs font-bold px-2 py-1 rounded">{t.hard}</span>;

  // Set A and B members (same names all 3 languages)
  const setALatex = "A = \\{\\text{Kai, River, Rowan, Skyler, Ash}\\}";
  const setBLatex = "B = \\{\\text{River, Ash, Finley, Eden}\\}";

  return (
    <div className="relative min-h-screen flex flex-col items-center gradient-space overflow-hidden">
      <Starfield />
      <PageNavigation />
      <div className="relative z-10 max-w-3xl w-full px-4 py-10">
        <BookOpen className="w-10 h-10 text-primary mx-auto mb-3" />
        <h1 className="font-display text-xl md:text-2xl font-bold text-primary text-glow-cyan mb-2 text-center">
          {t.title}
        </h1>
        <p className="text-white/50 text-xs text-center mb-6 font-body">{t.breadcrumb}</p>

        <div className="flex flex-col gap-4 animate-slide-up">

          {/* ── INTRO ── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <button onClick={() => toggleSection("intro")} className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer">
              <div className="flex items-center gap-3">
                <Lightbulb className="w-5 h-5 text-yellow-400" />
                <span className="font-body font-semibold text-white">{t.introTitle}</span>
              </div>
              {true ? <ChevronUp className="w-5 h-5 text-primary" /> : <ChevronDown className="w-5 h-5 text-primary" />}
            </button>
            {true && (
              <div className="px-5 pb-5 space-y-4">
                <p className="font-body text-sm text-white/80 leading-relaxed">
                  {t.introP} <strong className="text-primary"> {t.introHimpunan}</strong>{t.introP2}
                </p>
                <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
                  <p className="font-body text-sm text-cyan-200 leading-relaxed">
                    {t.introFact} <strong>{t.introCantor}</strong> {t.introFactEnd}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* ── SUB-BAB 1: PENGERTIAN ── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionToggle id="pengertian" icon={<Target className="w-5 h-5" />} label={t.sub1} iconColor="text-green-400" />
            {true && (
              <div className="px-5 pb-5 space-y-5">
                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 space-y-3">
                  <p className="font-body text-sm font-semibold text-green-300">{t.s1defTitle}</p>
                  <p className="font-body text-sm text-white/80 leading-relaxed">
                    <strong className="text-green-300">{pickLang({ id: "Himpunan", en: "A set", ja: "集合", "ms-MY": "Set", "zh-CN": "集合", ru: "Множество" }, lang)}</strong>{" "}
                    {t.s1def} <strong>{t.s1def2}</strong>, {t.s1def3}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                    <div className="bg-green-900/30 rounded-lg p-3">
                      <p className="font-body text-xs font-semibold text-green-400 mb-1">{t.s1yes}</p>
                      <ul className="font-body text-xs text-white/70 space-y-1 list-disc list-inside">
                        {t.s1yesList.map((item, i) => <li key={i}>{item}</li>)}
                      </ul>
                    </div>
                    <div className="bg-red-900/30 rounded-lg p-3">
                      <p className="font-body text-xs font-semibold text-red-400 mb-1">{t.s1no}</p>
                      <ul className="font-body text-xs text-white/70 space-y-1 list-disc list-inside">
                        {t.s1noList.map((item, i) => <li key={i}>{item}</li>)}
                      </ul>
                    </div>
                  </div>
                  <div className="bg-slate-900/50 rounded-lg p-3 space-y-2">
                    <p className="font-body text-xs font-semibold text-cyan-300">{t.s1memberTitle}</p>
                    <p className="font-body text-sm text-white/80">
                      {pickLang({ id: "Jika objek", en: "If object", ja: "物体", "ms-MY": "Jika objek", "zh-CN": "如果对象", ru: "Если объект" }, lang)}{" "}
                      <InlineMath math="x" />{" "}
                      <strong>{t.s1memberIn}</strong>{" "}
                      {pickLang({ id: "dalam himpunan", en: "the set", ja: "が集合", "ms-MY": "set", "zh-CN": "属于集合", ru: "принадлежит множеству" }, lang)}{" "}
                      <InlineMath math="A" />, {pickLang({ id: "ditulis:", en: "written:", ja: "書き方：", "ms-MY": "ditulis:", "zh-CN": "记作：", ru: "записывается:" }, lang)}{" "}
                      <InlineMath math="x \in A" /> ({lang === "ja" ? `「x は A ${t.s1memberInText}」` : `"x ${t.s1memberInText} A"`})
                    </p>
                    <p className="font-body text-sm text-white/80">
                      {pickLang({ id: "Jika objek", en: "If object", ja: "物体", "ms-MY": "Jika objek", "zh-CN": "如果对象", ru: "Если объект" }, lang)}{" "}
                      <InlineMath math="x" />{" "}
                      <strong>{t.s1memberOut}</strong>{" "}
                      {pickLang({ id: "dalam himpunan", en: "the set", ja: "が集合", "ms-MY": "set", "zh-CN": "属于集合", ru: "принадлежит множеству" }, lang)}{" "}
                      <InlineMath math="A" />, {pickLang({ id: "ditulis:", en: "written:", ja: "書き方：", "ms-MY": "ditulis:", "zh-CN": "记作：", ru: "записывается:" }, lang)}{" "}
                      <InlineMath math="x \notin A" /> ({lang === "ja" ? `「x は A ${t.s1memberOutText}」` : `"x ${t.s1memberOutText} A"`})
                    </p>
                  </div>
                  <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3">
                    <p className="font-body text-xs text-yellow-200">{t.s1tip}</p>
                  </div>
                </div>

                <p className="font-body text-sm font-semibold text-white">{t.problems}</p>

                {/* E1 Easy */}
                <div className="border-l-4 border-green-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">{easyBadge}<span className="font-body font-semibold text-white">{t.example} 1</span></div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white">{t.s1e1q}</p>
                    <ul className="font-body text-sm text-white/80 mt-2 space-y-1 list-[upper-alpha] list-inside">
                      {t.s1e1opts.map((o, i) => <li key={i}>{o}</li>)}
                    </ul>
                  </div>
                  <div className="bg-green-500/5 border border-green-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-green-400 mb-3">{t.solution}:</p>
                    <div className="space-y-2 font-body text-sm text-white/80">
                      <p><strong>{t.s1e1s1}</strong></p>
                      <div className="bg-slate-900/50 rounded p-3 space-y-2">
                        <p><strong className="text-green-400">{t.s1e1aYes}</strong> {t.s1e1aYesText} <InlineMath math="\{1,2,3,4,5\}" />.</p>
                        <p><strong className="text-red-400">{t.s1e1aNo}</strong> {t.s1e1aNoText}</p>
                        <p><strong className="text-green-400">{t.s1e1cYes}</strong> {t.s1e1cYesText}</p>
                        <p><strong className="text-red-400">{t.s1e1dNo}</strong> {t.s1e1dNoText}</p>
                      </div>
                      <p className="text-primary font-semibold">{t.s1e1ans}</p>
                    </div>
                  </div>
                </div>

                {/* E2 Medium */}
                <div className="border-l-4 border-yellow-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">{mediumBadge}<span className="font-body font-semibold text-white">{t.example} 2</span></div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white">
                      {t.s1e2q} <InlineMath math="P = \{2, 4, 6, 8, 10\}" />. {t.s1e2q2}
                    </p>
                    <ul className="font-body text-sm text-white/80 mt-2 space-y-1 list-[lower-alpha] list-inside">
                      <li><InlineMath math="4 \in P" /></li>
                      <li><InlineMath math="7 \in P" /></li>
                      <li><InlineMath math="10 \notin P" /></li>
                      <li><InlineMath math="3 \notin P" /></li>
                    </ul>
                  </div>
                  <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-yellow-400 mb-3">{t.solution}:</p>
                    <div className="space-y-2 font-body text-sm text-white/80">
                      <p><strong>{t.s1e2s1}</strong></p>
                      <p>{t.s1e2s1text} <InlineMath math="P" /> {t.s1e2s1text2} <InlineMath math="2, 4, 6, 8, 10" /> {t.s1e2s1text3}</p>
                      <p><strong>{t.s1e2s2}</strong></p>
                      <div className="bg-slate-900/50 rounded p-3 space-y-1">
                        <p>a. <InlineMath math="4 \in P" /> → <strong className="text-green-400">{t.s1e2a}</strong></p>
                        <p>b. <InlineMath math="7 \in P" /> → <strong className="text-red-400">{t.s1e2b}</strong></p>
                        <p>c. <InlineMath math="10 \notin P" /> → <strong className="text-red-400">{t.s1e2c}</strong></p>
                        <p>d. <InlineMath math="3 \notin P" /> → <strong className="text-green-400">{t.s1e2d}</strong></p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* E3 Hard — Kai, River, Rowan, Skyler, Ash / River, Ash, Finley, Eden / Lane */}
                <div className="border-l-4 border-red-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">{hardBadge}<span className="font-body font-semibold text-white">{t.example} 3</span></div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white">
                      {t.s1e3q} <InlineMath math="A" /> {t.s1e3q2} <InlineMath math="B" /> {t.s1e3q3}{" "}
                      <InlineMath math={setALatex} /> {t.s1e3q4} <InlineMath math={setBLatex} />.{" "}
                      {t.s1e3q5} <InlineMath math="\in A" /> {t.s1e3q6} <InlineMath math="\notin A" />,{" "}
                      {t.s1e3q7} <InlineMath math="A" /> {t.s1e3q8} <InlineMath math="B" />?
                    </p>
                  </div>
                  <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-red-400 mb-3">{t.solution}:</p>
                    <div className="space-y-3 font-body text-sm text-white/80">
                      <p><strong>{t.s1e3s1}</strong></p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <p>{t.s1e3memberA} <InlineMath math="A" />: Kai, River, Rowan, Skyler, Ash</p>
                        <p>{t.s1e3memberB} <InlineMath math="B" />: River, Ash, Finley, Eden</p>
                        <p className="mt-1">{t.s1e3both} <strong className="text-primary">{t.s1e3bothAns}</strong></p>
                      </div>
                      <p><strong>{t.s1e3s2}</strong></p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <p>{t.s1e3laneNot} <InlineMath math="A" />{pickLang({ id: ", maka:", en: ", so:", ja: "のリストにありません", "ms-MY": ", maka:", "zh-CN": "，所以：", ru: ", значит:" }, lang)}</p>
                        <p className="text-primary font-semibold"><InlineMath math={t.s1e3laneMath} /></p>
                      </div>
                      <p><strong>{t.s1e3s3}</strong></p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <p>{t.s1e3notation} <InlineMath math="n(A)" /> {pickLang({ id: "dan", en: "and", ja: "と", "ms-MY": "dan", "zh-CN": "和", ru: "и" }, lang)} <InlineMath math="n(B)" /></p>
                        <p><InlineMath math="n(A) = 5" /> {t.s1e3nA}</p>
                        <p><InlineMath math="n(B) = 4" /> {t.s1e3nB}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ── SUB-BAB 2: NOTASI ── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionToggle id="notasi" icon={<Layers className="w-5 h-5" />} label={t.sub2} iconColor="text-blue-400" />
            {true && (
              <div className="px-5 pb-5 space-y-5">
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 space-y-3">
                  <p className="font-body text-sm font-semibold text-blue-300">{t.summary}</p>
                  <p className="font-body text-sm text-white/80 leading-relaxed">
                    {t.s2p1} <strong className="text-blue-300">{t.s2p1b}</strong>{" "}
                    {t.s2p2} <InlineMath math="A, B, C, ..." />{" "}
                    {t.s2p3} <strong className="text-blue-300">{t.s2p4}</strong>{" "}
                    <InlineMath math="\{ \, \}" />{t.s2p5}{t.s2p6}{t.s2p7}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="bg-blue-900/30 rounded-lg p-3 space-y-2">
                      <p className="font-body text-xs font-semibold text-blue-400">{t.s2way1title}</p>
                      <p className="font-body text-xs text-white/70">{t.s2way1desc}</p>
                      <div className="bg-slate-900/50 rounded p-2">
                        <p className="font-body text-xs text-white/80">{t.s2way1ex} <em>{t.s2way1exText}</em></p>
                        <p className="font-body text-xs text-white/80 mt-1">{t.s2way1means} <InlineMath math="\{1, 2, 3, 4\}" /></p>
                      </div>
                    </div>
                    <div className="bg-purple-900/30 rounded-lg p-3 space-y-2">
                      <p className="font-body text-xs font-semibold text-purple-400">{t.s2way2title}</p>
                      <p className="font-body text-xs text-white/70">{t.s2way2desc}</p>
                      <div className="bg-slate-900/50 rounded p-2">
                        <p className="font-body text-xs text-white/80">{t.s2way2ex} <InlineMath math="A = \{1, 2, 3, 4\}" /></p>
                        <p className="font-body text-xs text-white/70 mt-1">{t.s2way2note}</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-slate-900/50 rounded-lg p-3 space-y-2">
                    <p className="font-body text-xs font-semibold text-cyan-300">{t.s2rulesTitle}</p>
                    <ul className="font-body text-xs text-white/70 space-y-1 list-disc list-inside">
                      {t.s2rules.map((r, i) => <li key={i}>{r}</li>)}
                      <li><InlineMath math="\{1,2,3\}" /> {t.s2rulesEnd} <InlineMath math="\{3,1,2\}" /></li>
                    </ul>
                  </div>
                  <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3">
                    <p className="font-body text-xs text-yellow-200">{t.s2tip}</p>
                  </div>
                </div>

                <p className="font-body text-sm font-semibold text-white">{t.problems}</p>

                {/* E1 Easy */}
                <div className="border-l-4 border-green-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">{easyBadge}<span className="font-body font-semibold text-white">{t.example} 1</span></div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white">{t.s2e1q}</p>
                    <ul className="font-body text-sm text-white/80 mt-2 space-y-1 list-[lower-alpha] list-inside">
                      {t.s2e1opts.map((o, i) => <li key={i}>{o}</li>)}
                    </ul>
                  </div>
                  <div className="bg-green-500/5 border border-green-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-green-400 mb-3">{t.solution}:</p>
                    <div className="space-y-3 font-body text-sm text-white/80">
                      <div>
                        <p><strong>{t.s2e1aTitle}</strong></p>
                        <div className="bg-slate-900/50 rounded p-3 mt-1">
                          <p>{t.s2e1aDesc}</p>
                          <p className="text-primary mt-1">{t.s2e1aRoster} <InlineMath math="V = \{a, i, u, e, o\}" /></p>
                        </div>
                      </div>
                      <div>
                        <p><strong>{t.s2e1bTitle}</strong></p>
                        <div className="bg-slate-900/50 rounded p-3 mt-1">
                          <p>{t.s2e1bDesc}</p>
                          <p className="text-primary mt-1">{t.s2e1bRoster} <InlineMath math="A = \{1, 2, 3, 4, 5, 6, 7\}" /></p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* E2 Medium */}
                <div className="border-l-4 border-yellow-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">{mediumBadge}<span className="font-body font-semibold text-white">{t.example} 2</span></div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white">
                      {t.s2e2q1} <InlineMath math="B = \{3, 6, 9, 12, 15\}" />. {t.s2e2q2} <InlineMath math="B" /> {t.s2e2q3} <InlineMath math="n(B)" />.
                    </p>
                  </div>
                  <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-yellow-400 mb-3">{t.solution}:</p>
                    <div className="space-y-2 font-body text-sm text-white/80">
                      <p><strong>{t.s2e2s1}</strong></p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <p><InlineMath math="3 = 3 \times 1" /></p>
                        <p><InlineMath math="6 = 3 \times 2" /></p>
                        <p><InlineMath math="9 = 3 \times 3" /></p>
                        <p><InlineMath math="12 = 3 \times 4" /></p>
                        <p><InlineMath math="15 = 3 \times 5" /></p>
                      </div>
                      <p><strong>{t.s2e2s2}</strong></p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <p className="text-primary">{t.s2e2pattern}</p>
                        <p className="mt-1">{t.s2e2words} <em>{t.s2e2wordsText}</em></p>
                      </div>
                      <p><strong>{t.s2e2s3}</strong></p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <p>{t.s2e2count} <InlineMath math="n(B) = 5" /></p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* E3 Hard */}
                <div className="border-l-4 border-red-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">{hardBadge}<span className="font-body font-semibold text-white">{t.example} 3</span></div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white">
                      {t.s2e3q1} <InlineMath math="K" /> {t.s2e3q2} {t.s2e3q3}. {t.s2e3q4} <InlineMath math="L" /> {t.s2e3q5} <InlineMath math="K" /> {t.s2e3q6} <InlineMath math="L" /> {t.s2e3q7}
                    </p>
                  </div>
                  <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-red-400 mb-3">{t.solution}:</p>
                    <div className="space-y-3 font-body text-sm text-white/80">
                      <p><strong>{t.s2e3s1}</strong></p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <p>{t.s2e3primeNote}</p>
                        <p>2, 3, 5, 7, 11, 13, 17, 19</p>
                        <p className="text-primary mt-1"><InlineMath math="K = \{2, 3, 5, 7, 11, 13, 17, 19\}" /></p>
                      </div>
                      <p><strong>{t.s2e3s2}</strong></p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <p>{t.s2e3between}</p>
                        <p>{t.s2e3even}</p>
                        <p className="text-primary mt-1"><InlineMath math="L = \{12, 14, 16, 18\}" /></p>
                      </div>
                      <p><strong>{t.s2e3s3}</strong></p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <p>{t.s2e3kMember}</p>
                        <p>{t.s2e3lMember}</p>
                        <p className="text-primary font-semibold mt-1">{t.s2e3ans}</p>
                        <p className="text-white/60 text-xs mt-1">{t.s2e3ansNote}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ── SUB-BAB 3: KESAMAAN ── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionToggle id="kesamaan" icon={<Star className="w-5 h-5" />} label={t.sub3} iconColor="text-purple-400" />
            {true && (
              <div className="px-5 pb-5 space-y-5">
                <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4 space-y-3">
                  <p className="font-body text-sm font-semibold text-purple-300">{t.summary}</p>
                  <p className="font-body text-sm text-white/80 leading-relaxed">
                    {t.s3def} <strong className="text-purple-300">{t.s3defSame}</strong> {t.s3def2} <strong>{t.s3def3}</strong>, {t.s3def4} <InlineMath math="=" />.
                  </p>
                  <div className="bg-slate-900/50 rounded-lg p-3 space-y-2">
                    <p className="font-body text-xs font-semibold text-cyan-300">{t.s3defFormal}</p>
                    <p className="font-body text-sm text-white/80">
                      <InlineMath math="A = B" /> {t.s3defFormalText} <InlineMath math="A" /> {t.s3defFormalText2} <InlineMath math="B" />, {t.s3defFormalText3}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="bg-green-900/30 rounded-lg p-3">
                      <p className="font-body text-xs font-semibold text-green-400 mb-2">{t.s3sameTitle}</p>
                      <p className="font-body text-xs text-white/70"><InlineMath math="A = \{1, 2, 3\}" /></p>
                      <p className="font-body text-xs text-white/70"><InlineMath math="B = \{3, 1, 2\}" /></p>
                      <p className="font-body text-xs text-green-400 mt-1"><InlineMath math="A = B" /> ✓ {t.s3sameNote}</p>
                    </div>
                    <div className="bg-red-900/30 rounded-lg p-3">
                      <p className="font-body text-xs font-semibold text-red-400 mb-2">{t.s3notSameTitle}</p>
                      <p className="font-body text-xs text-white/70"><InlineMath math="C = \{1, 2, 3\}" /></p>
                      <p className="font-body text-xs text-white/70"><InlineMath math="D = \{1, 2, 4\}" /></p>
                      <p className="font-body text-xs text-red-400 mt-1"><InlineMath math="C \neq D" /> ✗ {t.s3notSameNote}</p>
                    </div>
                  </div>
                  <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3">
                    <p className="font-body text-xs text-yellow-200">{t.s3tip}</p>
                  </div>
                </div>

                <p className="font-body text-sm font-semibold text-white">{t.problems}</p>

                {/* E1 Easy */}
                <div className="border-l-4 border-green-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">{easyBadge}<span className="font-body font-semibold text-white">{t.example} 1</span></div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white">{t.s3e1q}</p>
                    <ul className="font-body text-sm text-white/80 mt-2 space-y-2 list-[lower-alpha] list-inside">
                      <li><InlineMath math="P = \{a, b, c, d\}" /> {pickLang({ id: "dan", en: "and", ja: "と", "ms-MY": "dan", "zh-CN": "和", ru: "и" }, lang)} <InlineMath math="Q = \{d, c, a, b\}" /></li>
                      <li><InlineMath math="R = \{1, 2, 3, 4\}" /> {pickLang({ id: "dan", en: "and", ja: "と", "ms-MY": "dan", "zh-CN": "和", ru: "и" }, lang)} <InlineMath math="S = \{1, 2, 3, 5\}" /></li>
                    </ul>
                  </div>
                  <div className="bg-green-500/5 border border-green-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-green-400 mb-3">{t.solution}:</p>
                    <div className="space-y-3 font-body text-sm text-white/80">
                      <div>
                        <p><strong>a. P {pickLang({ id: "vs", en: "vs", ja: "vs", "ms-MY": "vs", "zh-CN": "vs", ru: "vs" }, lang)} Q:</strong></p>
                        <div className="bg-slate-900/50 rounded p-3 mt-1">
                          <p>{t.s3e1a}</p>
                          <p className="text-green-400 font-semibold"><InlineMath math="P = Q" /> {t.s3e1aConc}</p>
                        </div>
                      </div>
                      <div>
                        <p><strong>b. R {pickLang({ id: "vs", en: "vs", ja: "vs", "ms-MY": "vs", "zh-CN": "vs", ru: "vs" }, lang)} S:</strong></p>
                        <div className="bg-slate-900/50 rounded p-3 mt-1">
                          <p>R: 1, 2, 3, <strong className="text-red-400">4</strong></p>
                          <p>S: 1, 2, 3, <strong className="text-red-400">5</strong></p>
                          <p>{pickLang({ id: "Anggota", en: "Member", ja: "要素", "ms-MY": "Ahli", "zh-CN": "元素", ru: "Элемент" }, lang)} "4" {t.s3e1andBoth} "5" {t.s3e1andBoth2}</p>
                          <p className="text-red-400 font-semibold"><InlineMath math="R \neq S" /> {t.s3e1bConc}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* E2 Medium */}
                <div className="border-l-4 border-yellow-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">{mediumBadge}<span className="font-body font-semibold text-white">{t.example} 2</span></div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white">
                      {t.s3e2q1} <InlineMath math="M" /> {t.s3e2q2}. {t.s3e2q2.includes("N") ? "" : ""}<InlineMath math="N = \{1, 2, 3, 4, 6, 12\}" />. {t.s3e2q3} <InlineMath math="M = N" />{t.s3e2q4}
                    </p>
                  </div>
                  <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-yellow-400 mb-3">{t.solution}:</p>
                    <div className="space-y-2 font-body text-sm text-white/80">
                      <p><strong>{t.s3e2s1}</strong></p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <p><InlineMath math="12 = 1 \times 12" /></p>
                        <p><InlineMath math="12 = 2 \times 6" /></p>
                        <p><InlineMath math="12 = 3 \times 4" /></p>
                        <p className="text-primary mt-1"><InlineMath math="M = \{1, 2, 3, 4, 6, 12\}" /></p>
                      </div>
                      <p><strong>{t.s3e2s2}</strong></p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <p><InlineMath math="M = \{1, 2, 3, 4, 6, 12\}" /></p>
                        <p><InlineMath math="N = \{1, 2, 3, 4, 6, 12\}" /></p>
                        <p className="text-green-400 font-semibold mt-1">{t.s3e2ans} <InlineMath math="M = N" /> ✓</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* E3 Hard */}
                <div className="border-l-4 border-red-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">{hardBadge}<span className="font-body font-semibold text-white">{t.example} 3</span></div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white">
                      {t.s3e3q1} <InlineMath math="X" /> {t.s3e3q2} <InlineMath math="Y = \{1, 2, 3, 4, 5\}" />. {t.s3e3q3} <InlineMath math="X = Y" />{t.s3e3q4}
                    </p>
                  </div>
                  <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-red-400 mb-3">{t.solution}:</p>
                    <div className="space-y-3 font-body text-sm text-white/80">
                      <p><strong>{t.s3e3s1}</strong></p>
                      <p>{t.s3e3cond} <InlineMath math="n" /> {t.s3e3cond2} <InlineMath math="n^2 < 30" />:</p>
                      <div className="bg-slate-900/50 rounded p-3 space-y-1">
                        <p><InlineMath math="1^2 = 1 < 30" /> ✓</p>
                        <p><InlineMath math="2^2 = 4 < 30" /> ✓</p>
                        <p><InlineMath math="3^2 = 9 < 30" /> ✓</p>
                        <p><InlineMath math="4^2 = 16 < 30" /> ✓</p>
                        <p><InlineMath math="5^2 = 25 < 30" /> ✓</p>
                        <p><InlineMath math="6^2 = 36 \geq 30" /> ✗</p>
                        <p className="text-primary mt-1"><InlineMath math="X = \{1, 2, 3, 4, 5\}" /></p>
                      </div>
                      <p><strong>{t.s3e3s2}</strong></p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <p><InlineMath math="X = \{1, 2, 3, 4, 5\}" /></p>
                        <p><InlineMath math="Y = \{1, 2, 3, 4, 5\}" /></p>
                        <p className="text-green-400 font-semibold mt-1"><InlineMath math="X = Y" /> ✓ {t.s3e3ans}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ── SUB-BAB 4: JENIS HIMPUNAN ── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <button onClick={() => toggleSection("jenis")} className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer">
              <div className="flex items-center gap-3">
                <Calculator className="w-5 h-5 text-orange-400" />
                <span className="font-body font-semibold text-white">{t.sub4}</span>
              </div>
              {true ? <ChevronUp className="w-5 h-5 text-primary" /> : <ChevronDown className="w-5 h-5 text-primary" />}
            </button>
            {true && (
              <div className="px-5 pb-5 space-y-5">
                <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4 space-y-3">
                  <p className="font-body text-sm font-semibold text-orange-300">{t.summary}</p>
                  <p className="font-body text-sm text-white/80 leading-relaxed">
                    {t.s4p1} <strong>{t.s4p1b}</strong>, {t.s4p2}
                  </p>
                  <div className="space-y-3">
                    <div className="bg-green-900/30 border border-green-700/30 rounded-lg p-3">
                      <p className="font-body text-sm font-semibold text-green-400 mb-1">{t.s4fin}</p>
                      <p className="font-body text-sm text-white/80">
                        {t.s4finDef} <InlineMath math="n(A) = k" /> {t.s4finEx} <InlineMath math="k" />{pickLang({ id: ".", en: ".", ja: "）。", "ms-MY": ".", "zh-CN": "。", ru: "." }, lang)}</p>
                      <div className="bg-slate-900/50 rounded p-2 mt-2 space-y-1">
                        <p className="font-body text-xs text-white/70">{pickLang({ id: "Contoh:", en: "Example:", ja: "例：", "ms-MY": "Contoh:", "zh-CN": "例：", ru: "Пример:" }, lang)} <InlineMath math="A = \{2, 4, 6, 8\}" />, {pickLang({ id: "maka", en: "so", ja: "よって", "ms-MY": "maka", "zh-CN": "所以", ru: "значит" }, lang)} <InlineMath math="n(A) = 4" /></p>
                        <p className="font-body text-xs text-white/70">{pickLang({ id: "Contoh:", en: "Example:", ja: "例：", "ms-MY": "Contoh:", "zh-CN": "例：", ru: "Пример:" }, lang)} <InlineMath math="B = \{a, b, c, d, e\}" />, {pickLang({ id: "maka", en: "so", ja: "よって", "ms-MY": "maka", "zh-CN": "所以", ru: "значит" }, lang)} <InlineMath math="n(B) = 5" /></p>
                      </div>
                    </div>
                    <div className="bg-slate-700/30 border border-slate-600/30 rounded-lg p-3">
                      <p className="font-body text-sm font-semibold text-slate-300 mb-1">{t.s4empty}</p>
                      <p className="font-body text-sm text-white/80">
                        {t.s4emptyDef} <strong>{t.s4emptyDefB}</strong>{t.s4emptyDef2} <InlineMath math="\emptyset" /> {pickLang({ id: "atau", en: "or", ja: "または", "ms-MY": "atau", "zh-CN": "或", ru: "или" }, lang)} <InlineMath math="\{\}" />{t.s4emptyDef3} <InlineMath math="n(\emptyset) = 0" />.
                      </p>
                      <div className="bg-slate-900/50 rounded p-2 mt-2 space-y-1">
                        <p className="font-body text-xs text-white/70">{pickLang({ id: "Contoh:", en: "Example:", ja: "例：", "ms-MY": "Contoh:", "zh-CN": "例：", ru: "Пример:" }, lang)} {pickLang({ id: "Himpunan bilangan prima yang genap selain 2 →", en: "Set of even primes other than 2 →", ja: "2以外の偶数の素数の集合 →", "ms-MY": "Set nombor perdana genap selain 2 →", "zh-CN": "除 2 以外的偶质数的集合 →", ru: "Множество чётных простых чисел, кроме 2 →" }, lang)} <InlineMath math="\emptyset" /></p>
                        <p className="font-body text-xs text-white/70">{pickLang({ id: "Contoh:", en: "Example:", ja: "例：", "ms-MY": "Contoh:", "zh-CN": "例：", ru: "Пример:" }, lang)} {pickLang({ id: "Himpunan bilangan asli antara 3 dan 4 →", en: "Set of natural numbers between 3 and 4 →", ja: "3と4の間の自然数の集合 →", "ms-MY": "Set nombor asli antara 3 dan 4 →", "zh-CN": "3 和 4 之间的自然数的集合 →", ru: "Множество натуральных чисел между 3 и 4 →" }, lang)} <InlineMath math="\emptyset" /></p>
                        <p className="font-body text-xs text-red-400 mt-1">
                          {t.s4emptyWarn} <InlineMath math="\{0\}" /> {t.s4emptyWarnText}
                        </p>
                      </div>
                    </div>
                    <div className="bg-blue-900/30 border border-blue-700/30 rounded-lg p-3">
                      <p className="font-body text-sm font-semibold text-blue-400 mb-1">{t.s4inf}</p>
                      <p className="font-body text-sm text-white/80">
                        {t.s4infDef} <strong>{t.s4infDefB}</strong>{t.s4infDef2} <InlineMath math="..." /> {t.s4infDef3}
                      </p>
                      <div className="bg-slate-900/50 rounded p-2 mt-2 space-y-1">
                        <p className="font-body text-xs text-white/70">{pickLang({ id: "Contoh:", en: "Example:", ja: "例：", "ms-MY": "Contoh:", "zh-CN": "例：", ru: "Пример:" }, lang)} <InlineMath math="\mathbb{N} = \{1, 2, 3, 4, 5, ...\}" /></p>
                        <p className="font-body text-xs text-white/70">{pickLang({ id: "Contoh:", en: "Example:", ja: "例：", "ms-MY": "Contoh:", "zh-CN": "例：", ru: "Пример:" }, lang)} <InlineMath math="G = \{2, 4, 6, 8, ...\}" /></p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3">
                    <p className="font-body text-xs text-yellow-200">{t.s4tip}</p>
                  </div>
                </div>

                <p className="font-body text-sm font-semibold text-white">{t.problems}</p>

                {/* E1 Easy */}
                <div className="border-l-4 border-green-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">{easyBadge}<span className="font-body font-semibold text-white">{t.example} 1</span></div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white">{t.s4e1q}</p>
                    <ul className="font-body text-sm text-white/80 mt-2 space-y-1 list-[lower-alpha] list-inside">
                      {t.s4e1opts.map((o, i) => <li key={i}>{o}</li>)}
                    </ul>
                  </div>
                  <div className="bg-green-500/5 border border-green-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-green-400 mb-3">{t.solution}:</p>
                    <div className="bg-slate-900/50 rounded p-3 space-y-2 font-body text-sm text-white/80">
                      <p><strong>a.</strong> {t.s4e1a} <strong className="text-green-400">{t.s4e1aType}</strong>, <InlineMath math="n = 7" /></p>
                      <p><strong>b.</strong> {t.s4e1b} <strong className="text-blue-400">{t.s4e1bType}</strong></p>
                      <p><strong>c.</strong> {t.s4e1c} <strong className="text-slate-300">{t.s4e1cType}</strong>, <InlineMath math="n = 0" /></p>
                    </div>
                  </div>
                </div>

                {/* E2 Medium */}
                <div className="border-l-4 border-yellow-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">{mediumBadge}<span className="font-body font-semibold text-white">{t.example} 2</span></div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white">
                      {t.s4e2q1} <InlineMath math="T" /> {t.s4e2q2} <InlineMath math="T" />{t.s4e2q3} <InlineMath math="n(T)" />!
                    </p>
                  </div>
                  <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-yellow-400 mb-3">{t.solution}:</p>
                    <div className="space-y-2 font-body text-sm text-white/80">
                      <p><strong>{t.s4e2s1}</strong></p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <p>{t.s4e2between}</p>
                        <p>{t.s4e2odd}</p>
                        <p className="text-primary mt-1"><InlineMath math="T = \{11, 13, 15, 17, 19, 21\}" /></p>
                      </div>
                      <p><strong>{t.s4e2s2}</strong></p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <p>{t.s4e2canCount}</p>
                        <p className="text-green-400">{t.s4e2type}</p>
                        <p className="text-primary"><InlineMath math="n(T) = 6" /></p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* E3 Hard */}
                <div className="border-l-4 border-red-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">{hardBadge}<span className="font-body font-semibold text-white">{t.example} 3</span></div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white">{t.s4e3q}</p>
                    <ul className="font-body text-sm text-white/80 mt-2 space-y-1 list-[lower-alpha] list-inside">
                      <li>
                        {pickLang({ id: "Himpunan bilangan bulat yang kuadratnya sama dengan", en: "Set of integers whose square equals", ja: "二乗が", "ms-MY": "Set integer yang kuasa duanya sama dengan", "zh-CN": "平方等于以下数值的整数的集合：", ru: "Множество целых чисел, квадрат которых равен" }, lang)} <InlineMath math="-4" />
                        {pickLang({ id: "", en: "", ja: "に等しい整数の集合", "ms-MY": "", "zh-CN": "", ru: "" }, lang)}
                      </li>
                      <li>{pickLang({ id: "Himpunan kelipatan 7 yang lebih dari 0", en: "Set of multiples of 7 greater than 0", ja: "0より大きい7の倍数の集合", "ms-MY": "Set gandaan 7 yang lebih besar daripada 0", "zh-CN": "大于 0 的 7 的倍数的集合", ru: "Множество положительных чисел, кратных 7" }, lang)}</li>
                      <li>{pickLang({ id: "Himpunan bilangan prima antara 1 dan 50", en: "Set of prime numbers between 1 and 50", ja: "1から50の間の素数の集合", "ms-MY": "Set nombor perdana antara 1 dan 50", "zh-CN": "1 到 50 之间的质数的集合", ru: "Множество простых чисел между 1 и 50" }, lang)}</li>
                    </ul>
                  </div>
                  <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-red-400 mb-3">{t.solution}:</p>
                    <div className="space-y-4 font-body text-sm text-white/80">
                      <div>
                        <p><strong>{t.s4e3aTitle}</strong></p>
                        <div className="bg-slate-900/50 rounded p-3 mt-1">
                          <p>{t.s4e3aText} <InlineMath math="n^2 = -4" />.</p>
                          <p className="text-slate-300 font-semibold mt-1">{t.s4e3aType} <InlineMath math="\emptyset" /></p>
                        </div>
                      </div>
                      <div>
                        <p><strong>{t.s4e3bTitle}</strong></p>
                        <div className="bg-slate-900/50 rounded p-3 mt-1">
                          <BlockMath math="\{7, 14, 21, 28, 35, ...\}" />
                          <p>{t.s4e3bText}</p>
                          <p className="text-blue-400 font-semibold mt-1">{t.s4e3bType}</p>
                        </div>
                      </div>
                      <div>
                        <p><strong>{t.s4e3cTitle}</strong></p>
                        <div className="bg-slate-900/50 rounded p-3 mt-1">
                          <BlockMath math="\{2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47\}" />
                          <p>{t.s4e3cText}</p>
                          <p className="text-green-400 font-semibold mt-1">{t.s4e3cType}, <InlineMath math="n = 15" /></p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => { playPopSound(); navigate("/buku-animasi-matematika/himpunan"); }}
            className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer font-body"
          >
            {t.back}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PengertianKeanggotaanPage;
