import { pickLang } from "@/lib/pickLang";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { BookOpen, ChevronUp, Lightbulb, Calculator, Target } from "lucide-react";
import { playPopSound } from "@/hooks/useAudio";
import { useLanguage } from "@/contexts/LanguageContext";
import "katex/dist/katex.min.css";
import { InlineMath, BlockMath } from "react-katex";

const translations = {
  id: {
    title: "PERBANDINGAN BERTINGKAT",
    subtitle: "Kelas 7 · Perbandingan · Materi Matematika",
    back: "← Kembali ke Perbandingan",
    introTitle: "Apa Itu Perbandingan Bertingkat?",
    introBody: "Perbandingan bertingkat muncul ketika dua perbandingan berbeda dihubungkan melalui satu variabel perantara. Misalnya, diketahui A : B dan B : C — maka B adalah variabel perantara yang menghubungkan A dan C.",
    introCard1Title: "Contoh Masalah",
    introCard1Body: "A : B = 2 : 3 dan B : C = 4 : 5. Berapakah A : B : C?",
    introCard2Title: "Kunci Utama",
    introCard2Body: "Samakan nilai B di kedua perbandingan menggunakan KPK, lalu gabungkan menjadi satu rasio A : B : C.",
    introNote: "Catatan: Jika nilai perantara sudah sama di kedua perbandingan, tidak perlu menggunakan KPK — langsung gabungkan saja!",
    konsepTitle: "Ringkasan Intisari: Langkah-Langkah Penyelesaian",
    langkah: "Langkah",
    step1h: "Temukan variabel perantara",
    step1b: "variabel yang muncul di kedua perbandingan.",
    step2h: "Cari KPK",
    step2b: "dari angka variabel perantara di kedua perbandingan.",
    step3h: "Kalikan",
    step3b: "masing-masing perbandingan sehingga nilai perantara menjadi sama (= KPK).",
    step4h: "Gabungkan",
    step4b: "menjadi satu rasio A : B : C.",
    step5h: "Gunakan",
    step5b: "jumlah/selisih angka rasio untuk mencari nilai yang ditanyakan.",
    rumusCepatTitle: "Rumus Cepat:",
    cardJumlah: "Jika diketahui JUMLAH:",
    cardJumlahBody: "Gunakan jumlah seluruh angka rasio sebagai pembagi.",
    cardSelisih: "Jika diketahui SELISIH:",
    cardSelisihBody: "Gunakan selisih dua angka rasio yang bersangkutan sebagai pembagi.",
    contohTitle: "Contoh Soal dan Pembahasan",
    badgeMudah: "MUDAH",
    badgeSedang: "SEDANG",
    badgeSulit: "SULIT",
    pembahasan: "PEMBAHASAN:",
    c1Title: "Contoh 1 – Nilai Perantara Sudah Sama",
    c1Q: "Uang Adi : Beni = 2 : 3 dan uang Beni : Candra = 3 : 4. Jika jumlah uang ketiganya adalah Rp180.000, tentukan uang masing-masing!",
    c1S1: "Variabel perantara = Beni. Nilai Beni di kedua perbandingan = 3 (sudah sama, tidak perlu KPK).",
    c1S2: "Langsung gabungkan:",
    c1S3: "Total rasio = 2 + 3 + 4 = 9 bagian.",
    c1Math1: "1 \\text{ bagian} = \\frac{180.000}{9} = \\text{Rp20.000}",
    c1S4: "Hitung uang masing-masing:",
    c1Math2: "\\text{Adi} = 2 \\times 20.000 = \\text{Rp40.000}",
    c1Math3: "\\text{Beni} = 3 \\times 20.000 = \\text{Rp60.000}",
    c1Math4: "\\text{Candra} = 4 \\times 20.000 = \\text{Rp80.000}",
    c1Check: "Cek: 40.000 + 60.000 + 80.000 = 180.000 ✓",
    c2Title: "Contoh 2 – Perlu KPK, Diketahui Selisih",
    c2Q: "Kelereng Anto : Budi = 3 : 4 dan kelereng Budi : Cepi = 2 : 5. Jika selisih kelereng Anto dan Cepi adalah 14 butir, tentukan kelereng Budi!",
    c2S1: "Variabel perantara = Budi. Nilai Budi di dua perbandingan: 4 dan 2. KPK(4, 2) = 4.",
    c2S2: "Sesuaikan kedua perbandingan:",
    c2Note1: "Anto : Budi = 3 : 4 (sudah 4, tidak perlu dikali)",
    c2Note2: "Budi : Cepi = 2 : 5 → dikali 2 → (Budi menjadi 4)",
    c2S3: "Gabungkan → Anto : Budi : Cepi = 3 : 4 : 10",
    c2S4: "Selisih Cepi dan Anto: 10 − 3 = 7 bagian = 14 butir.",
    c2S5: "Kelereng Budi:",
    c2Result: "Kelereng Budi = 8 butir. Cek: Anto=6, Cepi=20, selisih=14 ✓",
    c3Title: "Contoh 3 – KPK, Selisih Ujung, Tanya Total",
    c3Q: "Modal usaha Adi : Budi = 3 : 4 dan modal Budi : Candra = 6 : 5. Jika selisih modal Adi dan Candra adalah Rp35.000, tentukan:",
    c3Sub1: "Modal masing-masing",
    c3Sub2: "Total modal ketiganya",
    c3S1: "Variabel perantara = Budi. Nilai Budi: 4 dan 6. KPK(4, 6) = 12.",
    c3S2: "Sesuaikan perbandingan agar nilai Budi menjadi 12:",
    c3Note1: "Adi : Budi = 3 : 4 → dikali 3 → 9 : 12",
    c3Note2: "Budi : Candra = 6 : 5 → dikali 2 → 12 : 10",
    c3S3: "Selisih Candra – Adi: 10 − 9 = 1 bagian = Rp35.000.",
    c3Math1: "1 \\text{ bagian} = \\text{Rp35.000}",
    c3S4: "Modal masing-masing:",
    c3Math2: "\\text{Adi} = 9 \\times 35.000 = \\text{Rp315.000}",
    c3Math3: "\\text{Budi} = 12 \\times 35.000 = \\text{Rp420.000}",
    c3Math4: "\\text{Candra} = 10 \\times 35.000 = \\text{Rp350.000}",
    c3S5: "Total modal:",
    c3Math5: "\\text{Total} = (9+12+10) \\times 35.000 = 31 \\times 35.000 = \\text{Rp1.085.000}",
    c3Check: "Cek selisih: 350.000 − 315.000 = 35.000 ✓",
  },
  en: {
    title: "COMPOUND RATIO",
    subtitle: "Grade 7 · Ratio · Mathematics",
    back: "← Back to Ratio",
    introTitle: "What Is a Compound Ratio?",
    introBody: "A compound ratio arises when two separate ratios are linked through one common (bridge) variable. For example, if A : B and B : C are given, then B is the bridge connecting A and C.",
    introCard1Title: "Example Problem",
    introCard1Body: "A : B = 2 : 3 and B : C = 4 : 5. What is A : B : C?",
    introCard2Title: "Key Idea",
    introCard2Body: "Equalise the value of B in both ratios using the LCM, then combine into one ratio A : B : C.",
    introNote: "Note: If the bridge value is already equal in both ratios, no LCM is needed — just combine directly!",
    konsepTitle: "Summary: Step-by-Step Solution",
    langkah: "Step",
    step1h: "Find the bridge variable",
    step1b: "the variable that appears in both ratios.",
    step2h: "Find the LCM",
    step2b: "of the bridge variable's values in both ratios.",
    step3h: "Multiply",
    step3b: "each ratio so the bridge value becomes equal (= LCM).",
    step4h: "Combine",
    step4b: "into one ratio A : B : C.",
    step5h: "Apply",
    step5b: "the sum or difference of ratio parts to find the unknown.",
    rumusCepatTitle: "Quick Formula:",
    cardJumlah: "If TOTAL is given:",
    cardJumlahBody: "Use the sum of all ratio parts as the divisor.",
    cardSelisih: "If DIFFERENCE is given:",
    cardSelisihBody: "Use the difference of the two relevant ratio parts as the divisor.",
    contohTitle: "Examples and Solutions",
    badgeMudah: "EASY",
    badgeSedang: "MEDIUM",
    badgeSulit: "HARD",
    pembahasan: "SOLUTION:",
    c1Title: "Example 1 – Bridge Value Already Equal",
    c1Q: "Taylor's money : Riley's money = 2 : 3 and Riley's money : Casey's money = 3 : 4. If the total money of all three is $180, find each person's amount!",
    c1S1: "Bridge variable = Riley. Riley's value in both ratios = 3 (already equal, no LCM needed).",
    c1S2: "Combine directly:",
    c1S3: "Total ratio = 2 + 3 + 4 = 9 parts.",
    c1Math1: "1 \\text{ part} = \\frac{180}{9} = \\$20",
    c1S4: "Calculate each amount:",
    c1Math2: "\\text{Taylor} = 2 \\times 20 = \\$40",
    c1Math3: "\\text{Riley} = 3 \\times 20 = \\$60",
    c1Math4: "\\text{Casey} = 4 \\times 20 = \\$80",
    c1Check: "Check: 40 + 60 + 80 = 180 ✓",
    c2Title: "Example 2 – LCM Needed, Difference Given",
    c2Q: "Devon's marbles : Parker's marbles = 3 : 4 and Parker's marbles : Cameron's marbles = 2 : 5. If the difference between Devon's and Cameron's marbles is 14, find Parker's marbles!",
    c2S1: "Bridge variable = Parker. Parker's value in both ratios: 4 and 2. LCM(4, 2) = 4.",
    c2S2: "Adjust both ratios:",
    c2Note1: "Devon : Parker = 3 : 4 (already 4, no multiplication needed)",
    c2Note2: "Parker : Cameron = 2 : 5 → multiply by 2 → (Parker becomes 4)",
    c2S3: "Combine → Devon : Parker : Cameron = 3 : 4 : 10",
    c2S4: "Difference Cameron − Devon: 10 − 3 = 7 parts = 14 marbles.",
    c2S5: "Parker's marbles:",
    c2Result: "Parker's marbles = 8. Check: Devon = 6, Cameron = 20, difference = 14 ✓",
    c3Title: "Example 3 – LCM, Difference of Extremes, Find Total",
    c3Q: "Taylor's capital : Riley's capital = 3 : 4 and Riley's capital : Casey's capital = 6 : 5. If the difference between Taylor's and Casey's capital is $35, find:",
    c3Sub1: "Each person's capital",
    c3Sub2: "Total capital of all three",
    c3S1: "Bridge variable = Riley. Riley's value: 4 and 6. LCM(4, 6) = 12.",
    c3S2: "Adjust ratios so Riley's value becomes 12:",
    c3Note1: "Taylor : Riley = 3 : 4 → multiply by 3 → 9 : 12",
    c3Note2: "Riley : Casey = 6 : 5 → multiply by 2 → 12 : 10",
    c3S3: "Difference Casey − Taylor: 10 − 9 = 1 part = $35.",
    c3Math1: "1 \\text{ part} = \\$35",
    c3S4: "Each person's capital:",
    c3Math2: "\\text{Taylor} = 9 \\times 35 = \\$315",
    c3Math3: "\\text{Riley} = 12 \\times 35 = \\$420",
    c3Math4: "\\text{Casey} = 10 \\times 35 = \\$350",
    c3S5: "Total capital:",
    c3Math5: "\\text{Total} = (9+12+10) \\times 35 = 31 \\times 35 = \\$1{,}085",
    c3Check: "Check difference: 350 − 315 = 35 ✓",
  },
  ja: {
    title: "複合比",
    subtitle: "中学1年 · 比 · 数学",
    back: "← 比に戻る",
    introTitle: "複合比とは？",
    introBody: "複合比は、2つの異なる比が1つの共通（橋渡し）変数を通じて結びついている場合に登場します。たとえば A : B と B : C が与えられたとき、B が A と C をつなぐ橋の役割を果たします。",
    introCard1Title: "問題例",
    introCard1Body: "A : B = 2 : 3 かつ B : C = 4 : 5。A : B : C は？",
    introCard2Title: "ポイント",
    introCard2Body: "両方の比における B の値を最小公倍数（LCM）で揃え、A : B : C の1つの比にまとめます。",
    introNote: "注意：橋渡し変数の値が両方の比ですでに等しい場合、LCMは不要です — そのまま合わせます！",
    konsepTitle: "まとめ：解き方のステップ",
    langkah: "ステップ",
    step1h: "橋渡し変数を見つける",
    step1b: "両方の比に登場する変数。",
    step2h: "最小公倍数（LCM）を求める",
    step2b: "両方の比における橋渡し変数の値のLCM。",
    step3h: "掛け算する",
    step3b: "橋渡しの値が等しくなるよう（= LCM）、それぞれの比を掛け算する。",
    step4h: "まとめる",
    step4b: "A : B : C の1つの比にまとめる。",
    step5h: "活用する",
    step5b: "比の数字の和・差を使って求めたい値を計算する。",
    rumusCepatTitle: "公式：",
    cardJumlah: "合計が与えられた場合：",
    cardJumlahBody: "全比の数字の合計を割る数として使います。",
    cardSelisih: "差が与えられた場合：",
    cardSelisihBody: "関係する2つの比の数字の差を割る数として使います。",
    contohTitle: "例題と解説",
    badgeMudah: "基本",
    badgeSedang: "標準",
    badgeSulit: "発展",
    pembahasan: "解説：",
    c1Title: "例題1 – 橋渡しの値がすでに等しい場合",
    c1Q: "Taylorのお金：Rileyのお金 = 2：3、Rileyのお金：Caseyのお金 = 3：4。3人の合計が$180のとき、それぞれの金額を求めなさい。",
    c1S1: "橋渡し変数 = Riley。両方の比における Riley の値 = 3（すでに等しい、LCM不要）。",
    c1S2: "そのまままとめます：",
    c1S3: "比の合計 = 2 + 3 + 4 = 9 パート。",
    c1Math1: "1 \\text{ パート} = \\frac{180}{9} = \\$20",
    c1S4: "それぞれの金額を計算：",
    c1Math2: "\\text{Taylor} = 2 \\times 20 = \\$40",
    c1Math3: "\\text{Riley} = 3 \\times 20 = \\$60",
    c1Math4: "\\text{Casey} = 4 \\times 20 = \\$80",
    c1Check: "確認：40 + 60 + 80 = 180 ✓",
    c2Title: "例題2 – LCMが必要・差が与えられた場合",
    c2Q: "Devonのビー玉：Parkerのビー玉 = 3：4、Parkerのビー玉：Cameronのビー玉 = 2：5。DevonとCameronのビー玉の差が14個のとき、Parkerのビー玉を求めなさい。",
    c2S1: "橋渡し変数 = Parker。Parker の値：4 と 2。LCM(4, 2) = 4。",
    c2S2: "両方の比を調整します：",
    c2Note1: "Devon : Parker = 3 : 4（すでに4、掛け算不要）",
    c2Note2: "Parker : Cameron = 2 : 5 → 2倍 →（Parkerが4になる）",
    c2S3: "まとめると → Devon : Parker : Cameron = 3 : 4 : 10",
    c2S4: "Cameron − Devon の差：10 − 3 = 7 パート = 14個。",
    c2S5: "Parkerのビー玉：",
    c2Result: "Parkerのビー玉 = 8個。確認：Devon = 6、Cameron = 20、差 = 14 ✓",
    c3Title: "例題3 – LCM・両端の差・合計を求める",
    c3Q: "Taylorの出資額：Rileyの出資額 = 3：4、Rileyの出資額：Caseyの出資額 = 6：5。TaylorとCaseyの出資額の差が$35のとき、次を求めなさい：",
    c3Sub1: "それぞれの出資額",
    c3Sub2: "3人の合計出資額",
    c3S1: "橋渡し変数 = Riley。Riley の値：4 と 6。LCM(4, 6) = 12。",
    c3S2: "Riley の値が12になるよう比を調整：",
    c3Note1: "Taylor : Riley = 3 : 4 → 3倍 → 9 : 12",
    c3Note2: "Riley : Casey = 6 : 5 → 2倍 → 12 : 10",
    c3S3: "Casey − Taylor の差：10 − 9 = 1 パート = $35。",
    c3Math1: "1 \\text{ パート} = \\$35",
    c3S4: "それぞれの出資額：",
    c3Math2: "\\text{Taylor} = 9 \\times 35 = \\$315",
    c3Math3: "\\text{Riley} = 12 \\times 35 = \\$420",
    c3Math4: "\\text{Casey} = 10 \\times 35 = \\$350",
    c3S5: "合計出資額：",
    c3Math5: "\\text{合計} = (9+12+10) \\times 35 = 31 \\times 35 = \\$1{,}085",
    c3Check: "差の確認：350 − 315 = 35 ✓",
  },
  "ms-MY": {
    title: "NISBAH BERGABUNG",
    subtitle: "Tingkatan 1 · Nisbah · Matematik",
    back: "← Kembali ke Nisbah",
    introTitle: "Apakah Nisbah Bergabung?",
    introBody: "Nisbah bergabung timbul apabila dua nisbah berasingan dihubungkan melalui satu pemboleh ubah sepunya (penghubung). Contohnya, jika A : B dan B : C diberi, maka B ialah penghubung antara A dan C.",
    introCard1Title: "Contoh Soalan",
    introCard1Body: "A : B = 2 : 3 dan B : C = 4 : 5. Apakah A : B : C?",
    introCard2Title: "Idea Utama",
    introCard2Body: "Samakan nilai B dalam kedua-dua nisbah menggunakan GSTK, kemudian gabungkan menjadi satu nisbah A : B : C.",
    introNote: "Nota: Jika nilai penghubung sudah sama dalam kedua-dua nisbah, GSTK tidak diperlukan — gabungkan terus!",
    konsepTitle: "Ringkasan: Penyelesaian Langkah demi Langkah",
    langkah: "Langkah",
    step1h: "Cari pemboleh ubah penghubung",
    step1b: "iaitu pemboleh ubah yang terdapat dalam kedua-dua nisbah.",
    step2h: "Cari GSTK",
    step2b: "bagi nilai pemboleh ubah penghubung dalam kedua-dua nisbah.",
    step3h: "Darabkan",
    step3b: "setiap nisbah supaya nilai penghubung menjadi sama (= GSTK).",
    step4h: "Gabungkan",
    step4b: "menjadi satu nisbah A : B : C.",
    step5h: "Gunakan",
    step5b: "hasil tambah atau beza bahagian nisbah untuk mencari nilai yang tidak diketahui.",
    rumusCepatTitle: "Rumus Pantas:",
    cardJumlah: "Jika JUMLAH diberi:",
    cardJumlahBody: "Gunakan jumlah semua bahagian nisbah sebagai pembahagi.",
    cardSelisih: "Jika BEZA diberi:",
    cardSelisihBody: "Gunakan beza dua bahagian nisbah yang berkenaan sebagai pembahagi.",
    contohTitle: "Contoh dan Penyelesaian",
    badgeMudah: "MUDAH",
    badgeSedang: "SEDERHANA",
    badgeSulit: "SUKAR",
    pembahasan: "PENYELESAIAN:",
    c1Title: "Contoh 1 – Nilai Penghubung Sudah Sama",
    c1Q: "Wang Taylor : wang Riley = 2 : 3 dan wang Riley : wang Casey = 3 : 4. Jika jumlah wang ketiga-tiganya ialah $180, cari wang setiap orang!",
    c1S1: "Pemboleh ubah penghubung = Riley. Nilai Riley dalam kedua-dua nisbah = 3 (sudah sama, GSTK tidak diperlukan).",
    c1S2: "Gabungkan terus:",
    c1S3: "Jumlah nisbah = 2 + 3 + 4 = 9 bahagian.",
    c1Math1: "1 \\text{ bahagian} = \\frac{180}{9} = \\$20",
    c1S4: "Hitung wang setiap orang:",
    c1Math2: "\\text{Taylor} = 2 \\times 20 = \\$40",
    c1Math3: "\\text{Riley} = 3 \\times 20 = \\$60",
    c1Math4: "\\text{Casey} = 4 \\times 20 = \\$80",
    c1Check: "Semak: 40 + 60 + 80 = 180 ✓",
    c2Title: "Contoh 2 – GSTK Diperlukan, Beza Diberi",
    c2Q: "Guli Devon : guli Parker = 3 : 4 dan guli Parker : guli Cameron = 2 : 5. Jika beza antara guli Devon dan guli Cameron ialah 14, cari guli Parker!",
    c2S1: "Pemboleh ubah penghubung = Parker. Nilai Parker dalam kedua-dua nisbah: 4 dan 2. GSTK(4, 2) = 4.",
    c2S2: "Laraskan kedua-dua nisbah:",
    c2Note1: "Devon : Parker = 3 : 4 (sudah 4, tidak perlu didarab)",
    c2Note2: "Parker : Cameron = 2 : 5 → darab dengan 2 → (Parker menjadi 4)",
    c2S3: "Gabung → Devon : Parker : Cameron = 3 : 4 : 10",
    c2S4: "Beza Cameron − Devon: 10 − 3 = 7 bahagian = 14 biji guli.",
    c2S5: "Guli Parker:",
    c2Result: "Guli Parker = 8. Semak: Devon = 6, Cameron = 20, beza = 14 ✓",
    c3Title: "Contoh 3 – GSTK, Beza Nilai Hujung, Cari Jumlah",
    c3Q: "Modal Taylor : modal Riley = 3 : 4 dan modal Riley : modal Casey = 6 : 5. Jika beza antara modal Taylor dan modal Casey ialah $35, cari:",
    c3Sub1: "Modal setiap orang",
    c3Sub2: "Jumlah modal ketiga-tiganya",
    c3S1: "Pemboleh ubah penghubung = Riley. Nilai Riley: 4 dan 6. GSTK(4, 6) = 12.",
    c3S2: "Laraskan nisbah supaya nilai Riley menjadi 12:",
    c3Note1: "Taylor : Riley = 3 : 4 → darab dengan 3 → 9 : 12",
    c3Note2: "Riley : Casey = 6 : 5 → darab dengan 2 → 12 : 10",
    c3S3: "Beza Casey − Taylor: 10 − 9 = 1 bahagian = $35.",
    c3Math1: "1 \\text{ bahagian} = \\$35",
    c3S4: "Modal setiap orang:",
    c3Math2: "\\text{Taylor} = 9 \\times 35 = \\$315",
    c3Math3: "\\text{Riley} = 12 \\times 35 = \\$420",
    c3Math4: "\\text{Casey} = 10 \\times 35 = \\$350",
    c3S5: "Jumlah modal:",
    c3Math5: "\\text{Jumlah} = (9+12+10) \\times 35 = 31 \\times 35 = \\$1{,}085",
    c3Check: "Semak beza: 350 − 315 = 35 ✓",
  },
  "zh-CN": {
    title: "复合比",
    subtitle: "七年级 · 比和比例 · 数学",
    back: "← 返回比",
    introTitle: "什么是复合比？",
    introBody: "当两个独立的比通过一个共同的（桥梁）变量联系起来时，就产生了复合比。例如，已知 A : B 和 B : C，那么 B 就是连接 A 和 C 的桥梁。",
    introCard1Title: "例题",
    introCard1Body: "A : B = 2 : 3，B : C = 4 : 5。求 A : B : C？",
    introCard2Title: "关键思路",
    introCard2Body: "用最小公倍数（LCM）使两个比中 B 的值相等，然后合并成一个比 A : B : C。",
    introNote: "注意：如果两个比中桥梁的值已经相等，就不需要求最小公倍数——直接合并即可！",
    konsepTitle: "总结：分步解法",
    langkah: "步骤",
    step1h: "找出桥梁变量",
    step1b: "即同时出现在两个比中的变量。",
    step2h: "求最小公倍数",
    step2b: "即两个比中桥梁变量的值的最小公倍数。",
    step3h: "相乘",
    step3b: "每个比，使桥梁的值相等（= 最小公倍数）。",
    step4h: "合并",
    step4b: "成一个比 A : B : C。",
    step5h: "运用",
    step5b: "比的各份之和或之差来求未知量。",
    rumusCepatTitle: "速记公式：",
    cardJumlah: "如果已知总量：",
    cardJumlahBody: "用所有比的份数之和作除数。",
    cardSelisih: "如果已知差：",
    cardSelisihBody: "用相关两个比的份数之差作除数。",
    contohTitle: "例题与解答",
    badgeMudah: "简单",
    badgeSedang: "中等",
    badgeSulit: "困难",
    pembahasan: "解答：",
    c1Title: "例 1 – 桥梁的值已经相等",
    c1Q: "Taylor 的钱 : Riley 的钱 = 2 : 3，Riley 的钱 : Casey 的钱 = 3 : 4。如果三人的钱共 180 美元，求每个人的钱数！",
    c1S1: "桥梁变量 = Riley。Riley 在两个比中的值 = 3（已经相等，不需要最小公倍数）。",
    c1S2: "直接合并：",
    c1S3: "总比 = 2 + 3 + 4 = 9 份。",
    c1Math1: "1 \\text{ 份} = \\frac{180}{9} = \\$20",
    c1S4: "计算每个人的钱数：",
    c1Math2: "\\text{Taylor} = 2 \\times 20 = \\$40",
    c1Math3: "\\text{Riley} = 3 \\times 20 = \\$60",
    c1Math4: "\\text{Casey} = 4 \\times 20 = \\$80",
    c1Check: "检验：40 + 60 + 80 = 180 ✓",
    c2Title: "例 2 – 需要最小公倍数，已知差",
    c2Q: "Devon 的弹珠 : Parker 的弹珠 = 3 : 4，Parker 的弹珠 : Cameron 的弹珠 = 2 : 5。如果 Devon 和 Cameron 的弹珠数之差是 14，求 Parker 的弹珠数！",
    c2S1: "桥梁变量 = Parker。Parker 在两个比中的值：4 和 2。LCM(4, 2) = 4。",
    c2S2: "调整两个比：",
    c2Note1: "Devon : Parker = 3 : 4（已经是 4，不需要乘）",
    c2Note2: "Parker : Cameron = 2 : 5 → 乘以 2 →（Parker 变成 4）",
    c2S3: "合并 → Devon : Parker : Cameron = 3 : 4 : 10",
    c2S4: "Cameron − Devon 的差：10 − 3 = 7 份 = 14 颗弹珠。",
    c2S5: "Parker 的弹珠数：",
    c2Result: "Parker 的弹珠 = 8。检验：Devon = 6，Cameron = 20，差 = 14 ✓",
    c3Title: "例 3 – 最小公倍数，两端之差，求总量",
    c3Q: "Taylor 的资本 : Riley 的资本 = 3 : 4，Riley 的资本 : Casey 的资本 = 6 : 5。如果 Taylor 和 Casey 的资本之差是 35 美元，求：",
    c3Sub1: "每个人的资本",
    c3Sub2: "三人的总资本",
    c3S1: "桥梁变量 = Riley。Riley 的值：4 和 6。LCM(4, 6) = 12。",
    c3S2: "调整比，使 Riley 的值变成 12：",
    c3Note1: "Taylor : Riley = 3 : 4 → 乘以 3 → 9 : 12",
    c3Note2: "Riley : Casey = 6 : 5 → 乘以 2 → 12 : 10",
    c3S3: "Casey − Taylor 的差：10 − 9 = 1 份 = 35 美元。",
    c3Math1: "1 \\text{ 份} = \\$35",
    c3S4: "每个人的资本：",
    c3Math2: "\\text{Taylor} = 9 \\times 35 = \\$315",
    c3Math3: "\\text{Riley} = 12 \\times 35 = \\$420",
    c3Math4: "\\text{Casey} = 10 \\times 35 = \\$350",
    c3S5: "总资本：",
    c3Math5: "\\text{总计} = (9+12+10) \\times 35 = 31 \\times 35 = \\$1{,}085",
    c3Check: "检验差：350 − 315 = 35 ✓",
  },
  "ru": {
    title: "СОСТАВНОЕ ОТНОШЕНИЕ",
    subtitle: "7 класс · Отношения · Математика",
    back: "← Назад к отношениям",
    introTitle: "Что такое составное отношение?",
    introBody: "Составное отношение возникает, когда два отдельных отношения связаны одной общей (связующей) переменной. Например, если даны A : B и B : C, то B — связующее звено между A и C.",
    introCard1Title: "Пример задачи",
    introCard1Body: "A : B = 2 : 3 и B : C = 4 : 5. Чему равно A : B : C?",
    introCard2Title: "Главная идея",
    introCard2Body: "Уравняйте значение B в обоих отношениях с помощью НОК, затем объедините в одно отношение A : B : C.",
    introNote: "Примечание: если значение связующей переменной уже одинаково в обоих отношениях, НОК не нужен — просто объедините!",
    konsepTitle: "Кратко: решение по шагам",
    langkah: "Шаг",
    step1h: "Найдите связующую переменную",
    step1b: "— переменную, которая есть в обоих отношениях.",
    step2h: "Найдите НОК",
    step2b: "значений связующей переменной в обоих отношениях.",
    step3h: "Умножаем",
    step3b: "каждое отношение так, чтобы значение связующей переменной стало одинаковым (= НОК).",
    step4h: "Объедините",
    step4b: "в одно отношение A : B : C.",
    step5h: "Используйте",
    step5b: "сумму или разность частей отношения, чтобы найти неизвестное.",
    rumusCepatTitle: "Быстрая формула:",
    cardJumlah: "Если дана СУММА:",
    cardJumlahBody: "Используйте сумму всех частей отношения как делитель.",
    cardSelisih: "Если дана РАЗНОСТЬ:",
    cardSelisihBody: "Используйте разность двух нужных частей отношения как делитель.",
    contohTitle: "Примеры и решения",
    badgeMudah: "ЛЕГКО",
    badgeSedang: "СРЕДНЕ",
    badgeSulit: "СЛОЖНО",
    pembahasan: "РЕШЕНИЕ:",
    c1Title: "Пример 1 – значение связующей переменной уже одинаково",
    c1Q: "Деньги Taylor : деньги Riley = 2 : 3 и деньги Riley : деньги Casey = 3 : 4. Если у всех троих вместе $180, найдите сумму каждого!",
    c1S1: "Связующая переменная = Riley. Значение Riley в обоих отношениях = 3 (уже одинаково, НОК не нужен).",
    c1S2: "Объединяем напрямую:",
    c1S3: "Всего частей = 2 + 3 + 4 = 9.",
    c1Math1: "1 \\text{ часть} = \\frac{180}{9} = \\$20",
    c1S4: "Вычислите сумму каждого:",
    c1Math2: "\\text{Taylor} = 2 \\times 20 = \\$40",
    c1Math3: "\\text{Riley} = 3 \\times 20 = \\$60",
    c1Math4: "\\text{Casey} = 4 \\times 20 = \\$80",
    c1Check: "Проверка: 40 + 60 + 80 = 180 ✓",
    c2Title: "Пример 2 – нужен НОК, дана разность",
    c2Q: "Шарики Devon : шарики Parker = 3 : 4 и шарики Parker : шарики Cameron = 2 : 5. Если разность между числом шариков Devon и Cameron равна 14, найдите число шариков Parker!",
    c2S1: "Связующая переменная = Parker. Значения Parker в обоих отношениях: 4 и 2. НОК(4, 2) = 4.",
    c2S2: "Приведём оба отношения:",
    c2Note1: "Devon : Parker = 3 : 4 (уже 4, умножать не нужно)",
    c2Note2: "Parker : Cameron = 2 : 5 → умножаем на 2 → (Parker становится 4)",
    c2S3: "Объединяем → Devon : Parker : Cameron = 3 : 4 : 10",
    c2S4: "Разность Cameron − Devon: 10 − 3 = 7 частей = 14 шариков.",
    c2S5: "Шарики Parker:",
    c2Result: "Шарики Parker = 8. Проверка: Devon = 6, Cameron = 20, разность = 14 ✓",
    c3Title: "Пример 3 – НОК, разность крайних, найти сумму",
    c3Q: "Капитал Taylor : капитал Riley = 3 : 4 и капитал Riley : капитал Casey = 6 : 5. Если разность капиталов Taylor и Casey равна $35, найдите:",
    c3Sub1: "Капитал каждого",
    c3Sub2: "Общий капитал всех троих",
    c3S1: "Связующая переменная = Riley. Значения Riley: 4 и 6. НОК(4, 6) = 12.",
    c3S2: "Приведём отношения так, чтобы значение Riley стало 12:",
    c3Note1: "Taylor : Riley = 3 : 4 → умножаем на 3 → 9 : 12",
    c3Note2: "Riley : Casey = 6 : 5 → умножаем на 2 → 12 : 10",
    c3S3: "Разность Casey − Taylor: 10 − 9 = 1 часть = $35.",
    c3Math1: "1 \\text{ часть} = \\$35",
    c3S4: "Капитал каждого:",
    c3Math2: "\\text{Taylor} = 9 \\times 35 = \\$315",
    c3Math3: "\\text{Riley} = 12 \\times 35 = \\$420",
    c3Math4: "\\text{Casey} = 10 \\times 35 = \\$350",
    c3S5: "Общий капитал:",
    c3Math5: "\\text{Итого} = (9+12+10) \\times 35 = 31 \\times 35 = \\$1{,}085",
    c3Check: "Проверка разности: 350 − 315 = 35 ✓",
  },
};

const PerbandinganBertingkatPage = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const t = translations[language as keyof typeof translations] ?? translations.id;
  const [expandedSections, setExpandedSections] = useState<string[]>(["intro", "konsep", "contoh"]);

  const toggleSection = (section: string) => {
    playPopSound();
    setExpandedSections((prev) =>
      prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]
    );
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center gradient-space overflow-hidden">
      <Starfield />
      <PageNavigation />
      <div className="relative z-10 max-w-3xl w-full px-4 py-10">
        <BookOpen className="w-10 h-10 text-primary mx-auto mb-3" />
        <h1 className="font-display text-xl md:text-2xl font-bold text-primary text-glow-cyan mb-2 text-center">
          {t.title}
        </h1>
        <p className="text-white/50 text-xs text-center mb-6 font-body">
          {t.subtitle}
        </p>

        <div className="flex flex-col gap-4 animate-slide-up">

          {/* SECTION: PENGANTAR */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <button
              onClick={() => toggleSection("intro")}
              className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Lightbulb className="w-5 h-5 text-yellow-400" />
                <span className="font-body font-semibold text-white">{t.introTitle}</span>
              </div>
              <ChevronUp className="w-5 h-5 text-primary" />
            </button>
            {true && (
              <div className="px-5 pb-5 space-y-4">
                <p className="font-body text-sm text-white/80 leading-relaxed">
                  {t.introBody}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                    <p className="font-body text-sm font-semibold text-blue-300 mb-2">{t.introCard1Title}</p>
                    <p className="font-body text-sm text-white/70">
                      <InlineMath math="A : B = 2 : 3" /> {pickLang({ id: "dan", en: "and", ja: "かつ", "ms-MY": "dan", "zh-CN": "和", ru: "и" }, language)} <InlineMath math="B : C = 4 : 5" />.
                      {" "}{t.introCard1Body.split("A : B = 2 : 3")[0].includes("Berapakah") ? "" : ""}
                      {" "}{pickLang({ id: "Berapakah", en: "What is", ja: "", "ms-MY": "Berapakah", "zh-CN": "求", ru: "Чему равно" }, language)} <InlineMath math="A : B : C" />{pickLang({ id: "?", en: "?", ja: "は？", "ms-MY": "?", "zh-CN": "？", ru: "?" }, language)}
                    </p>
                  </div>
                  <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
                    <p className="font-body text-sm font-semibold text-purple-300 mb-2">{t.introCard2Title}</p>
                    <p className="font-body text-sm text-white/70">
                      {t.introCard2Body}
                    </p>
                  </div>
                </div>
                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                  <p className="font-body text-sm text-yellow-200 leading-relaxed">
                    <strong>{pickLang({ id: "Catatan:", en: "Note:", ja: "注意：", "ms-MY": "Nota:", "zh-CN": "注意：", ru: "Примечание:" }, language)}</strong> {t.introNote.replace(/^Catatan: |^Note: |^注意：/, "")}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* SECTION: RINGKASAN INTISARI */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <button
              onClick={() => toggleSection("konsep")}
              className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Target className="w-5 h-5 text-green-400" />
                <span className="font-body font-semibold text-white">{t.konsepTitle}</span>
              </div>
              <ChevronUp className="w-5 h-5 text-primary" />
            </button>
            {true && (
              <div className="px-5 pb-5 space-y-4">
                <div className="bg-slate-800/50 rounded-lg p-4">
                  <p className="font-body text-xs font-semibold text-white/60 mb-3">{pickLang({ id: "LANGKAH-LANGKAH:", en: "STEPS:", ja: "ステップ：", "ms-MY": "LANGKAH:", "zh-CN": "步骤：", ru: "ШАГИ:" }, language)}</p>
                  <div className="space-y-3 font-body text-sm text-white/80">
                    {[
                      { h: t.step1h, b: t.step1b },
                      { h: t.step2h, b: t.step2b },
                      { h: t.step3h, b: t.step3b },
                      { h: t.step4h, b: t.step4b },
                      { h: t.step5h, b: t.step5b },
                    ].map((step, i) => (
                      <div key={i} className="flex gap-3">
                        <span className="text-cyan-300 font-bold shrink-0">{i + 1}.</span>
                        <p><strong className="text-cyan-300">{step.h}</strong> — {step.b}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 space-y-3">
                  <p className="font-body text-sm font-semibold text-green-300">{t.rumusCepatTitle}</p>
                  <div className="bg-slate-900/50 rounded p-3">
                    <BlockMath math={pickLang({ id: "\\text{Nilai}_x = \\frac{\\text{rasio}_x}{\\text{jumlah/selisih rasio}} \\times \\text{jumlah/selisih yang diketahui}", en: "\\text{Value}_x = \\frac{\\text{ratio}_x}{\\text{sum/difference of ratio}} \\times \\text{known sum/difference}", ja: "\\text{値}_x = \\frac{\\text{比}_x}{\\text{比の和/差}} \\times \\text{既知の和/差}", "ms-MY": "\\text{Nilai}_x = \\frac{\\text{nisbah}_x}{\\text{jumlah/beza nisbah}} \\times \\text{jumlah/beza diketahui}", "zh-CN": "\\text{值}_x = \\frac{\\text{比}_x}{\\text{比的和/差}} \\times \\text{已知的和/差}", ru: "\\text{Значение}_x = \\frac{\\text{отн.}_x}{\\text{сумма/разность отношений}} \\times \\text{известная сумма/разность}" }, language)} />
                  </div>
                  <div className="grid grid-cols-2 gap-2 font-body text-xs text-white/70">
                    <div className="bg-slate-800/50 rounded p-2">
                      <p className="text-green-300 font-semibold mb-1">{t.cardJumlah}</p>
                      <p>{t.cardJumlahBody}</p>
                    </div>
                    <div className="bg-slate-800/50 rounded p-2">
                      <p className="text-yellow-300 font-semibold mb-1">{t.cardSelisih}</p>
                      <p>{t.cardSelisihBody}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* SECTION: CONTOH SOAL */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <button
              onClick={() => toggleSection("contoh")}
              className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Calculator className="w-5 h-5 text-blue-400" />
                <span className="font-body font-semibold text-white">{t.contohTitle}</span>
              </div>
              <ChevronUp className="w-5 h-5 text-primary" />
            </button>
            {true && (
              <div className="px-5 pb-5 space-y-6">

                {/* Contoh 1 - MUDAH */}
                <div className="border-l-4 border-green-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded">{t.badgeMudah}</span>
                    <span className="font-body font-semibold text-white">{t.c1Title}</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white">{t.c1Q}</p>
                  </div>
                  <div className="bg-green-500/5 border border-green-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-green-400 mb-3">{t.pembahasan}</p>
                    <div className="space-y-2 font-body text-sm text-white/80">
                      <p><strong>{t.langkah} 1:</strong> {t.c1S1}</p>
                      <p><strong>{t.langkah} 2:</strong> {t.c1S2}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <BlockMath math={language === "id" ? "\\text{Adi} : \\text{Beni} : \\text{Candra} = 2 : 3 : 4" : language === "ja" ? "\\text{Taylor} : \\text{Riley} : \\text{Casey} = 2 : 3 : 4" : "\\text{Taylor} : \\text{Riley} : \\text{Casey} = 2 : 3 : 4"} />
                      </div>
                      <p><strong>{t.langkah} 3:</strong> {t.c1S3}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <BlockMath math={t.c1Math1} />
                      </div>
                      <p><strong>{t.langkah} 4:</strong> {t.c1S4}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <BlockMath math={t.c1Math2} />
                        <BlockMath math={t.c1Math3} />
                        <BlockMath math={t.c1Math4} />
                      </div>
                      <p className="text-primary font-semibold">{t.c1Check}</p>
                    </div>
                  </div>
                </div>

                {/* Contoh 2 - SEDANG */}
                <div className="border-l-4 border-yellow-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-yellow-500/20 text-yellow-400 text-xs font-bold px-2 py-1 rounded">{t.badgeSedang}</span>
                    <span className="font-body font-semibold text-white">{t.c2Title}</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white">{t.c2Q}</p>
                  </div>
                  <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-yellow-400 mb-3">{t.pembahasan}</p>
                    <div className="space-y-2 font-body text-sm text-white/80">
                      <p><strong>{t.langkah} 1:</strong> {t.c2S1}</p>
                      <p><strong>{t.langkah} 2:</strong> {t.c2S2}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <p className="text-white/60 text-xs mb-1">{t.c2Note1}</p>
                        <BlockMath math="3 : 4" />
                        <p className="text-white/60 text-xs mb-1">{t.c2Note2}</p>
                        <BlockMath math="4 : 10" />
                      </div>
                      <p><strong>{t.langkah} 3:</strong> {t.c2S3}</p>
                      <p><strong>{t.langkah} 4:</strong> {t.c2S4}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <BlockMath math={pickLang({ id: "1 \\text{ bagian} = \\frac{14}{7} = 2 \\text{ butir}", en: "1 \\text{ part} = \\frac{14}{7} = 2 \\text{ marbles}", ja: "1 \\text{ パート} = \\frac{14}{7} = 2 \\text{ 個}", "ms-MY": "1 \\text{ bahagian} = \\frac{14}{7} = 2 \\text{ biji guli}", "zh-CN": "1 \\text{ 份} = \\frac{14}{7} = 2 \\text{ 颗弹珠}", ru: "1 \\text{ часть} = \\frac{14}{7} = 2 \\text{ шарика}" }, language)} />
                      </div>
                      <p><strong>{t.langkah} 5:</strong> {t.c2S5}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <BlockMath math={pickLang({ id: "\\text{Budi} = 4 \\times 2 = 8 \\text{ butir}", en: "\\text{Parker} = 4 \\times 2 = 8 \\text{ marbles}", ja: "\\text{Parker} = 4 \\times 2 = 8 \\text{ 個}", "ms-MY": "\\text{Parker} = 4 \\times 2 = 8 \\text{ biji guli}", "zh-CN": "\\text{Parker} = 4 \\times 2 = 8 \\text{ 颗弹珠}", ru: "\\text{Parker} = 4 \\times 2 = 8 \\text{ шариков}" }, language)} />
                      </div>
                      <p className="text-primary font-semibold">{t.c2Result}</p>
                    </div>
                  </div>
                </div>

                {/* Contoh 3 - SULIT */}
                <div className="border-l-4 border-red-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-red-500/20 text-red-400 text-xs font-bold px-2 py-1 rounded">{t.badgeSulit}</span>
                    <span className="font-body font-semibold text-white">{t.c3Title}</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white">{t.c3Q}</p>
                    <ul className="list-disc list-inside font-body text-sm text-white/80 mt-2 space-y-1">
                      <li>{t.c3Sub1}</li>
                      <li>{t.c3Sub2}</li>
                    </ul>
                  </div>
                  <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-red-400 mb-3">{t.pembahasan}</p>
                    <div className="space-y-3 font-body text-sm text-white/80">
                      <p><strong>{t.langkah} 1:</strong> {t.c3S1}</p>
                      <p><strong>{t.langkah} 2:</strong> {t.c3S2}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <p className="text-white/60 text-xs mb-1">{t.c3Note1}</p>
                        <p className="text-white/60 text-xs mb-1">{t.c3Note2}</p>
                        <BlockMath math={language === "id" ? "\\text{Adi} : \\text{Budi} : \\text{Candra} = 9 : 12 : 10" : language === "ja" ? "\\text{Taylor} : \\text{Riley} : \\text{Casey} = 9 : 12 : 10" : "\\text{Taylor} : \\text{Riley} : \\text{Casey} = 9 : 12 : 10"} />
                      </div>
                      <p><strong>{t.langkah} 3:</strong> {t.c3S3}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <BlockMath math={t.c3Math1} />
                      </div>
                      <p><strong>{t.langkah} 4:</strong> {t.c3S4}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <BlockMath math={t.c3Math2} />
                        <BlockMath math={t.c3Math3} />
                        <BlockMath math={t.c3Math4} />
                      </div>
                      <p><strong>{t.langkah} 5:</strong> {t.c3S5}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <BlockMath math={t.c3Math5} />
                      </div>
                      <p className="text-primary font-semibold">{t.c3Check}</p>
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>

        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => { playPopSound(); navigate("/buku-animasi-matematika/perbandingan"); }}
            className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer font-body"
          >
            {t.back}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PerbandinganBertingkatPage;
