import { pickLang } from "@/lib/pickLang";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { BookOpen, ChevronDown, ChevronUp, Combine } from "lucide-react";
import { playPopSound } from "@/hooks/useAudio";
import "katex/dist/katex.min.css";
import { InlineMath, BlockMath } from "react-katex";

/* ══════════════════════════════════════════════════════════
   TRANSLATIONS
══════════════════════════════════════════════════════════ */
const translations = {
  id: {
    title: "OPERASI HIMPUNAN DI ATAS DIAGRAM VENN",
    subtitle: "Gabungan · Irisan · Selisih · Komplemen",
    breadcrumb: "Kelas 7 · Himpunan · Materi Matematika",
    back: "Kembali ke Himpunan",
    easy: "MUDAH", medium: "SEDANG", hard: "SULIT",
    summary: "📌 Ringkasan Intisari",
    problems: "📝 Contoh Soal & Pembahasan",
    solution: "PEMBAHASAN",
    step: "Langkah",
    example: "Contoh",

    sub1: "Sub-Bab 1: Gabungan (Union) — A ∪ B",
    sub2: "Sub-Bab 2: Irisan (Intersection) — A ∩ B",
    sub3: "Sub-Bab 3: Selisih (Set Difference) — A − B",
    sub4: "Sub-Bab 4: Komplemen (Complement) — Aᶜ",

    // Sub1 - Union
    s1defPre: "Gabungan dua himpunan A dan B, ditulis",
    s1defPost: "adalah himpunan semua anggota yang ada di A, di B, atau di keduanya.",
    s1formula: "📐 Rumus Kardinalitas:",
    s1tip: "💡 Tips: Kata kunci \"gabungan\" = \"atau\". Gabungkan semua isi dua wadah menjadi satu — tanpa duplikasi!",
    s1vennTitle: "A ∪ B (seluruh kedua lingkaran diarsir)",
    s1table: ["Himpunan", "Anggota", "Keterangan"],
    s1rows: [
      ["A = {1,2,3,4}", "1,2,3,4", "himpunan pertama"],
      ["B = {3,4,5,6}", "3,4,5,6", "himpunan kedua"],
      ["A ∪ B", "1,2,3,4,5,6", "semua anggota, tanpa duplikasi"],
    ],

    s1e1q: "Diketahui A = {bilangan prima ≤ 10} dan B = {bilangan ganjil ≤ 10}. Tentukan A ∪ B!",
    s1e1s1: "Langkah 1 — Daftar anggota:",
    s1e1aMath: "A = \\{2, 3, 5, 7\\}",
    s1e1bMath: "B = \\{1, 3, 5, 7, 9\\}",
    s1e1s2: "Langkah 2 — Gabungan (semua, tanpa duplikasi):",
    s1e1ans: "A ∪ B = {1, 2, 3, 5, 7, 9}",
    s1e1note: "Anggota 3, 5, 7 muncul di keduanya — ditulis sekali saja.",

    s1e2q: "Dari 40 siswa, 25 suka olahraga (O), 20 suka musik (M), dan 12 suka keduanya. Berapa n(O ∪ M) dan berapa yang tidak suka keduanya?",
    s1e2s1: "Langkah 1 — Gabungan:",
    s1e2s2: "Langkah 2 — Tidak suka keduanya:",
    s1e2ans1: "n(O ∪ M) = 25 + 20 − 12 = 33 siswa",
    s1e2ans2: "Tidak suka keduanya = 40 − 33 = 7 siswa",

    s1e3q: "Diketahui n(A) = 15, n(B) = 12, n(A ∩ B) = 5. Tentukan n(A ∪ B)!",
    s1e3ans: "n(A ∪ B) = 15 + 12 − 5 = 22",

    // Sub2 - Intersection
    s2defPre: "Irisan dua himpunan A dan B, ditulis",
    s2defPost: "adalah himpunan anggota yang ada di A dan juga ada di B secara bersamaan.",
    s2formula: "📐 Definisi:",
    s2tip: "💡 Tips: Kata kunci \"irisan\" = \"dan\". Hanya anggota yang ada di kedua himpunan sekaligus yang masuk!",
    s2vennTitle: "A ∩ B (bagian tengah diarsir)",
    s2table: ["Himpunan", "Anggota", "Keterangan"],
    s2rows: [
      ["A = {1,2,3,4}", "1,2,3,4", "himpunan pertama"],
      ["B = {3,4,5,6}", "3,4,5,6", "himpunan kedua"],
      ["A ∩ B", "3,4", "hanya yang ada di keduanya"],
    ],

    s2e1q: "Diketahui P = {kelipatan 3 dari 1–20} dan Q = {kelipatan 4 dari 1–20}. Tentukan P ∩ Q!",
    s2e1s1: "Langkah 1 — Daftar anggota:",
    s2e1pMath: "P = \\{3, 6, 9, 12, 15, 18\\}",
    s2e1qMath: "Q = \\{4, 8, 12, 16, 20\\}",
    s2e1s2: "Langkah 2 — Irisan (ada di keduanya):",
    s2e1ans: "P ∩ Q = {12}",
    s2e1note: "Hanya 12 yang merupakan kelipatan 3 sekaligus kelipatan 4.",

    s2e2q: "Survei 40 siswa: 20 minum teh setiap hari, 18 minum kopi setiap hari, dan 5 tidak minum keduanya. Berapa yang minum keduanya?",
    s2e2s1: "Langkah 1 — Yang minum setidaknya satu:",
    s2e2s2: "Langkah 2 — Gunakan rumus gabungan:",
    s2e2ans1: "n(T ∪ K) = 40 − 5 = 35",
    s2e2ans2: "n(T ∩ K) = n(T) + n(K) − n(T ∪ K) = 20 + 18 − 35 = 3 siswa",

    s2e3q: "Diketahui n(A ∪ B) = 30, n(A) = 20, n(B) = 18. Tentukan n(A ∩ B)!",
    s2e3ans: "n(A ∩ B) = n(A) + n(B) − n(A ∪ B) = 20 + 18 − 30 = 8",

    // Sub3 - Set Difference
    s3defPre: "Selisih himpunan A dan B, ditulis",
    s3defPost: "adalah himpunan anggota yang ada di A tetapi TIDAK ada di B.",
    s3formula: "📐 Definisi:",
    s3tip: "💡 Tips: A − B ≠ B − A! Selisih tidak bersifat komutatif. Himpunan pertama adalah \"induk\", yang dikurangi adalah himpunan kedua.",
    s3vennABTitle: "A − B (hanya kiri diarsir)",
    s3vennBATitle: "B − A (hanya kanan diarsir)",
    s3table: ["Ekspresi", "Anggota", "Penjelasan"],
    s3rows: [
      ["A = {1,2,3,4,5}", "1,2,3,4,5", "himpunan pertama"],
      ["B = {3,4,5,6,7}", "3,4,5,6,7", "himpunan kedua"],
      ["A − B", "1,2", "ada di A, tidak di B"],
      ["B − A", "6,7", "ada di B, tidak di A"],
    ],

    s3e1q: "Diketahui A = {huruf vokal} dan B = {a, b, c, d, e}. Tentukan A − B dan B − A!",
    s3e1s1: "A = {a, e, i, o, u},  B = {a, b, c, d, e}",
    s3e1ans1: "A − B = {i, o, u}  (vokal yang tidak ada di B)",
    s3e1ans2: "B − A = {b, c, d}  (anggota B yang bukan vokal)",

    s3e2q: "S = {1–15}, P = {kelipatan 3}, Q = {kelipatan 5}. Tentukan P − Q, Q − P, dan (P − Q) ∪ (Q − P)!",
    s3e2s1: "Langkah 1 — Daftar anggota:",
    s3e2pMath: "P = \\{3, 6, 9, 12, 15\\}",
    s3e2qMath: "Q = \\{5, 10, 15\\}",
    s3e2ans1: "P − Q = {3, 6, 9, 12}",
    s3e2ans2: "Q − P = {5, 10}",
    s3e2ans3: "(P − Q) ∪ (Q − P) = {3, 5, 6, 9, 10, 12}  ← Selisih Simetris",

    s3e3q: "Jika n(A) = 20, n(B) = 15, dan n(A ∩ B) = 8, berapa n(A − B) dan n(B − A)?",
    s3e3ans1: "n(A − B) = n(A) − n(A ∩ B) = 20 − 8 = 12",
    s3e3ans2: "n(B − A) = n(B) − n(A ∩ B) = 15 − 8 = 7",

    // Sub4 - Complement
    s4defPre: "Komplemen himpunan A, ditulis",
    s4defMid: "atau",
    s4defPost: "adalah himpunan semua anggota semesta S yang tidak ada di A.",
    s4formula: "📐 Rumus:",
    s4tip: "💡 Tips: n(A) + n(Aᶜ) = n(S). Komplemen selalu \"melengkapi\" himpunan semesta!",
    s4vennTitle: "Aᶜ (di luar A diarsir)",
    s4table: ["Notasi", "Artinya", "Contoh (S = {1..10})"],
    s4rows: [
      ["A = {2,4,6,8,10}", "bilangan genap", "n(A) = 5"],
      ["Aᶜ", "anggota S bukan di A", "{1,3,5,7,9}, n(Aᶜ) = 5"],
      ["n(A) + n(Aᶜ)", "= n(S)", "5 + 5 = 10 ✓"],
    ],

    s4e1q: "S = {1,2,...,10}, A = {bilangan prima}. Tentukan Aᶜ!",
    s4e1s1: "A = {2,3,5,7}",
    s4e1ans: "Aᶜ = {1,4,6,8,9,10}  ← anggota S yang bukan bilangan prima",

    s4e2q: "S = {huruf dalam MATEMATIKA}, B = {huruf vokal}. Tentukan Bᶜ!",
    s4e2s1: "S = {M,A,T,E,I,K} (tanpa duplikasi), B = {A,E,I}",
    s4e2ans: "Bᶜ = {M,T,K}  ← huruf konsonan dalam S",

    s4e3q: "n(S) = 50, n(A) = 30, n(B) = 25, n(A ∩ B) = 10. Tentukan n(Aᶜ), n(Bᶜ), dan n((A ∪ B)ᶜ)!",
    s4e3s1: "n(Aᶜ) = n(S) − n(A) = 50 − 30 = 20",
    s4e3s2: "n(Bᶜ) = n(S) − n(B) = 50 − 25 = 25",
    s4e3s3: "n(A ∪ B) = 30 + 25 − 10 = 45",
    s4e3ans: "n((A ∪ B)ᶜ) = n(S) − n(A ∪ B) = 50 − 45 = 5",
  },

  en: {
    title: "SET OPERATIONS ON VENN DIAGRAMS",
    subtitle: "Union · Intersection · Difference · Complement",
    breadcrumb: "Grade 7 · Sets · Mathematics",
    back: "Back to Sets",
    easy: "Easy", medium: "Medium", hard: "Hard",
    summary: "📌 Summary",
    problems: "📝 Practice Problems & Solutions",
    solution: "SOLUTION",
    step: "Step",
    example: "Example",

    sub1: "Section 1: Union — A ∪ B",
    sub2: "Section 2: Intersection — A ∩ B",
    sub3: "Section 3: Set Difference — A − B",
    sub4: "Section 4: Complement — Aᶜ",

    s1defPre: "The union of sets A and B, written",
    s1defPost: "is the set of all members in A, in B, or in both.",
    s1formula: "📐 Cardinality Formula:",
    s1tip: "💡 Tip: Key word for 'union' = 'or'. Combine everything from both containers — no duplicates!",
    s1vennTitle: "A ∪ B (both circles shaded)",
    s1table: ["Set", "Members", "Note"],
    s1rows: [
      ["A = {1,2,3,4}", "1,2,3,4", "first set"],
      ["B = {3,4,5,6}", "3,4,5,6", "second set"],
      ["A ∪ B", "1,2,3,4,5,6", "all members, no duplicates"],
    ],

    s1e1q: "Given A = {primes ≤ 10} and B = {odd numbers ≤ 10}. Find A ∪ B!",
    s1e1s1: "Step 1 — List members:",
    s1e1aMath: "A = \\{2, 3, 5, 7\\}",
    s1e1bMath: "B = \\{1, 3, 5, 7, 9\\}",
    s1e1s2: "Step 2 — Union (all, no duplicates):",
    s1e1ans: "A ∪ B = {1, 2, 3, 5, 7, 9}",
    s1e1note: "Members 3, 5, 7 appear in both — written only once.",

    s1e2q: "Of 40 students, 25 like sports (S), 20 like music (M), and 12 like both. How many are in S ∪ M and how many like neither?",
    s1e2s1: "Step 1 — Union:",
    s1e2s2: "Step 2 — Neither:",
    s1e2ans1: "n(S ∪ M) = 25 + 20 − 12 = 33 students",
    s1e2ans2: "Neither = 40 − 33 = 7 students",

    s1e3q: "Given n(A) = 15, n(B) = 12, n(A ∩ B) = 5. Find n(A ∪ B)!",
    s1e3ans: "n(A ∪ B) = 15 + 12 − 5 = 22",

    s2defPre: "The intersection of sets A and B, written",
    s2defPost: "is the set of members that are in A and also in B simultaneously.",
    s2formula: "📐 Definition:",
    s2tip: "💡 Tip: Key word for 'intersection' = 'and'. Only members found in both sets qualify!",
    s2vennTitle: "A ∩ B (center shaded)",
    s2table: ["Set", "Members", "Note"],
    s2rows: [
      ["A = {1,2,3,4}", "1,2,3,4", "first set"],
      ["B = {3,4,5,6}", "3,4,5,6", "second set"],
      ["A ∩ B", "3,4", "only those in both"],
    ],

    s2e1q: "Given P = {multiples of 3 from 1–20} and Q = {multiples of 4 from 1–20}. Find P ∩ Q!",
    s2e1s1: "Step 1 — List members:",
    s2e1pMath: "P = \\{3, 6, 9, 12, 15, 18\\}",
    s2e1qMath: "Q = \\{4, 8, 12, 16, 20\\}",
    s2e1s2: "Step 2 — Intersection (in both):",
    s2e1ans: "P ∩ Q = {12}",
    s2e1note: "Only 12 is a multiple of both 3 and 4.",

    s2e2q: "A survey of 40 students: 20 drink tea daily, 18 drink coffee daily, 5 drink neither. How many drink both?",
    s2e2s1: "Step 1 — At least one:",
    s2e2s2: "Step 2 — Use union formula:",
    s2e2ans1: "n(T ∪ C) = 40 − 5 = 35",
    s2e2ans2: "n(T ∩ C) = n(T) + n(C) − n(T ∪ C) = 20 + 18 − 35 = 3 students",

    s2e3q: "Given n(A ∪ B) = 30, n(A) = 20, n(B) = 18. Find n(A ∩ B)!",
    s2e3ans: "n(A ∩ B) = n(A) + n(B) − n(A ∪ B) = 20 + 18 − 30 = 8",

    s3defPre: "The set difference A minus B, written",
    s3defPost: "is the set of members in A that are NOT in B.",
    s3formula: "📐 Definition:",
    s3tip: "💡 Tip: A − B ≠ B − A! Set difference is not commutative. The first set is the 'base'; the second is 'subtracted'.",
    s3vennABTitle: "A − B (left only shaded)",
    s3vennBATitle: "B − A (right only shaded)",
    s3table: ["Expression", "Members", "Explanation"],
    s3rows: [
      ["A = {1,2,3,4,5}", "1,2,3,4,5", "first set"],
      ["B = {3,4,5,6,7}", "3,4,5,6,7", "second set"],
      ["A − B", "1,2", "in A, not in B"],
      ["B − A", "6,7", "in B, not in A"],
    ],

    s3e1q: "Given A = {vowels} and B = {a,b,c,d,e}. Find A − B and B − A!",
    s3e1s1: "A = {a,e,i,o,u},  B = {a,b,c,d,e}",
    s3e1ans1: "A − B = {i,o,u}  (vowels not in B)",
    s3e1ans2: "B − A = {b,c,d}  (members of B that are not vowels)",

    s3e2q: "S = {1–15}, P = {multiples of 3}, Q = {multiples of 5}. Find P−Q, Q−P, and (P−Q) ∪ (Q−P)!",
    s3e2s1: "Step 1 — List members:",
    s3e2pMath: "P = \\{3, 6, 9, 12, 15\\}",
    s3e2qMath: "Q = \\{5, 10, 15\\}",
    s3e2ans1: "P − Q = {3, 6, 9, 12}",
    s3e2ans2: "Q − P = {5, 10}",
    s3e2ans3: "(P−Q) ∪ (Q−P) = {3,5,6,9,10,12}  ← Symmetric Difference",

    s3e3q: "If n(A) = 20, n(B) = 15, and n(A ∩ B) = 8, find n(A−B) and n(B−A).",
    s3e3ans1: "n(A − B) = n(A) − n(A ∩ B) = 20 − 8 = 12",
    s3e3ans2: "n(B − A) = n(B) − n(A ∩ B) = 15 − 8 = 7",

    s4defPre: "The complement of set A, written",
    s4defMid: "or",
    s4defPost: "is the set of all members of the universal set S that are NOT in A.",
    s4formula: "📐 Formula:",
    s4tip: "💡 Tip: n(A) + n(Aᶜ) = n(S). A set and its complement always complete the universal set!",
    s4vennTitle: "Aᶜ (outside A shaded)",
    s4table: ["Notation", "Meaning", "Example (S = {1..10})"],
    s4rows: [
      ["A = {2,4,6,8,10}", "even numbers", "n(A) = 5"],
      ["Aᶜ", "members of S not in A", "{1,3,5,7,9}, n(Aᶜ) = 5"],
      ["n(A) + n(Aᶜ)", "= n(S)", "5 + 5 = 10 ✓"],
    ],

    s4e1q: "S = {1,2,...,10}, A = {prime numbers}. Find Aᶜ!",
    s4e1s1: "A = {2,3,5,7}",
    s4e1ans: "Aᶜ = {1,4,6,8,9,10}  ← members of S that are not prime",

    s4e2q: "S = {letters in MATHEMATICS}, B = {vowels}. Find Bᶜ!",
    s4e2s1: "S = {M,A,T,H,E,I,C,S} (unique), B = {A,E,I}",
    s4e2ans: "Bᶜ = {M,T,H,C,S}  ← consonants in S",

    s4e3q: "n(S) = 50, n(A) = 30, n(B) = 25, n(A ∩ B) = 10. Find n(Aᶜ), n(Bᶜ), and n((A ∪ B)ᶜ)!",
    s4e3s1: "n(Aᶜ) = n(S) − n(A) = 50 − 30 = 20",
    s4e3s2: "n(Bᶜ) = n(S) − n(B) = 50 − 25 = 25",
    s4e3s3: "n(A ∪ B) = 30 + 25 − 10 = 45",
    s4e3ans: "n((A ∪ B)ᶜ) = n(S) − n(A ∪ B) = 50 − 45 = 5",
  },

  ja: {
    title: "ベン図上の集合の演算",
    subtitle: "和集合 · 共通部分 · 差集合 · 補集合",
    breadcrumb: "中学1年 · 集合 · 数学教材",
    back: "集合に戻る",
    easy: "基本", medium: "標準", hard: "発展",
    summary: "📌 まとめ",
    problems: "📝 練習問題と解説",
    solution: "解説",
    step: "ステップ",
    example: "例題",

    sub1: "第1節：和集合 — A ∪ B",
    sub2: "第2節：共通部分 — A ∩ B",
    sub3: "第3節：差集合 — A − B",
    sub4: "第4節：補集合 — Aᶜ",

    s1defPre: "AとBの和集合を",
    s1defPost: "と書き、A、B、またはその両方に属するすべての要素の集合です。",
    s1formula: "📐 濃度の公式：",
    s1tip: "💡 コツ：「和集合」のキーワード = 「または」。2つの容器の中身を重複なしに一つにまとめます！",
    s1vennTitle: "A ∪ B（両方の円が塗られている）",
    s1table: ["集合", "要素", "説明"],
    s1rows: [
      ["A = {1,2,3,4}", "1,2,3,4", "第一の集合"],
      ["B = {3,4,5,6}", "3,4,5,6", "第二の集合"],
      ["A ∪ B", "1,2,3,4,5,6", "すべての要素、重複なし"],
    ],

    s1e1q: "A = {10以下の素数}、B = {10以下の奇数}。A ∪ B を求めなさい！",
    s1e1s1: "ステップ1 — 要素を列挙：",
    s1e1aMath: "A = \\{2, 3, 5, 7\\}",
    s1e1bMath: "B = \\{1, 3, 5, 7, 9\\}",
    s1e1s2: "ステップ2 — 和集合（重複なし）：",
    s1e1ans: "A ∪ B = {1, 2, 3, 5, 7, 9}",
    s1e1note: "3、5、7は両方に属するが、一度だけ書く。",

    s1e2q: "40人の生徒のうち、25人がスポーツ好き、20人が音楽好き、12人が両方好き。n(S ∪ M) とどちらも好きでない人数を求めなさい。",
    s1e2s1: "ステップ1 — 和集合：",
    s1e2s2: "ステップ2 — どちらも好きでない人：",
    s1e2ans1: "n(S ∪ M) = 25 + 20 − 12 = 33人",
    s1e2ans2: "どちらも好きでない = 40 − 33 = 7人",

    s1e3q: "n(A) = 15、n(B) = 12、n(A ∩ B) = 5 のとき、n(A ∪ B) を求めなさい！",
    s1e3ans: "n(A ∪ B) = 15 + 12 − 5 = 22",

    s2defPre: "AとBの共通部分を",
    s2defPost: "と書き、AとBの両方に同時に属する要素の集合です。",
    s2formula: "📐 定義：",
    s2tip: "💡 コツ：「共通部分」のキーワード = 「かつ」。両方の集合に同時に属する要素だけが入ります！",
    s2vennTitle: "A ∩ B（中央が塗られている）",
    s2table: ["集合", "要素", "説明"],
    s2rows: [
      ["A = {1,2,3,4}", "1,2,3,4", "第一の集合"],
      ["B = {3,4,5,6}", "3,4,5,6", "第二の集合"],
      ["A ∩ B", "3,4", "両方に属するもののみ"],
    ],

    s2e1q: "P = {1〜20の3の倍数}、Q = {1〜20の4の倍数}。P ∩ Q を求めなさい！",
    s2e1s1: "ステップ1 — 要素を列挙：",
    s2e1pMath: "P = \\{3, 6, 9, 12, 15, 18\\}",
    s2e1qMath: "Q = \\{4, 8, 12, 16, 20\\}",
    s2e1s2: "ステップ2 — 共通部分（両方にある要素）：",
    s2e1ans: "P ∩ Q = {12}",
    s2e1note: "3の倍数かつ4の倍数は12だけ。",

    s2e2q: "40人への調査：20人が毎日お茶、18人が毎日コーヒー、5人がどちらも飲まない。両方飲む人数を求めなさい。",
    s2e2s1: "ステップ1 — 少なくとも一方：",
    s2e2s2: "ステップ2 — 和集合の公式を使う：",
    s2e2ans1: "n(T ∪ C) = 40 − 5 = 35",
    s2e2ans2: "n(T ∩ C) = 20 + 18 − 35 = 3人",

    s2e3q: "n(A ∪ B) = 30、n(A) = 20、n(B) = 18 のとき、n(A ∩ B) を求めなさい！",
    s2e3ans: "n(A ∩ B) = 20 + 18 − 30 = 8",

    s3defPre: "差集合 A マイナス B を",
    s3defPost: "と書き、Aに属するがBには属さない要素の集合です。",
    s3formula: "📐 定義：",
    s3tip: "💡 コツ：A − B ≠ B − A！差集合は可換ではありません。最初の集合が「ベース」です。",
    s3vennABTitle: "A − B（左のみ塗られている）",
    s3vennBATitle: "B − A（右のみ塗られている）",
    s3table: ["式", "要素", "説明"],
    s3rows: [
      ["A = {1,2,3,4,5}", "1,2,3,4,5", "第一の集合"],
      ["B = {3,4,5,6,7}", "3,4,5,6,7", "第二の集合"],
      ["A − B", "1,2", "AにあってBにない"],
      ["B − A", "6,7", "BにあってAにない"],
    ],

    s3e1q: "A = {母音}、B = {a,b,c,d,e}。A − B と B − A を求めなさい！",
    s3e1s1: "A = {a,e,i,o,u}、B = {a,b,c,d,e}",
    s3e1ans1: "A − B = {i,o,u}（Bにない母音）",
    s3e1ans2: "B − A = {b,c,d}（母音でないBの要素）",

    s3e2q: "S = {1〜15}、P = {3の倍数}、Q = {5の倍数}。P−Q、Q−P、(P−Q) ∪ (Q−P) を求めなさい！",
    s3e2s1: "ステップ1 — 要素を列挙：",
    s3e2pMath: "P = \\{3, 6, 9, 12, 15\\}",
    s3e2qMath: "Q = \\{5, 10, 15\\}",
    s3e2ans1: "P − Q = {3, 6, 9, 12}",
    s3e2ans2: "Q − P = {5, 10}",
    s3e2ans3: "(P−Q) ∪ (Q−P) = {3,5,6,9,10,12}  ← 対称差",

    s3e3q: "n(A) = 20、n(B) = 15、n(A ∩ B) = 8 のとき、n(A−B) と n(B−A) を求めなさい。",
    s3e3ans1: "n(A − B) = 20 − 8 = 12",
    s3e3ans2: "n(B − A) = 15 − 8 = 7",

    s4defPre: "集合Aの補集合を",
    s4defMid: "または",
    s4defPost: "と書き、全体集合Sのうち、Aに属さないすべての要素の集合です。",
    s4formula: "📐 公式：",
    s4tip: "💡 コツ：n(A) + n(Aᶜ) = n(S)。集合とその補集合は常に全体集合を完成させます！",
    s4vennTitle: "Aᶜ（Aの外側が塗られている）",
    s4table: ["記法", "意味", "例（S = {1..10}）"],
    s4rows: [
      ["A = {2,4,6,8,10}", "偶数", "n(A) = 5"],
      ["Aᶜ", "SのうちAにない要素", "{1,3,5,7,9}、n(Aᶜ) = 5"],
      ["n(A) + n(Aᶜ)", "= n(S)", "5 + 5 = 10 ✓"],
    ],

    s4e1q: "S = {1,2,...,10}、A = {素数}。Aᶜ を求めなさい！",
    s4e1s1: "A = {2,3,5,7}",
    s4e1ans: "Aᶜ = {1,4,6,8,9,10}  ← 素数でないSの要素",

    s4e2q: "S = {MATEMATIKAという語の文字}、B = {母音}。Bᶜ を求めなさい！",
    s4e2s1: "S = {M,A,T,E,I,K}（重複なし）、B = {A,E,I}",
    s4e2ans: "Bᶜ = {M,T,K}  ← Sの子音",

    s4e3q: "n(S)=50、n(A)=30、n(B)=25、n(A∩B)=10。n(Aᶜ)、n(Bᶜ)、n((A∪B)ᶜ) を求めなさい！",
    s4e3s1: "n(Aᶜ) = 50 − 30 = 20",
    s4e3s2: "n(Bᶜ) = 50 − 25 = 25",
    s4e3s3: "n(A ∪ B) = 30 + 25 − 10 = 45",
    s4e3ans: "n((A∪B)ᶜ) = 50 − 45 = 5",
  },
  "ms-MY": {
    title: "OPERASI SET PADA RAJAH VENN",
    subtitle: "Kesatuan · Persilangan · Beza · Pelengkap",
    breadcrumb: "Tingkatan 1 · Set · Matematik",
    back: "Kembali ke Set",
    easy: "Mudah", medium: "Sederhana", hard: "Sukar",
    summary: "📌 Ringkasan",
    problems: "📝 Soalan Latihan & Penyelesaian",
    solution: "PENYELESAIAN",
    step: "Langkah",
    example: "Contoh",

    sub1: "Bahagian 1: Kesatuan — A ∪ B",
    sub2: "Bahagian 2: Persilangan — A ∩ B",
    sub3: "Bahagian 3: Beza Set — A − B",
    sub4: "Bahagian 4: Pelengkap — Aᶜ",

    s1defPre: "Kesatuan set A dan B, ditulis",
    s1defPost: "ialah set semua ahli dalam A, dalam B, atau dalam kedua-duanya.",
    s1formula: "📐 Rumus Kardinal:",
    s1tip: "💡 Petua: Kata kunci bagi 'kesatuan' = 'atau'. Gabungkan semuanya daripada kedua-dua bekas — tanpa pengulangan!",
    s1vennTitle: "A ∪ B (kedua-dua bulatan berlorek)",
    s1table: ["Set", "Ahli", "Catatan"],
    s1rows: [
      ["A = {1,2,3,4}", "1,2,3,4", "set pertama"],
      ["B = {3,4,5,6}", "3,4,5,6", "set kedua"],
      ["A ∪ B", "1,2,3,4,5,6", "semua ahli, tanpa pengulangan"],
    ],

    s1e1q: "Diberi A = {nombor perdana ≤ 10} dan B = {nombor ganjil ≤ 10}. Cari A ∪ B!",
    s1e1s1: "Langkah 1 — Senaraikan ahli:",
    s1e1aMath: "A = \\{2, 3, 5, 7\\}",
    s1e1bMath: "B = \\{1, 3, 5, 7, 9\\}",
    s1e1s2: "Langkah 2 — Kesatuan (semua, tanpa pengulangan):",
    s1e1ans: "A ∪ B = {1, 2, 3, 5, 7, 9}",
    s1e1note: "Ahli 3, 5, 7 terdapat dalam kedua-duanya — ditulis sekali sahaja.",

    s1e2q: "Daripada 40 murid, 25 suka sukan (S), 20 suka muzik (M), dan 12 suka kedua-duanya. Berapa orang dalam S ∪ M dan berapa orang tidak suka kedua-duanya?",
    s1e2s1: "Langkah 1 — Kesatuan:",
    s1e2s2: "Langkah 2 — Tidak suka kedua-duanya:",
    s1e2ans1: "n(S ∪ M) = 25 + 20 − 12 = 33 murid",
    s1e2ans2: "Tidak suka kedua-duanya = 40 − 33 = 7 murid",

    s1e3q: "Diberi n(A) = 15, n(B) = 12, n(A ∩ B) = 5. Cari n(A ∪ B)!",
    s1e3ans: "n(A ∪ B) = 15 + 12 − 5 = 22",

    s2defPre: "Persilangan set A dan B, ditulis",
    s2defPost: "ialah set ahli yang berada dalam A dan juga dalam B serentak.",
    s2formula: "📐 Takrif:",
    s2tip: "💡 Petua: Kata kunci bagi 'persilangan' = 'dan'. Hanya ahli yang terdapat dalam kedua-dua set layak!",
    s2vennTitle: "A ∩ B (bahagian tengah berlorek)",
    s2table: ["Set", "Ahli", "Catatan"],
    s2rows: [
      ["A = {1,2,3,4}", "1,2,3,4", "set pertama"],
      ["B = {3,4,5,6}", "3,4,5,6", "set kedua"],
      ["A ∩ B", "3,4", "hanya yang ada dalam kedua-duanya"],
    ],

    s2e1q: "Diberi P = {gandaan 3 dari 1–20} dan Q = {gandaan 4 dari 1–20}. Cari P ∩ Q!",
    s2e1s1: "Langkah 1 — Senaraikan ahli:",
    s2e1pMath: "P = \\{3, 6, 9, 12, 15, 18\\}",
    s2e1qMath: "Q = \\{4, 8, 12, 16, 20\\}",
    s2e1s2: "Langkah 2 — Persilangan (dalam kedua-duanya):",
    s2e1ans: "P ∩ Q = {12}",
    s2e1note: "Hanya 12 ialah gandaan 3 dan 4.",

    s2e2q: "Satu tinjauan terhadap 40 murid: 20 minum teh setiap hari, 18 minum kopi setiap hari, 5 tidak minum kedua-duanya. Berapa orang minum kedua-duanya?",
    s2e2s1: "Langkah 1 — Sekurang-kurangnya satu:",
    s2e2s2: "Langkah 2 — Gunakan rumus kesatuan:",
    s2e2ans1: "n(T ∪ C) = 40 − 5 = 35",
    s2e2ans2: "n(T ∩ C) = n(T) + n(C) − n(T ∪ C) = 20 + 18 − 35 = 3 murid",

    s2e3q: "Diberi n(A ∪ B) = 30, n(A) = 20, n(B) = 18. Cari n(A ∩ B)!",
    s2e3ans: "n(A ∩ B) = n(A) + n(B) − n(A ∪ B) = 20 + 18 − 30 = 8",

    s3defPre: "Beza set A tolak B, ditulis",
    s3defPost: "ialah set ahli dalam A yang TIDAK terdapat dalam B.",
    s3formula: "📐 Takrif:",
    s3tip: "💡 Petua: A − B ≠ B − A! Beza set tidak kalis tukar tertib. Set pertama ialah 'asas'; set kedua ialah yang 'ditolak'.",
    s3vennABTitle: "A − B (hanya kiri berlorek)",
    s3vennBATitle: "B − A (hanya kanan berlorek)",
    s3table: ["Ungkapan", "Ahli", "Penjelasan"],
    s3rows: [
      ["A = {1,2,3,4,5}", "1,2,3,4,5", "set pertama"],
      ["B = {3,4,5,6,7}", "3,4,5,6,7", "set kedua"],
      ["A − B", "1,2", "dalam A, tiada dalam B"],
      ["B − A", "6,7", "dalam B, tiada dalam A"],
    ],

    s3e1q: "Diberi A = {vokal} dan B = {a,b,c,d,e}. Cari A − B dan B − A!",
    s3e1s1: "A = {a,e,i,o,u},  B = {a,b,c,d,e}",
    s3e1ans1: "A − B = {i,o,u}  (vokal yang tiada dalam B)",
    s3e1ans2: "B − A = {b,c,d}  (ahli B yang bukan vokal)",

    s3e2q: "S = {1–15}, P = {gandaan 3}, Q = {gandaan 5}. Cari P−Q, Q−P, dan (P−Q) ∪ (Q−P)!",
    s3e2s1: "Langkah 1 — Senaraikan ahli:",
    s3e2pMath: "P = \\{3, 6, 9, 12, 15\\}",
    s3e2qMath: "Q = \\{5, 10, 15\\}",
    s3e2ans1: "P − Q = {3, 6, 9, 12}",
    s3e2ans2: "Q − P = {5, 10}",
    s3e2ans3: "(P−Q) ∪ (Q−P) = {3,5,6,9,10,12}  ← Beza Simetri",

    s3e3q: "Jika n(A) = 20, n(B) = 15, dan n(A ∩ B) = 8, cari n(A−B) dan n(B−A).",
    s3e3ans1: "n(A − B) = n(A) − n(A ∩ B) = 20 − 8 = 12",
    s3e3ans2: "n(B − A) = n(B) − n(A ∩ B) = 15 − 8 = 7",

    s4defPre: "Pelengkap set A, ditulis",
    s4defMid: "atau",
    s4defPost: "ialah set semua ahli set semesta S yang TIDAK terdapat dalam A.",
    s4formula: "📐 Rumus:",
    s4tip: "💡 Petua: n(A) + n(Aᶜ) = n(S). Sesuatu set dan pelengkapnya sentiasa melengkapkan set semesta!",
    s4vennTitle: "Aᶜ (luar A berlorek)",
    s4table: ["Tatatanda", "Maksud", "Contoh (S = {1..10})"],
    s4rows: [
      ["A = {2,4,6,8,10}", "nombor genap", "n(A) = 5"],
      ["Aᶜ", "ahli S yang tiada dalam A", "{1,3,5,7,9}, n(Aᶜ) = 5"],
      ["n(A) + n(Aᶜ)", "= n(S)", "5 + 5 = 10 ✓"],
    ],

    s4e1q: "S = {1,2,...,10}, A = {nombor perdana}. Cari Aᶜ!",
    s4e1s1: "A = {2,3,5,7}",
    s4e1ans: "Aᶜ = {1,4,6,8,9,10}  ← ahli S yang bukan perdana",

    s4e2q: "S = {huruf dalam MATHEMATICS}, B = {vokal}. Cari Bᶜ!",
    s4e2s1: "S = {M,A,T,H,E,I,C,S} (unik), B = {A,E,I}",
    s4e2ans: "Bᶜ = {M,T,H,C,S}  ← konsonan dalam S",

    s4e3q: "n(S) = 50, n(A) = 30, n(B) = 25, n(A ∩ B) = 10. Cari n(Aᶜ), n(Bᶜ), dan n((A ∪ B)ᶜ)!",
    s4e3s1: "n(Aᶜ) = n(S) − n(A) = 50 − 30 = 20",
    s4e3s2: "n(Bᶜ) = n(S) − n(B) = 50 − 25 = 25",
    s4e3s3: "n(A ∪ B) = 30 + 25 − 10 = 45",
    s4e3ans: "n((A ∪ B)ᶜ) = n(S) − n(A ∪ B) = 50 − 45 = 5",
  },
  "zh-CN": {
    title: "维恩图上的集合运算",
    subtitle: "并集 · 交集 · 差集 · 补集",
    breadcrumb: "七年级 · 集合 · 数学",
    back: "返回集合",
    easy: "简单", medium: "中等", hard: "困难",
    summary: "📌 要点",
    problems: "📝 练习题与解答",
    solution: "解答",
    step: "步骤",
    example: "例题",

    sub1: "第1节：并集 — A ∪ B",
    sub2: "第2节：交集 — A ∩ B",
    sub3: "第3节：差集 — A − B",
    sub4: "第4节：补集 — Aᶜ",

    s1defPre: "集合A和B的并集，记作",
    s1defPost: "是属于A、属于B或同时属于两者的所有元素的集合。",
    s1formula: "📐 基数公式：",
    s1tip: "💡 小贴士：“并集”的关键词是“或”。把两个容器里的全部东西合在一起——不重复！",
    s1vennTitle: "A ∪ B（两个圆都涂色）",
    s1table: ["集合", "元素", "备注"],
    s1rows: [
      ["A = {1,2,3,4}", "1,2,3,4", "第一个集合"],
      ["B = {3,4,5,6}", "3,4,5,6", "第二个集合"],
      ["A ∪ B", "1,2,3,4,5,6", "所有元素，不重复"],
    ],

    s1e1q: "已知 A = {≤ 10的质数}，B = {≤ 10的奇数}。求 A ∪ B！",
    s1e1s1: "第1步——列出元素：",
    s1e1aMath: "A = \\{2, 3, 5, 7\\}",
    s1e1bMath: "B = \\{1, 3, 5, 7, 9\\}",
    s1e1s2: "第2步——并集（全部，不重复）：",
    s1e1ans: "A ∪ B = {1, 2, 3, 5, 7, 9}",
    s1e1note: "元素3、5、7同时出现在两个集合中——只写一次。",

    s1e2q: "40名学生中，25人喜欢运动（S），20人喜欢音乐（M），12人两者都喜欢。S ∪ M 有多少人？有多少人两者都不喜欢？",
    s1e2s1: "第1步——并集：",
    s1e2s2: "第2步——两者都不喜欢：",
    s1e2ans1: "n(S ∪ M) = 25 + 20 − 12 = 33名学生",
    s1e2ans2: "两者都不喜欢 = 40 − 33 = 7名学生",

    s1e3q: "已知 n(A) = 15，n(B) = 12，n(A ∩ B) = 5。求 n(A ∪ B)！",
    s1e3ans: "n(A ∪ B) = 15 + 12 − 5 = 22",

    s2defPre: "集合A和B的交集，记作",
    s2defPost: "是同时属于A和B的元素的集合。",
    s2formula: "📐 定义：",
    s2tip: "💡 小贴士：“交集”的关键词是“且”。只有同时在两个集合里的元素才算！",
    s2vennTitle: "A ∩ B（中间涂色）",
    s2table: ["集合", "元素", "备注"],
    s2rows: [
      ["A = {1,2,3,4}", "1,2,3,4", "第一个集合"],
      ["B = {3,4,5,6}", "3,4,5,6", "第二个集合"],
      ["A ∩ B", "3,4", "只取同时属于两者的"],
    ],

    s2e1q: "已知 P = {1–20中3的倍数}，Q = {1–20中4的倍数}。求 P ∩ Q！",
    s2e1s1: "第1步——列出元素：",
    s2e1pMath: "P = \\{3, 6, 9, 12, 15, 18\\}",
    s2e1qMath: "Q = \\{4, 8, 12, 16, 20\\}",
    s2e1s2: "第2步——交集（同时属于两者）：",
    s2e1ans: "P ∩ Q = {12}",
    s2e1note: "只有12既是3的倍数又是4的倍数。",

    s2e2q: "对40名学生的调查：20人每天喝茶，18人每天喝咖啡，5人两者都不喝。有多少人两者都喝？",
    s2e2s1: "第1步——至少喝一种：",
    s2e2s2: "第2步——使用并集公式：",
    s2e2ans1: "n(T ∪ C) = 40 − 5 = 35",
    s2e2ans2: "n(T ∩ C) = n(T) + n(C) − n(T ∪ C) = 20 + 18 − 35 = 3名学生",

    s2e3q: "已知 n(A ∪ B) = 30，n(A) = 20，n(B) = 18。求 n(A ∩ B)！",
    s2e3ans: "n(A ∩ B) = n(A) + n(B) − n(A ∪ B) = 20 + 18 − 30 = 8",

    s3defPre: "集合A与B的差集，记作",
    s3defPost: "是属于A但不属于B的元素的集合。",
    s3formula: "📐 定义：",
    s3tip: "💡 小贴士：A − B ≠ B − A！差集不满足交换律。第一个集合是“被减集”，第二个是“减去的集合”。",
    s3vennABTitle: "A − B（仅左边涂色）",
    s3vennBATitle: "B − A（仅右边涂色）",
    s3table: ["表达式", "元素", "说明"],
    s3rows: [
      ["A = {1,2,3,4,5}", "1,2,3,4,5", "第一个集合"],
      ["B = {3,4,5,6,7}", "3,4,5,6,7", "第二个集合"],
      ["A − B", "1,2", "属于A，不属于B"],
      ["B − A", "6,7", "属于B，不属于A"],
    ],

    s3e1q: "已知 A = {元音字母}，B = {a,b,c,d,e}。求 A − B 和 B − A！",
    s3e1s1: "A = {a,e,i,o,u},  B = {a,b,c,d,e}",
    s3e1ans1: "A − B = {i,o,u}  （不在B中的元音字母）",
    s3e1ans2: "B − A = {b,c,d}  （B中不是元音的元素）",

    s3e2q: "S = {1–15}，P = {3的倍数}，Q = {5的倍数}。求 P−Q，Q−P 和 (P−Q) ∪ (Q−P)！",
    s3e2s1: "第1步——列出元素：",
    s3e2pMath: "P = \\{3, 6, 9, 12, 15\\}",
    s3e2qMath: "Q = \\{5, 10, 15\\}",
    s3e2ans1: "P − Q = {3, 6, 9, 12}",
    s3e2ans2: "Q − P = {5, 10}",
    s3e2ans3: "(P−Q) ∪ (Q−P) = {3,5,6,9,10,12}  ← 对称差",

    s3e3q: "若 n(A) = 20，n(B) = 15，n(A ∩ B) = 8，求 n(A−B) 和 n(B−A)。",
    s3e3ans1: "n(A − B) = n(A) − n(A ∩ B) = 20 − 8 = 12",
    s3e3ans2: "n(B − A) = n(B) − n(A ∩ B) = 15 − 8 = 7",

    s4defPre: "集合A的补集，记作",
    s4defMid: "或",
    s4defPost: "是全集S中所有不属于A的元素的集合。",
    s4formula: "📐 公式：",
    s4tip: "💡 小贴士：n(A) + n(Aᶜ) = n(S)。一个集合与它的补集总能补全全集！",
    s4vennTitle: "Aᶜ（A的外部涂色）",
    s4table: ["记号", "含义", "示例（S = {1..10}）"],
    s4rows: [
      ["A = {2,4,6,8,10}", "偶数", "n(A) = 5"],
      ["Aᶜ", "S中不属于A的元素", "{1,3,5,7,9}, n(Aᶜ) = 5"],
      ["n(A) + n(Aᶜ)", "= n(S)", "5 + 5 = 10 ✓"],
    ],

    s4e1q: "S = {1,2,...,10}，A = {质数}。求 Aᶜ！",
    s4e1s1: "A = {2,3,5,7}",
    s4e1ans: "Aᶜ = {1,4,6,8,9,10}  ← S中不是质数的元素",

    s4e2q: "S = {MATHEMATICS中的字母}，B = {元音字母}。求 Bᶜ！",
    s4e2s1: "S = {M,A,T,H,E,I,C,S}（去重），B = {A,E,I}",
    s4e2ans: "Bᶜ = {M,T,H,C,S}  ← S中的辅音字母",

    s4e3q: "n(S) = 50，n(A) = 30，n(B) = 25，n(A ∩ B) = 10。求 n(Aᶜ)，n(Bᶜ) 和 n((A ∪ B)ᶜ)！",
    s4e3s1: "n(Aᶜ) = n(S) − n(A) = 50 − 30 = 20",
    s4e3s2: "n(Bᶜ) = n(S) − n(B) = 50 − 25 = 25",
    s4e3s3: "n(A ∪ B) = 30 + 25 − 10 = 45",
    s4e3ans: "n((A ∪ B)ᶜ) = n(S) − n(A ∪ B) = 50 − 45 = 5",
  },
  "ru": {
    title: "ОПЕРАЦИИ НАД МНОЖЕСТВАМИ НА ДИАГРАММАХ ВЕННА",
    subtitle: "Объединение · Пересечение · Разность · Дополнение",
    breadcrumb: "7 класс · Множества · Математика",
    back: "Назад к множествам",
    easy: "Легко", medium: "Средне", hard: "Сложно",
    summary: "📌 Кратко",
    problems: "📝 Задачи для практики и решения",
    solution: "РЕШЕНИЕ",
    step: "Шаг",
    example: "Пример",

    sub1: "Раздел 1: Объединение — A ∪ B",
    sub2: "Раздел 2: Пересечение — A ∩ B",
    sub3: "Раздел 3: Разность — A − B",
    sub4: "Раздел 4: Дополнение — Aᶜ",

    s1defPre: "Объединение множеств A и B, записывается",
    s1defPost: "— это множество всех элементов, которые есть в A, в B или в обоих.",
    s1formula: "📐 Формула мощности:",
    s1tip: "💡 Совет: ключевое слово для «объединения» — «или». Соберите всё из обеих коробок — без повторов!",
    s1vennTitle: "A ∪ B (оба круга закрашены)",
    s1table: ["Множество", "Элементы", "Примечание"],
    s1rows: [
      ["A = {1,2,3,4}", "1,2,3,4", "первое множество"],
      ["B = {3,4,5,6}", "3,4,5,6", "второе множество"],
      ["A ∪ B", "1,2,3,4,5,6", "все элементы, без повторов"],
    ],

    s1e1q: "Даны A = {простые числа ≤ 10} и B = {нечётные числа ≤ 10}. Найдите A ∪ B!",
    s1e1s1: "Шаг 1 — Выписываем элементы:",
    s1e1aMath: "A = \\{2, 3, 5, 7\\}",
    s1e1bMath: "B = \\{1, 3, 5, 7, 9\\}",
    s1e1s2: "Шаг 2 — Объединение (всё, без повторов):",
    s1e1ans: "A ∪ B = {1, 2, 3, 5, 7, 9}",
    s1e1note: "Элементы 3, 5, 7 есть в обоих множествах — записываются один раз.",

    s1e2q: "Из 40 учеников 25 любят спорт (S), 20 — музыку (M), 12 — и то и другое. Сколько учеников в S ∪ M и сколько не любят ничего из этого?",
    s1e2s1: "Шаг 1 — Объединение:",
    s1e2s2: "Шаг 2 — Не любят ничего из этого:",
    s1e2ans1: "n(S ∪ M) = 25 + 20 − 12 = 33 ученика",
    s1e2ans2: "Не любят ничего = 40 − 33 = 7 учеников",

    s1e3q: "Дано n(A) = 15, n(B) = 12, n(A ∩ B) = 5. Найдите n(A ∪ B)!",
    s1e3ans: "n(A ∪ B) = 15 + 12 − 5 = 22",

    s2defPre: "Пересечение множеств A и B, записывается",
    s2defPost: "— это множество элементов, которые принадлежат и A, и B одновременно.",
    s2formula: "📐 Определение:",
    s2tip: "💡 Совет: ключевое слово для «пересечения» — «и». Подходят только элементы, которые есть в обоих множествах!",
    s2vennTitle: "A ∩ B (середина закрашена)",
    s2table: ["Множество", "Элементы", "Примечание"],
    s2rows: [
      ["A = {1,2,3,4}", "1,2,3,4", "первое множество"],
      ["B = {3,4,5,6}", "3,4,5,6", "второе множество"],
      ["A ∩ B", "3,4", "только те, что в обоих"],
    ],

    s2e1q: "Даны P = {числа, кратные 3, от 1 до 20} и Q = {числа, кратные 4, от 1 до 20}. Найдите P ∩ Q!",
    s2e1s1: "Шаг 1 — Выписываем элементы:",
    s2e1pMath: "P = \\{3, 6, 9, 12, 15, 18\\}",
    s2e1qMath: "Q = \\{4, 8, 12, 16, 20\\}",
    s2e1s2: "Шаг 2 — Пересечение (входят в оба):",
    s2e1ans: "P ∩ Q = {12}",
    s2e1note: "Только 12 кратно и 3, и 4.",

    s2e2q: "Опрос 40 учеников: 20 пьют чай каждый день, 18 — кофе каждый день, 5 не пьют ни то ни другое. Сколько пьют и то и другое?",
    s2e2s1: "Шаг 1 — Хотя бы что-то одно:",
    s2e2s2: "Шаг 2 — Используем формулу объединения:",
    s2e2ans1: "n(T ∪ C) = 40 − 5 = 35",
    s2e2ans2: "n(T ∩ C) = n(T) + n(C) − n(T ∪ C) = 20 + 18 − 35 = 3 ученика",

    s2e3q: "Дано n(A ∪ B) = 30, n(A) = 20, n(B) = 18. Найдите n(A ∩ B)!",
    s2e3ans: "n(A ∩ B) = n(A) + n(B) − n(A ∪ B) = 20 + 18 − 30 = 8",

    s3defPre: "Разность множеств A и B, записывается",
    s3defPost: "— это множество элементов A, которые НЕ принадлежат B.",
    s3formula: "📐 Определение:",
    s3tip: "💡 Совет: A − B ≠ B − A! Разность не обладает переместительным свойством. Первое множество — «основа», второе — «вычитаемое».",
    s3vennABTitle: "A − B (закрашена только левая часть)",
    s3vennBATitle: "B − A (закрашена только правая часть)",
    s3table: ["Выражение", "Элементы", "Пояснение"],
    s3rows: [
      ["A = {1,2,3,4,5}", "1,2,3,4,5", "первое множество"],
      ["B = {3,4,5,6,7}", "3,4,5,6,7", "второе множество"],
      ["A − B", "1,2", "в A, но не в B"],
      ["B − A", "6,7", "в B, но не в A"],
    ],

    s3e1q: "Даны A = {гласные} и B = {a,b,c,d,e}. Найдите A − B и B − A!",
    s3e1s1: "A = {a,e,i,o,u},  B = {a,b,c,d,e}",
    s3e1ans1: "A − B = {i,o,u}  (гласные, не входящие в B)",
    s3e1ans2: "B − A = {b,c,d}  (элементы B, не являющиеся гласными)",

    s3e2q: "S = {1–15}, P = {кратные 3}, Q = {кратные 5}. Найдите P−Q, Q−P и (P−Q) ∪ (Q−P)!",
    s3e2s1: "Шаг 1 — Выписываем элементы:",
    s3e2pMath: "P = \\{3, 6, 9, 12, 15\\}",
    s3e2qMath: "Q = \\{5, 10, 15\\}",
    s3e2ans1: "P − Q = {3, 6, 9, 12}",
    s3e2ans2: "Q − P = {5, 10}",
    s3e2ans3: "(P−Q) ∪ (Q−P) = {3,5,6,9,10,12}  ← Симметрическая разность",

    s3e3q: "Если n(A) = 20, n(B) = 15 и n(A ∩ B) = 8, найдите n(A−B) и n(B−A).",
    s3e3ans1: "n(A − B) = n(A) − n(A ∩ B) = 20 − 8 = 12",
    s3e3ans2: "n(B − A) = n(B) − n(A ∩ B) = 15 − 8 = 7",

    s4defPre: "Дополнение множества A, записывается",
    s4defMid: "или",
    s4defPost: "— это множество всех элементов универсального множества S, которые НЕ принадлежат A.",
    s4formula: "📐 Формула:",
    s4tip: "💡 Совет: n(A) + n(Aᶜ) = n(S). Множество и его дополнение всегда дополняют друг друга до универсального!",
    s4vennTitle: "Aᶜ (закрашено вне A)",
    s4table: ["Запись", "Смысл", "Пример (S = {1..10})"],
    s4rows: [
      ["A = {2,4,6,8,10}", "чётные числа", "n(A) = 5"],
      ["Aᶜ", "элементы S, не входящие в A", "{1,3,5,7,9}, n(Aᶜ) = 5"],
      ["n(A) + n(Aᶜ)", "= n(S)", "5 + 5 = 10 ✓"],
    ],

    s4e1q: "S = {1,2,...,10}, A = {простые числа}. Найдите Aᶜ!",
    s4e1s1: "A = {2,3,5,7}",
    s4e1ans: "Aᶜ = {1,4,6,8,9,10}  ← элементы S, не являющиеся простыми",

    s4e2q: "S = {буквы слова MATHEMATICS}, B = {гласные}. Найдите Bᶜ!",
    s4e2s1: "S = {M,A,T,H,E,I,C,S} (уникальные), B = {A,E,I}",
    s4e2ans: "Bᶜ = {M,T,H,C,S}  ← согласные в S",

    s4e3q: "n(S) = 50, n(A) = 30, n(B) = 25, n(A ∩ B) = 10. Найдите n(Aᶜ), n(Bᶜ) и n((A ∪ B)ᶜ)!",
    s4e3s1: "n(Aᶜ) = n(S) − n(A) = 50 − 30 = 20",
    s4e3s2: "n(Bᶜ) = n(S) − n(B) = 50 − 25 = 25",
    s4e3s3: "n(A ∪ B) = 30 + 25 − 10 = 45",
    s4e3ans: "n((A ∪ B)ᶜ) = n(S) − n(A ∪ B) = 50 − 45 = 5",
  },
};

/* ══════════════════════════════════════════════════════════
   SVG VENN COMPONENTS
══════════════════════════════════════════════════════════ */
type T = typeof translations.id;

const shadeColor = "rgba(250,204,21,0.30)";

const VennSvg = ({
  title,
  shadeLeft = false,
  shadeRight = false,
  shadeCenter = false,
  shadeOuter = false,
}: {
  title: string;
  shadeLeft?: boolean;
  shadeRight?: boolean;
  shadeCenter?: boolean;
  shadeOuter?: boolean;
}) => (
  <div className="flex flex-col items-center gap-1">
    <p className="text-xs font-mono text-yellow-300 text-center">{title}</p>
    <svg viewBox="0 0 260 150" className="w-full max-w-[220px] theme-venn-box">
      <rect x="4" y="4" width="252" height="142" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
      <text x="240" y="18" fontSize="11" fill="#64748b" fontFamily="monospace">S</text>
      {shadeOuter && <rect x="4" y="4" width="252" height="142" rx="8" fill="rgba(250,204,21,0.18)" />}
      {shadeLeft && <circle cx="100" cy="75" r="48" fill={shadeColor} />}
      {shadeRight && <circle cx="160" cy="75" r="48" fill={shadeColor} />}
      <circle cx="100" cy="75" r="48" fill="none" stroke="#38bdf8" strokeWidth="2" />
      <circle cx="160" cy="75" r="48" fill="none" stroke="#818cf8" strokeWidth="2" />
      {shadeCenter && !shadeLeft && !shadeRight && (
        <path d="M130,43 a48,48 0 0,1 0,64 a48,48 0 0,1 0,-64 Z" fill={shadeColor} />
      )}
      {(shadeLeft || shadeRight) && !shadeCenter && (
        <path d="M130,43 a48,48 0 0,1 0,64 a48,48 0 0,1 0,-64 Z" fill="#0f172a" stroke="none" />
      )}
      {shadeOuter && (
        <>
          <circle cx="100" cy="75" r="48" fill="#0f172a" opacity="0.7" />
          <circle cx="160" cy="75" r="48" fill="#0f172a" opacity="0.7" />
        </>
      )}
      <text x="84" y="72" textAnchor="middle" fontSize="12" fill="#bae6fd" fontFamily="monospace" fontWeight="bold">A</text>
      <text x="176" y="72" textAnchor="middle" fontSize="12" fill="#c7d2fe" fontFamily="monospace" fontWeight="bold">B</text>
    </svg>
  </div>
);

const VennComplement = ({ title }: { title: string }) => (
  <div className="flex flex-col items-center gap-1">
    <p className="text-xs font-mono text-yellow-300 text-center">{title}</p>
    <svg viewBox="0 0 220 140" className="w-full max-w-[200px] theme-venn-box">
      <rect x="4" y="4" width="212" height="132" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
      <rect x="4" y="4" width="212" height="132" rx="8" fill="rgba(250,204,21,0.22)" />
      <text x="200" y="18" fontSize="11" fill="#64748b" fontFamily="monospace">S</text>
      <circle cx="110" cy="70" r="45" fill="#0f172a" />
      <circle cx="110" cy="70" r="45" fill="none" stroke="#38bdf8" strokeWidth="2" />
      <text x="110" y="74" textAnchor="middle" fontSize="13" fill="#bae6fd" fontFamily="monospace" fontWeight="bold">A</text>
      <text x="30" y="30" fontSize="10" fill="#fde68a" fontFamily="monospace">Aᶜ</text>
    </svg>
  </div>
);

/* ══════════════════════════════════════════════════════════
   TABLE COMPONENT
══════════════════════════════════════════════════════════ */
const InfoTable = ({ head, rows }: { head: string[]; rows: string[][] }) => (
  <div className="overflow-x-auto rounded-lg border border-border">
    <table className="w-full text-sm font-body">
      <thead>
        <tr className="bg-primary/20">
          {head.map((h, i) => (
            <th key={i} className="px-3 py-2 text-left text-primary font-semibold text-xs">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} className={i % 2 === 0 ? "bg-slate-800/30" : "bg-slate-700/20"}>
            {row.map((cell, j) => (
              <td key={j} className="px-3 py-2 text-white/80 text-xs font-mono">{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/* ══════════════════════════════════════════════════════════
   ANSWER BOX
══════════════════════════════════════════════════════════ */
const AnsBox = ({ children }: { children: React.ReactNode }) => (
  <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3 font-mono text-yellow-300 text-sm">
    {children}
  </div>
);

/* ══════════════════════════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════════════════════════ */
const OperasiHimpunanPage = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const lang = language as "id" | "en" | "ja";
  const t = pickLang(translations, lang);

  const [expanded, setExpanded] = useState<string[]>(["union", "intersection", "difference", "complement"]);
  const toggle = (s: string) => {
    playPopSound();
    setExpanded((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));
  };

  const SH = ({ id, label, color }: { id: string; label: string; color: string }) => (
    <button onClick={() => toggle(id)} className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer">
      <div className="flex items-center gap-3">
        <Combine className={`w-5 h-5 ${color}`} />
        <span className="font-body font-semibold text-white">{label}</span>
      </div>
      {expanded.includes(id)
        ? <ChevronUp className="w-5 h-5 text-primary" />
        : <ChevronDown className="w-5 h-5 text-primary" />}
    </button>
  );

  const easyBadge   = <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded">{t.easy}</span>;
  const mediumBadge = <span className="bg-yellow-500/20 text-yellow-400 text-xs font-bold px-2 py-1 rounded">{t.medium}</span>;
  const hardBadge   = <span className="bg-red-500/20 text-red-400 text-xs font-bold px-2 py-1 rounded">{t.hard}</span>;

  return (
    <div className="relative min-h-screen flex flex-col items-center gradient-space overflow-hidden">
      <Starfield />
      <PageNavigation />
      <div className="relative z-10 max-w-3xl w-full px-4 py-10">
        <Combine className="w-10 h-10 text-primary mx-auto mb-3" />
        <h1 className="font-display text-base md:text-lg font-bold text-primary text-glow-cyan mb-2 text-center leading-snug">{t.title}</h1>
        <p className="text-white/50 text-xs text-center mb-1 font-body">{t.subtitle}</p>
        <p className="text-white/40 text-xs text-center mb-6 font-body">{t.breadcrumb}</p>

        <div className="flex flex-col gap-4 animate-slide-up">

          {/* ── SUB-BAB 1: UNION ── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SH id="union" label={t.sub1} color="text-sky-400" />
            {expanded.includes("union") && (
              <div className="px-5 pb-5 space-y-5">
                {/* Summary */}
                <div className="bg-sky-500/10 border border-sky-500/30 rounded-lg p-4 space-y-3">
                  <p className="font-body text-sm font-semibold text-sky-300">{t.summary}</p>
                  <p className="text-white/80 text-sm font-body">
                    {t.s1defPre} <InlineMath math="A \cup B" /> {t.s1defPost}
                  </p>
                  <p className="text-white/60 text-xs font-body">{t.s1formula}</p>
                  <div className="bg-sky-900/30 rounded-lg p-3 text-center">
                    <BlockMath math="n(A \cup B) = n(A) + n(B) - n(A \cap B)" />
                  </div>
                  <p className="text-white/60 text-xs italic font-body">{t.s1tip}</p>
                  <div className="flex justify-center">
                    <VennSvg title={t.s1vennTitle} shadeLeft shadeRight shadeCenter />
                  </div>
                  <InfoTable head={t.s1table} rows={t.s1rows} />
                </div>

                {/* Example Problems */}
                <p className="font-body text-sm font-semibold text-sky-300">{t.problems}</p>

                {/* E1 */}
                <div className="bg-slate-800/60 rounded-lg p-4 space-y-3">
                  <div className="flex items-center gap-2">{easyBadge}<span className="text-white font-body text-sm">{t.s1e1q}</span></div>
                  <div className="bg-slate-900/60 rounded p-3 space-y-2">
                    <p className="text-white/60 text-xs font-body">{t.s1e1s1}</p>
                    <BlockMath math={t.s1e1aMath} />
                    <BlockMath math={t.s1e1bMath} />
                    <p className="text-white/60 text-xs font-body">{t.s1e1s2}</p>
                    <AnsBox>{t.s1e1ans}</AnsBox>
                    <p className="text-white/50 text-xs font-body italic">{t.s1e1note}</p>
                  </div>
                </div>

                {/* E2 */}
                <div className="bg-slate-800/60 rounded-lg p-4 space-y-3">
                  <div className="flex items-center gap-2">{mediumBadge}<span className="text-white font-body text-sm">{t.s1e2q}</span></div>
                  <div className="bg-slate-900/60 rounded p-3 space-y-2">
                    <p className="text-white/60 text-xs font-body">{t.s1e2s1}</p>
                    <AnsBox>{t.s1e2ans1}</AnsBox>
                    <p className="text-white/60 text-xs font-body">{t.s1e2s2}</p>
                    <AnsBox>{t.s1e2ans2}</AnsBox>
                  </div>
                </div>

                {/* E3 */}
                <div className="bg-slate-800/60 rounded-lg p-4 space-y-2">
                  <div className="flex items-center gap-2">{hardBadge}<span className="text-white font-body text-sm">{t.s1e3q}</span></div>
                  <AnsBox>{t.s1e3ans}</AnsBox>
                </div>
              </div>
            )}
          </div>

          {/* ── SUB-BAB 2: INTERSECTION ── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SH id="intersection" label={t.sub2} color="text-indigo-400" />
            {expanded.includes("intersection") && (
              <div className="px-5 pb-5 space-y-5">
                <div className="bg-indigo-500/10 border border-indigo-500/30 rounded-lg p-4 space-y-3">
                  <p className="font-body text-sm font-semibold text-indigo-300">{t.summary}</p>
                  <p className="text-white/80 text-sm font-body">
                    {t.s2defPre} <InlineMath math="A \cap B" /> {t.s2defPost}
                  </p>
                  <p className="text-white/60 text-xs font-body">{t.s2formula}</p>
                  <div className="bg-indigo-900/30 rounded-lg p-3 text-center">
                    <BlockMath math="A \cap B = \{x \mid x \in A \ \land\  x \in B\}" />
                  </div>
                  <p className="text-white/60 text-xs italic font-body">{t.s2tip}</p>
                  <div className="flex justify-center">
                    <VennSvg title={t.s2vennTitle} shadeCenter />
                  </div>
                  <InfoTable head={t.s2table} rows={t.s2rows} />
                </div>

                <p className="font-body text-sm font-semibold text-indigo-300">{t.problems}</p>

                <div className="bg-slate-800/60 rounded-lg p-4 space-y-3">
                  <div className="flex items-center gap-2">{easyBadge}<span className="text-white font-body text-sm">{t.s2e1q}</span></div>
                  <div className="bg-slate-900/60 rounded p-3 space-y-2">
                    <p className="text-white/60 text-xs font-body">{t.s2e1s1}</p>
                    <BlockMath math={t.s2e1pMath} />
                    <BlockMath math={t.s2e1qMath} />
                    <p className="text-white/60 text-xs font-body">{t.s2e1s2}</p>
                    <AnsBox>{t.s2e1ans}</AnsBox>
                    <p className="text-white/50 text-xs font-body italic">{t.s2e1note}</p>
                  </div>
                </div>

                <div className="bg-slate-800/60 rounded-lg p-4 space-y-3">
                  <div className="flex items-center gap-2">{mediumBadge}<span className="text-white font-body text-sm">{t.s2e2q}</span></div>
                  <div className="bg-slate-900/60 rounded p-3 space-y-2">
                    <p className="text-white/60 text-xs font-body">{t.s2e2s1}</p>
                    <AnsBox>{t.s2e2ans1}</AnsBox>
                    <p className="text-white/60 text-xs font-body">{t.s2e2s2}</p>
                    <AnsBox>{t.s2e2ans2}</AnsBox>
                  </div>
                </div>

                <div className="bg-slate-800/60 rounded-lg p-4 space-y-2">
                  <div className="flex items-center gap-2">{hardBadge}<span className="text-white font-body text-sm">{t.s2e3q}</span></div>
                  <AnsBox>{t.s2e3ans}</AnsBox>
                </div>
              </div>
            )}
          </div>

          {/* ── SUB-BAB 3: SET DIFFERENCE ── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SH id="difference" label={t.sub3} color="text-amber-400" />
            {expanded.includes("difference") && (
              <div className="px-5 pb-5 space-y-5">
                <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4 space-y-3">
                  <p className="font-body text-sm font-semibold text-amber-300">{t.summary}</p>
                  <p className="text-white/80 text-sm font-body">
                    {t.s3defPre} <InlineMath math="A - B" /> {t.s3defPost}
                  </p>
                  <p className="text-white/60 text-xs font-body">{t.s3formula}</p>
                  <div className="bg-amber-900/30 rounded-lg p-3 text-center">
                    <BlockMath math="A - B = \{x \mid x \in A \ \land\  x \notin B\}" />
                  </div>
                  <p className="text-white/60 text-xs italic font-body">{t.s3tip}</p>
                  <div className="flex gap-4 justify-center flex-wrap">
                    <VennSvg title={t.s3vennABTitle} shadeLeft />
                    <VennSvg title={t.s3vennBATitle} shadeRight />
                  </div>
                  <InfoTable head={t.s3table} rows={t.s3rows} />
                </div>

                <p className="font-body text-sm font-semibold text-amber-300">{t.problems}</p>

                <div className="bg-slate-800/60 rounded-lg p-4 space-y-3">
                  <div className="flex items-center gap-2">{easyBadge}<span className="text-white font-body text-sm">{t.s3e1q}</span></div>
                  <div className="bg-slate-900/60 rounded p-3 space-y-2">
                    <p className="text-white/60 text-xs font-mono">{t.s3e1s1}</p>
                    <AnsBox>{t.s3e1ans1}</AnsBox>
                    <AnsBox>{t.s3e1ans2}</AnsBox>
                  </div>
                </div>

                <div className="bg-slate-800/60 rounded-lg p-4 space-y-3">
                  <div className="flex items-center gap-2">{mediumBadge}<span className="text-white font-body text-sm">{t.s3e2q}</span></div>
                  <div className="bg-slate-900/60 rounded p-3 space-y-2">
                    <p className="text-white/60 text-xs font-body">{t.s3e2s1}</p>
                    <BlockMath math={t.s3e2pMath} />
                    <BlockMath math={t.s3e2qMath} />
                    <AnsBox>{t.s3e2ans1}</AnsBox>
                    <AnsBox>{t.s3e2ans2}</AnsBox>
                    <AnsBox>{t.s3e2ans3}</AnsBox>
                  </div>
                </div>

                <div className="bg-slate-800/60 rounded-lg p-4 space-y-2">
                  <div className="flex items-center gap-2">{hardBadge}<span className="text-white font-body text-sm">{t.s3e3q}</span></div>
                  <AnsBox>{t.s3e3ans1}</AnsBox>
                  <AnsBox>{t.s3e3ans2}</AnsBox>
                </div>
              </div>
            )}
          </div>

          {/* ── SUB-BAB 4: COMPLEMENT ── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SH id="complement" label={t.sub4} color="text-rose-400" />
            {expanded.includes("complement") && (
              <div className="px-5 pb-5 space-y-5">
                <div className="bg-rose-500/10 border border-rose-500/30 rounded-lg p-4 space-y-3">
                  <p className="font-body text-sm font-semibold text-rose-300">{t.summary}</p>
                  <p className="text-white/80 text-sm font-body">
                    {t.s4defPre} <InlineMath math="A^c" /> {t.s4defMid} <InlineMath math="\overline{A}" /> {t.s4defPost}
                  </p>
                  <p className="text-white/60 text-xs font-body">{t.s4formula}</p>
                  <div className="bg-rose-900/30 rounded-lg p-3 text-center">
                    <BlockMath math="n(A^c) = n(S) - n(A)" />
                  </div>
                  <p className="text-white/60 text-xs italic font-body">{t.s4tip}</p>
                  <div className="flex justify-center">
                    <VennComplement title={t.s4vennTitle} />
                  </div>
                  <InfoTable head={t.s4table} rows={t.s4rows} />
                </div>

                <p className="font-body text-sm font-semibold text-rose-300">{t.problems}</p>

                <div className="bg-slate-800/60 rounded-lg p-4 space-y-3">
                  <div className="flex items-center gap-2">{easyBadge}<span className="text-white font-body text-sm">{t.s4e1q}</span></div>
                  <div className="bg-slate-900/60 rounded p-3 space-y-2">
                    <p className="text-white/60 text-xs font-mono">{t.s4e1s1}</p>
                    <AnsBox>{t.s4e1ans}</AnsBox>
                  </div>
                </div>

                <div className="bg-slate-800/60 rounded-lg p-4 space-y-3">
                  <div className="flex items-center gap-2">{mediumBadge}<span className="text-white font-body text-sm">{t.s4e2q}</span></div>
                  <div className="bg-slate-900/60 rounded p-3 space-y-2">
                    <p className="text-white/60 text-xs font-mono">{t.s4e2s1}</p>
                    <AnsBox>{t.s4e2ans}</AnsBox>
                  </div>
                </div>

                <div className="bg-slate-800/60 rounded-lg p-4 space-y-3">
                  <div className="flex items-center gap-2">{hardBadge}<span className="text-white font-body text-sm">{t.s4e3q}</span></div>
                  <div className="bg-slate-900/60 rounded p-3 space-y-2">
                    <p className="text-white/60 text-xs font-mono">{t.s4e3s1}</p>
                    <p className="text-white/60 text-xs font-mono">{t.s4e3s2}</p>
                    <p className="text-white/60 text-xs font-mono">{t.s4e3s3}</p>
                    <AnsBox>{t.s4e3ans}</AnsBox>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Back button */}
        <button
          onClick={() => { playPopSound(); navigate("/buku-animasi-matematika/himpunan"); }}
          className="mt-8 flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-body text-sm"
        >
          <BookOpen className="w-4 h-4" />
          {t.back}
        </button>
      </div>
    </div>
  );
};

export default OperasiHimpunanPage;
