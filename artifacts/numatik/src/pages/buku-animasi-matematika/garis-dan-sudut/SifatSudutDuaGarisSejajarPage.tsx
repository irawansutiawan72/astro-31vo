import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { BookOpen } from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import { playPopSound } from "@/hooks/useAudio";

/* ──────────────────────────────────────────
   UI MAP
────────────────────────────────────────── */
const uiMap = {
  id: {
    pageTitle: "SIFAT SUDUT DUA GARIS SEJAJAR",
    pageSubtitle2: "JIKA DIPOTONG GARIS LAIN",
    pageSubtitle: "Kelas 7 · Garis dan Sudut · Materi Matematika",
    backBtn: "← Kembali ke Garis dan Sudut",
    intisariTitle: "🌌 Ringkasan Intisari",
    intisariP: "Ketika dua garis sejajar dipotong oleh sebuah garis transversal, terbentuklah 8 sudut dengan",
    intisariBold: "5 sifat hubungan",
    intisariEnd: "yang penting:",
    b1bold: "Sudut sehadap", b1: "→ sama besar",
    b2bold: "Sudut dalam berseberangan", b2: "→ sama besar",
    b3bold: "Sudut luar berseberangan", b3: "→ sama besar",
    b4bold: "Sudut dalam sepihak", b4: "→ berjumlah 180°",
    b5bold: "Sudut luar sepihak", b5: "→ berjumlah 180°",
    materiLabel: "📚 Materi",
    examplesLabel: "✏️ Contoh Soal",
    contoh: "CONTOH",
    pembahasan: "💡 Pembahasan:",
    mudah: "MUDAH", sedang: "SEDANG", sulit: "SULIT",
    // SVG legend text
    lgSejajar: "g₁ ∥ g₂ (sejajar)",
    lgTransversal: "h = garis pemotong (transversal)",
    lgAtas: "∠A1,A2,B1,B2 = atas garis",
    lgBawah: "∠A3,A4,B3,B4 = bawah garis",
    // SVG footer labels
    svgSehadap: "∠A1 = ∠B1  (sudut sehadap)",
    nextCorrespondingPair: "Lihat pasangan sudut sehadap lainnya →",
    svgDalamBers: "∠A3 = ∠B1  (dalam berseberangan)",
    nextAlternateInteriorPair: "Lihat pasangan sudut dalam berseberangan lainnya →",
    svgLuarBers: "∠A1 = ∠B3  (luar berseberangan)",
    nextAlternateExteriorPair: "Lihat pasangan sudut luar berseberangan lainnya →",
    svgDalamSep: "∠A3 + ∠B2 = 180°  (dalam sepihak)",
    nextCoInteriorPair: "Lihat pasangan sudut dalam sepihak lainnya →",
    svgLuarSep: "∠A1 + ∠B4 = 180°  (sudut luar sepihak)",
    nextSameSideExteriorPair: "Lihat pasangan sudut luar sepihak lainnya →",
    // Section titles
    sec1title: "Kenali Dulu: Apa Itu Dua Garis Sejajar?",
    sec2title: "Sifat 1 — Sudut Sehadap (Corresponding Angles)",
    sec3title: "Sifat 2 — Sudut Dalam Berseberangan (Alternate Interior Angles)",
    sec4title: "Sifat 3 — Sudut Luar Berseberangan (Alternate Exterior Angles)",
    sec5title: "Sifat 4 — Sudut Dalam Sepihak (Co-Interior / Same-Side Interior)",
    sec6title: "Sifat 5 — Sudut Luar Sepihak (Same-Side Exterior Angles)",
    sec7title: "Ringkasan Semua Sifat Sudut",
    // Section 1
    s1p1a: "Bayangkan dua rel kereta yang membentang sejauh mata memandang — keduanya tidak pernah bertemu walau diperpanjang sampai tak terhingga. Itulah gambaran",
    s1bold: "dua garis sejajar",
    s1nota: "Notasi:",
    s1notaP2a: "Ketika garis ketiga (disebut",
    s1notaTransversal: "garis transversal / pemotong",
    s1notaP2b: ") memotong kedua garis sejajar itu, terbentuklah",
    s1notaAngles: "8 sudut",
    s1notaP2c: "unik yang punya hubungan menarik satu sama lain.",
    s1tipA: "terbentuk ∠A1, ∠A2, ∠A3, ∠A4.",
    s1tipB: "terbentuk ∠B1, ∠B2, ∠B3, ∠B4.",
    s1tipPotong: "(potong",
    s1atPointA: "Di titik A",
    s1atPointB: "Di titik B",
    s1notaWord1: "Garis",
    s1notaMeans: "artinya",
    s1notaParallel: "sejajar dengan",
    s1pengelompokan: "Pengelompokan Sudut:",
    s1dalam: "• Sudut dalam:",
    s1dalamTxt: "di antara dua garis sejajar → ∠A3, ∠A4 (di bawah g₁) dan ∠B1, ∠B2 (di atas g₂)",
    s1luar: "• Sudut luar:",
    s1luarTxt: "di luar area dua garis sejajar → ∠A1, ∠A2 dan ∠B3, ∠B4",
    // Section 2
    s2p1: "Sudut sehadap adalah pasangan sudut yang terletak di",
    s2bold: "posisi yang sama",
    s2p1b: "pada tiap titik potong — keduanya berada di sisi yang sama dari garis transversal dan sama-sama di atas (atau di bawah) garis sejajarnya.",
    s2property: "📌 Sifat: Sudut sehadap sama besar",
    s2tip: "Tips: Cara mudah mengidentifikasi sudut sehadap — posisinya selalu \"satu arah\", seperti bayangan di cermin yang dipindah ke garis satunya.",
    // Section 3
    s3p1: "Sudut dalam berseberangan berada di",
    s3bold1: "dalam",
    s3p1b: "(di antara dua garis sejajar) dan letaknya",
    s3bold2: "berseberangan",
    s3p1c: "dari garis transversal — satu di sisi kiri dan satu di sisi kanan.",
    s3property: "📌 Sifat: Sudut dalam berseberangan sama besar",
    s3tip: "Tips: Bayangkan huruf",
    s3tipBold: "Z",
    s3tipOr: "atau",
    s3tipBold2: "S",
    s3tipEnd: "yang terbentuk oleh garis-garis itu. Kedua sudut yang \"mentok\" di ujung huruf Z/S itulah sudut dalam berseberangan!",
    // Section 4
    s4p1: "Mirip dengan sudut dalam berseberangan, tapi kali ini keduanya berada di",
    s4bold1: "luar",
    s4p1b: "(di sisi terluar dari kedua garis sejajar), dan posisinya tetap berseberangan terhadap garis transversal.",
    s4property: "📌 Sifat: Sudut luar berseberangan sama besar",
    s4tip: "Tips: Sama seperti pola huruf Z/S, tapi kali ini \"lengan\" huruf Z ada di luar area antara dua garis sejajar.",
    // Section 5
    s5p1: "Sudut dalam sepihak keduanya berada",
    s5bold1: "di dalam",
    s5p1b: "(antara dua garis sejajar), dan terletak",
    s5bold2: "di sisi yang sama",
    s5p1c: "dari garis transversal. Sifatnya berbeda dari ketiga sifat sebelumnya — bukan sama besar, tapi",
    s5bold3: "saling berpelurus",
    s5property: "📌 Sifat: Sudut dalam sepihak berjumlah 180°",
    s5tip: "Tips: Bayangkan huruf",
    s5tipBold: "U",
    s5tipOr: "atau",
    s5tipBold2: "C",
    s5tipEnd: "yang terbentuk. Kedua sudut di \"dasar\" huruf C itulah sudut dalam sepihak — kalau dijumlah selalu 180°!",
    // Section 6
    s6p1: "Sudut luar sepihak terletak di luar dua garis sejajar dan pada sisi yang sama terhadap garis transversal. Kedua sudut itu saling berpelurus.",
    s6property: "📌 Sifat: Sudut luar sepihak berjumlah 180°",
    // Summary table
    tblJenis: "Jenis Sudut",
    tblPasangan: "Pasangan Contoh",
    tblHubungan: "Hubungan",
    tblSehadap: "Sehadap",
    tblDalamBers: "Dalam Berseberangan",
    tblLuarBers: "Luar Berseberangan",
    tblDalamSep: "Dalam Sepihak",
    tblLuarSep: "Luar Sepihak",
    tblSamaBesar: "Sama besar",
    tbl180: "= 180°",
    // Example questions/answers
    ex1qa: "Diketahui",
    ex1qb: "dipotong garis",
    ex1qc: ". Jika",
    ex1qd: ", tentukan besar:",
    ex1qa2: "a)",
    ex1qb2: "",
    ex1qc2: "b)",
    ex1qd2: "",
    ex1aa: "a) ∠B1 dan ∠A1 saling sehadap, sehingga sama besar:",
    ex1ab: "b) ∠A2 dan ∠A1 saling berpelurus karena membentuk garis lurus:",
    ex1ans: "Jawaban:",
    ex2q: "Garis",
    ex2qmid: "dipotong oleh garis",
    ex2qc: ". Diketahui",
    ex2qd: "dan",
    ex2qe: "Karena",
    ex2qf: "dan",
    ex2qg: "adalah sudut dalam berseberangan, tentukan nilai",
    ex2qh: "dan besar kedua sudut tersebut!",
    ex2cond: "Sudut dalam berseberangan → sama besar:",
    ex2calc: "Besar sudut-sudutnya:",
    ex2ans: "Jawaban:",
    ex3q: "Garis",
    ex3qmid: "dipotong garis",
    ex3qc: ". Diketahui",
    ex3qd: "dan",
    ex3qe: "adalah sudut dalam sepihak.",
    ex3qf: "Tentukan nilai",
    ex3qg: "dan besar setiap sudut yang terbentuk di titik A dan titik B!",
    ex3cond: "Sudut dalam sepihak → jumlahnya 180°:",
    ex3calc: "Besar sudut A3 dan B2:",
    ex3check: "Cek:",
    ex3calc2: "Sudut-sudut lain (bertolak belakang):",
    ex3suppPre: "berpelurus dengan",
    ex3suppPost: "",
    ex3ans: "Jawaban:",
    tipsBold: "Tips:",
    ingatBold: "Tips:",
  },
  en: {
    pageTitle: "PARALLEL LINES CUT BY A TRANSVERSAL",
    pageSubtitle2: "ANGLE RELATIONSHIPS",
    pageSubtitle: "Grade 7 · Lines & Angles · Mathematics",
    backBtn: "← Back to Lines & Angles",
    intisariTitle: "🌌 Key Summary",
    intisariP: "When two parallel lines are cut by a transversal, 8 angles are formed with",
    intisariBold: "5 important relationships",
    intisariEnd: ":",
    b1bold: "Corresponding angles", b1: "→ equal",
    b2bold: "Alternate interior angles", b2: "→ equal",
    b3bold: "Alternate exterior angles", b3: "→ equal",
    b4bold: "Co-interior angles", b4: "→ add up to 180°",
    b5bold: "Same-side exterior angles", b5: "→ add up to 180°",
    materiLabel: "📚 Material",
    examplesLabel: "✏️ Practice Problems",
    contoh: "EXAMPLE",
    pembahasan: "💡 Solution:",
    mudah: "EASY", sedang: "MEDIUM", sulit: "HARD",
    lgSejajar: "g₁ ∥ g₂ (parallel)",
    lgTransversal: "h = transversal line",
    lgAtas: "∠A1,A2,B1,B2 = above lines",
    lgBawah: "∠A3,A4,B3,B4 = below lines",
    svgSehadap: "∠A1 = ∠B1  (corresponding angles)",
    nextCorrespondingPair: "View another corresponding-angle pair →",
    svgDalamBers: "∠A3 = ∠B1  (alternate interior angles)",
    nextAlternateInteriorPair: "View another alternate-interior pair →",
    svgLuarBers: "∠A1 = ∠B3  (alternate exterior angles)",
    nextAlternateExteriorPair: "View another alternate-exterior pair →",
    svgDalamSep: "∠A3 + ∠B2 = 180°  (co-interior angles)",
    nextCoInteriorPair: "View another co-interior angle pair →",
    svgLuarSep: "∠A1 + ∠B4 = 180°  (same-side exterior angles)",
    nextSameSideExteriorPair: "View another same-side exterior pair →",
    sec1title: "First: What Are Parallel Lines?",
    sec2title: "Property 1 — Corresponding Angles",
    sec3title: "Property 2 — Alternate Interior Angles",
    sec4title: "Property 3 — Alternate Exterior Angles",
    sec5title: "Property 4 — Co-Interior (Same-Side Interior) Angles",
    sec6title: "Property 5 — Same-Side Exterior Angles",
    sec7title: "Summary of All Angle Properties",
    s1p1a: "Imagine two railway tracks stretching as far as the eye can see — they never meet no matter how far you extend them. This is the concept of",
    s1bold: "parallel lines",
    s1nota: "Notation:",
    s1notaP2a: "When a third line (called a",
    s1notaTransversal: "transversal",
    s1notaP2b: ") cuts the two parallel lines,",
    s1notaAngles: "8 unique angles",
    s1notaP2c: "are formed with interesting relationships between them.",
    s1tipA: "forms ∠A1, ∠A2, ∠A3, ∠A4.",
    s1tipB: "forms ∠B1, ∠B2, ∠B3, ∠B4.",
    s1tipPotong: "(cuts",
    s1atPointA: "At point A",
    s1atPointB: "At point B",
    s1notaWord1: "",
    s1notaMeans: "means",
    s1notaParallel: "is parallel to",
    s1pengelompokan: "Angle Classification:",
    s1dalam: "• Interior angles:",
    s1dalamTxt: "between the two parallel lines → ∠A3, ∠A4 (below g₁) and ∠B1, ∠B2 (above g₂)",
    s1luar: "• Exterior angles:",
    s1luarTxt: "outside the area between the parallel lines → ∠A1, ∠A2 and ∠B3, ∠B4",
    s2p1: "Corresponding angles are pairs of angles at the",
    s2bold: "same position",
    s2p1b: "at each intersection — both on the same side of the transversal and both above (or below) their respective parallel line.",
    s2property: "📌 Property: Corresponding angles are equal",
    s2tip: "Tips: The easy way to spot corresponding angles — they always face \"the same direction\", like a reflection shifted to the other line.",
    s3p1: "Alternate interior angles lie",
    s3bold1: "inside",
    s3p1b: "(between the two parallel lines) and on",
    s3bold2: "opposite sides",
    s3p1c: "of the transversal — one on each side of the transversal.",
    s3property: "📌 Property: Alternate interior angles are equal",
    s3tip: "Tips: Picture the letter",
    s3tipBold: "Z",
    s3tipOr: "or",
    s3tipBold2: "S",
    s3tipEnd: "formed by the lines. The two angles at the ends of the Z/S shape are the alternate interior angles!",
    s4p1: "Similar to alternate interior angles, but both lie",
    s4bold1: "outside",
    s4p1b: "(on the outermost sides of the parallel lines), and still on opposite sides of the transversal.",
    s4property: "📌 Property: Alternate exterior angles are equal",
    s4tip: "Tips: Same Z/S pattern, but this time the \"arms\" of the Z are outside the area between the parallel lines.",
    s5p1: "Co-interior angles are both",
    s5bold1: "interior",
    s5p1b: "(between the parallel lines) and on the",
    s5bold2: "same side",
    s5p1c: "of the transversal. Their property differs from the previous three — not equal, but",
    s5bold3: "supplementary",
    s5property: "📌 Property: Co-interior angles add up to 180°",
    s5tip: "Tips: Picture the letter",
    s5tipBold: "U",
    s5tipOr: "or",
    s5tipBold2: "C",
    s5tipEnd: "formed by the lines. The two angles at the \"base\" of the C are co-interior angles — they always sum to 180°!",
    s6p1: "Same-side exterior angles lie outside the parallel lines and on the same side of the transversal. They are supplementary.",
    s6property: "📌 Property: Same-side exterior angles add up to 180°",
    tblJenis: "Angle Type",
    tblPasangan: "Example Pair",
    tblHubungan: "Relationship",
    tblSehadap: "Corresponding",
    tblDalamBers: "Alternate Interior",
    tblLuarBers: "Alternate Exterior",
    tblDalamSep: "Co-Interior",
    tblLuarSep: "Same-Side Exterior",
    tblSamaBesar: "Equal",
    tbl180: "= 180°",
    ex1qa: "Given",
    ex1qb: "cut by line",
    ex1qc: ". If",
    ex1qd: ", find:",
    ex1qa2: "a)",
    ex1qb2: "",
    ex1qc2: "b)",
    ex1qd2: "",
    ex1aa: "a) ∠B1 and ∠A1 are corresponding angles, so they are equal:",
    ex1ab: "b) ∠A2 and ∠A1 form a supplementary linear pair:",
    ex1ans: "Answer:",
    ex2q: "Line",
    ex2qmid: "is cut by line",
    ex2qc: ". Given",
    ex2qd: "and",
    ex2qe: "Since",
    ex2qf: "and",
    ex2qg: "are alternate interior angles, find the value of",
    ex2qh: "and the measure of both angles!",
    ex2cond: "Alternate interior angles → equal:",
    ex2calc: "Angle measures:",
    ex2ans: "Answer:",
    ex3q: "Line",
    ex3qmid: "is cut by line",
    ex3qc: ". Given",
    ex3qd: "and",
    ex3qe: "are co-interior angles.",
    ex3qf: "Find the value of",
    ex3qg: "and all angles at points A and B!",
    ex3cond: "Co-interior angles → sum to 180°:",
    ex3calc: "Angles A3 and B2:",
    ex3check: "Check:",
    ex3calc2: "Other angles (vertical angles):",
    ex3suppPre: "supplementary to",
    ex3suppPost: "",
    ex3ans: "Answer:",
    tipsBold: "Tips:",
    ingatBold: "Tips:",
  },
  ja: {
    pageTitle: "平行線と角",
    pageSubtitle2: "横断線で切ったときの角の性質",
    pageSubtitle: "中学1年 · 直線と角 · 数学",
    backBtn: "← 直線と角に戻る",
    intisariTitle: "🌌 要点まとめ",
    intisariP: "2本の平行線が横断線で切られると、8つの角ができ、それらには",
    intisariBold: "5つの重要な性質",
    intisariEnd: "があります：",
    b1bold: "同位角", b1: "→ 等しい",
    b2bold: "錯角（内側・互い違い）", b2: "→ 等しい",
    b3bold: "錯角（外側・互い違い）", b3: "→ 等しい",
    b4bold: "同側内角", b4: "→ 和が180°",
    b5bold: "同側外角", b5: "→ 和が180°",
    materiLabel: "📚 内容",
    examplesLabel: "✏️ 練習問題",
    contoh: "例題",
    pembahasan: "💡 解説：",
    mudah: "基本", sedang: "標準", sulit: "発展",
    lgSejajar: "g₁ ∥ g₂ （平行）",
    lgTransversal: "h = 横断線",
    lgAtas: "∠A1,A2,B1,B2 = 直線の上側",
    lgBawah: "∠A3,A4,B3,B4 = 直線の下側",
    svgSehadap: "∠A1 = ∠B1  （同位角）",
    nextCorrespondingPair: "ほかの同位角ペアを見る →",
    svgDalamBers: "∠A3 = ∠B1  （錯角・内側）",
    nextAlternateInteriorPair: "別の錯角（内側）のペアを見る →",
    svgLuarBers: "∠A1 = ∠B3  （錯角・外側）",
    nextAlternateExteriorPair: "別の錯角（外側）のペアを見る →",
    svgDalamSep: "∠A3 + ∠B2 = 180°  （同側内角）",
    nextCoInteriorPair: "別の同側内角ペアを見る →",
    svgLuarSep: "∠A1 + ∠B4 = 180°  （同側外角）",
    nextSameSideExteriorPair: "別の同側外角ペアを見る →",
    sec1title: "まず：平行線とは何か？",
    sec2title: "性質1 — 同位角（Corresponding Angles）",
    sec3title: "性質2 — 錯角・内側（Alternate Interior Angles）",
    sec4title: "性質3 — 錯角・外側（Alternate Exterior Angles）",
    sec5title: "性質4 — 同側内角（Co-Interior Angles）",
    sec6title: "性質5 — 同側外角（Same-Side Exterior Angles）",
    sec7title: "すべての角の性質まとめ",
    s1p1a: "鉄道のレールが地平線まで延びているところを想像してください — どこまで伸ばしても2本のレールは交わりません。これが",
    s1bold: "平行線",
    s1nota: "記号：",
    s1notaP2a: "3本目の直線（",
    s1notaTransversal: "横断線",
    s1notaP2b: "という）が2本の平行線を切ると、",
    s1notaAngles: "8つの角",
    s1notaP2c: "ができ、それらの間に興味深い関係があります。",
    s1tipA: "で∠A1, ∠A2, ∠A3, ∠A4ができる。",
    s1tipB: "で∠B1, ∠B2, ∠B3, ∠B4ができる。",
    s1tipPotong: "（切る",
    s1atPointA: "A点",
    s1atPointB: "B点",
    s1notaWord1: "",
    s1notaMeans: "は",
    s1notaParallel: "と平行",
    s1pengelompokan: "角の分類：",
    s1dalam: "• 内角：",
    s1dalamTxt: "2本の平行線の間 → ∠A3, ∠A4（g₁の下）と∠B1, ∠B2（g₂の上）",
    s1luar: "• 外角：",
    s1luarTxt: "平行線の外側 → ∠A1, ∠A2と∠B3, ∠B4",
    s2p1: "同位角は各交点で",
    s2bold: "同じ位置",
    s2p1b: "にある角の組です — 横断線の同じ側にあり、どちらも平行線の上側（または下側）にあります。",
    s2property: "📌 性質：同位角は等しい",
    s2tip: "ヒント：同位角の見つけ方 — 常に「同じ向き」に並んでいます。もう一方の直線に移した鏡像のようなものです。",
    s3p1: "錯角（内側）は",
    s3bold1: "内側",
    s3p1b: "（2本の平行線の間）にあり、横断線を",
    s3bold2: "挟んで反対側",
    s3p1c: "に位置します — 横断線の左右に1つずつあります。",
    s3property: "📌 性質：錯角（内側）は等しい",
    s3tip: "ヒント：直線でできる",
    s3tipBold: "Z",
    s3tipOr: "または",
    s3tipBold2: "S",
    s3tipEnd: "の字を想像してください。Z/Sの両端の角が錯角（内側）です！",
    s4p1: "錯角（内側）と似ていますが、今度は両方が",
    s4bold1: "外側",
    s4p1b: "（平行線の外側）にあり、横断線の反対側に位置します。",
    s4property: "📌 性質：錯角（外側）は等しい",
    s4tip: "ヒント：Z/Sのパターンと同じですが、Zの「腕」が平行線の外側にあります。",
    s5p1: "同側内角はどちらも",
    s5bold1: "内側",
    s5p1b: "（平行線の間）にあり、横断線の",
    s5bold2: "同じ側",
    s5p1c: "に位置します。前の3つの性質と異なり — 等しいのではなく、",
    s5bold3: "補角（和が180°）",
    s5property: "📌 性質：同側内角の和は180°",
    s5tip: "ヒント：直線でできる",
    s5tipBold: "U",
    s5tipOr: "または",
    s5tipBold2: "C",
    s5tipEnd: "の字を想像してください。Cのベースにある2つの角が同側内角です — 合計すると常に180°！",
    s6p1: "同側外角は2本の平行線の外側にあり、横断線の同じ側に位置します。2つの角の和は180°です。",
    s6property: "📌 性質：同側外角の和は180°",
    tblJenis: "角の種類",
    tblPasangan: "例のペア",
    tblHubungan: "関係",
    tblSehadap: "同位角",
    tblDalamBers: "錯角（内側）",
    tblLuarBers: "錯角（外側）",
    tblDalamSep: "同側内角",
    tblLuarSep: "同側外角",
    tblSamaBesar: "等しい",
    tbl180: "= 180°",
    ex1qa: "既知：",
    ex1qb: "を直線",
    ex1qc: "が切る。",
    ex1qd: "のとき、次を求めなさい：",
    ex1qa2: "a)",
    ex1qb2: "",
    ex1qc2: "b)",
    ex1qd2: "",
    ex1aa: "a) ∠B1と∠A1は同位角なので等しい：",
    ex1ab: "b) ∠A2と∠A1は一直線をつくる補角：",
    ex1ans: "答え：",
    ex2q: "直線",
    ex2qmid: "を直線",
    ex2qc: "が切る。",
    ex2qd: "と",
    ex2qe: "　",
    ex2qf: "と",
    ex2qg: "が錯角（内側）のとき、",
    ex2qh: "の値と両角の大きさを求めなさい！",
    ex2cond: "錯角（内側）→ 等しい：",
    ex2calc: "各角の大きさ：",
    ex2ans: "答え：",
    ex3q: "直線",
    ex3qmid: "を直線",
    ex3qc: "が切る。",
    ex3qd: "と",
    ex3qe: "は同側内角です。",
    ex3qf: "の値と",
    ex3qg: "点A・点Bのすべての角を求めなさい！",
    ex3cond: "同側内角 → 和が180°：",
    ex3calc: "∠A3と∠B2の大きさ：",
    ex3check: "確認：",
    ex3calc2: "他の角（対頂角）：",
    ex3suppPre: "補角：",
    ex3suppPost: "",
    ex3ans: "答え：",
    tipsBold: "ヒント：",
    ingatBold: "ヒント：",
  },
  "ms-MY": {
    pageTitle: "GARIS SELARI DIPOTONG OLEH GARIS RENTAS",
    pageSubtitle2: "HUBUNGAN SUDUT",
    pageSubtitle: "Tingkatan 1 (Kelas 7) · Garis & Sudut · Matematik",
    backBtn: "← Kembali ke Garis & Sudut",
    intisariTitle: "🌌 Ringkasan Utama",
    intisariP: "Apabila dua garis selari dipotong oleh garis rentas, 8 sudut terbentuk dengan",
    intisariBold: "5 hubungan penting",
    intisariEnd: ":",
    b1bold: "Sudut sepadan", b1: "→ sama besar",
    b2bold: "Sudut selang-seli dalam", b2: "→ sama besar",
    b3bold: "Sudut selang-seli luar", b3: "→ sama besar",
    b4bold: "Sudut dalam sepihak", b4: "→ jumlahnya 180°",
    b5bold: "Sudut luar sepihak", b5: "→ jumlahnya 180°",
    materiLabel: "📚 Bahan",
    examplesLabel: "✏️ Latihan Soal",
    contoh: "CONTOH",
    pembahasan: "💡 Penyelesaian:",
    mudah: "MUDAH", sedang: "SEDERHANA", sulit: "SUKAR",
    lgSejajar: "g₁ ∥ g₂ (selari)",
    lgTransversal: "h = garis rentas",
    lgAtas: "∠A1,A2,B1,B2 = di atas garis",
    lgBawah: "∠A3,A4,B3,B4 = di bawah garis",
    svgSehadap: "∠A1 = ∠B1  (sudut sepadan)",
    nextCorrespondingPair: "Lihat pasangan sudut sepadan yang lain →",
    svgDalamBers: "∠A3 = ∠B1  (sudut selang-seli dalam)",
    nextAlternateInteriorPair: "Lihat pasangan sudut selang-seli dalam yang lain →",
    svgLuarBers: "∠A1 = ∠B3  (sudut selang-seli luar)",
    nextAlternateExteriorPair: "Lihat pasangan sudut selang-seli luar yang lain →",
    svgDalamSep: "∠A3 + ∠B2 = 180°  (sudut dalam sepihak)",
    nextCoInteriorPair: "Lihat pasangan sudut dalam sepihak yang lain →",
    svgLuarSep: "∠A1 + ∠B4 = 180°  (sudut luar sepihak)",
    nextSameSideExteriorPair: "Lihat pasangan sudut luar sepihak yang lain →",
    sec1title: "Pertama: Apakah Garis Selari?",
    sec2title: "Sifat 1 — Sudut Sepadan",
    sec3title: "Sifat 2 — Sudut Selang-seli Dalam",
    sec4title: "Sifat 3 — Sudut Selang-seli Luar",
    sec5title: "Sifat 4 — Sudut Dalam Sepihak",
    sec6title: "Sifat 5 — Sudut Luar Sepihak",
    sec7title: "Ringkasan Semua Sifat Sudut",
    s1p1a: "Bayangkan dua landasan kereta api yang terbentang sejauh mata memandang — keduanya tidak pernah bertemu walau sejauh mana pun dipanjangkan. Inilah konsep",
    s1bold: "garis selari",
    s1nota: "Tatatanda:",
    s1notaP2a: "Apabila garis ketiga (dipanggil",
    s1notaTransversal: "garis rentas",
    s1notaP2b: ") memotong kedua-dua garis selari itu,",
    s1notaAngles: "8 sudut unik",
    s1notaP2c: "terbentuk dengan hubungan yang menarik antara satu sama lain.",
    s1tipA: "membentuk ∠A1, ∠A2, ∠A3, ∠A4.",
    s1tipB: "membentuk ∠B1, ∠B2, ∠B3, ∠B4.",
    s1tipPotong: "(memotong",
    s1atPointA: "Pada titik A",
    s1atPointB: "Pada titik B",
    s1notaWord1: "",
    s1notaMeans: "bermaksud",
    s1notaParallel: "selari dengan",
    s1pengelompokan: "Pengelasan Sudut:",
    s1dalam: "• Sudut dalam:",
    s1dalamTxt: "di antara dua garis selari → ∠A3, ∠A4 (di bawah g₁) dan ∠B1, ∠B2 (di atas g₂)",
    s1luar: "• Sudut luar:",
    s1luarTxt: "di luar kawasan antara dua garis selari → ∠A1, ∠A2 dan ∠B3, ∠B4",
    s2p1: "Sudut sepadan ialah pasangan sudut pada",
    s2bold: "kedudukan yang sama",
    s2p1b: "di setiap persilangan — kedua-duanya di sebelah yang sama garis rentas dan kedua-duanya di atas (atau di bawah) garis selari masing-masing.",
    s2property: "📌 Sifat: Sudut sepadan sama besar",
    s2tip: "Tip: Cara mudah mengenal sudut sepadan — keduanya sentiasa menghadap \"arah yang sama\", seperti bayang-bayang yang dianjak ke garis lain.",
    s3p1: "Sudut selang-seli dalam terletak",
    s3bold1: "di dalam",
    s3p1b: "(di antara dua garis selari) dan di",
    s3bold2: "sebelah yang bertentangan",
    s3p1c: "garis rentas — satu di setiap sebelah garis rentas.",
    s3property: "📌 Sifat: Sudut selang-seli dalam sama besar",
    s3tip: "Tip: Bayangkan huruf",
    s3tipBold: "Z",
    s3tipOr: "atau",
    s3tipBold2: "S",
    s3tipEnd: "yang dibentuk oleh garis-garis itu. Dua sudut di hujung bentuk Z/S ialah sudut selang-seli dalam!",
    s4p1: "Serupa dengan sudut selang-seli dalam, tetapi kedua-duanya terletak",
    s4bold1: "di luar",
    s4p1b: "(di sisi paling luar garis selari), dan masih di sebelah yang bertentangan garis rentas.",
    s4property: "📌 Sifat: Sudut selang-seli luar sama besar",
    s4tip: "Tip: Corak Z/S yang sama, tetapi kali ini \"lengan\" Z berada di luar kawasan antara garis selari.",
    s5p1: "Sudut dalam sepihak kedua-duanya",
    s5bold1: "di dalam",
    s5p1b: "(di antara garis selari) dan di",
    s5bold2: "sebelah yang sama",
    s5p1c: "garis rentas. Sifatnya berbeza daripada tiga sifat sebelumnya — tidak sama besar, tetapi",
    s5bold3: "penggenap",
    s5property: "📌 Sifat: Sudut dalam sepihak berjumlah 180°",
    s5tip: "Tip: Bayangkan huruf",
    s5tipBold: "U",
    s5tipOr: "atau",
    s5tipBold2: "C",
    s5tipEnd: "yang dibentuk oleh garis-garis itu. Dua sudut pada \"tapak\" huruf C ialah sudut dalam sepihak — jumlahnya sentiasa 180°!",
    s6p1: "Sudut luar sepihak terletak di luar garis selari dan di sebelah yang sama garis rentas. Kedua-duanya penggenap.",
    s6property: "📌 Sifat: Sudut luar sepihak berjumlah 180°",
    tblJenis: "Jenis Sudut",
    tblPasangan: "Contoh Pasangan",
    tblHubungan: "Hubungan",
    tblSehadap: "Sepadan",
    tblDalamBers: "Selang-seli Dalam",
    tblLuarBers: "Selang-seli Luar",
    tblDalamSep: "Dalam Sepihak",
    tblLuarSep: "Luar Sepihak",
    tblSamaBesar: "Sama besar",
    tbl180: "= 180°",
    ex1qa: "Diberi",
    ex1qb: "dipotong oleh garis",
    ex1qc: ". Jika",
    ex1qd: ", cari:",
    ex1qa2: "a)",
    ex1qb2: "",
    ex1qc2: "b)",
    ex1qd2: "",
    ex1aa: "a) ∠B1 dan ∠A1 ialah sudut sepadan, maka keduanya sama besar:",
    ex1ab: "b) ∠A2 dan ∠A1 membentuk pasangan lurus penggenap:",
    ex1ans: "Jawapan:",
    ex2q: "Garis",
    ex2qmid: "dipotong oleh garis",
    ex2qc: ". Diberi",
    ex2qd: "dan",
    ex2qe: "Oleh sebab",
    ex2qf: "dan",
    ex2qg: "ialah sudut selang-seli dalam, cari nilai",
    ex2qh: "dan ukuran kedua-dua sudut itu!",
    ex2cond: "Sudut selang-seli dalam → sama besar:",
    ex2calc: "Ukuran sudut:",
    ex2ans: "Jawapan:",
    ex3q: "Garis",
    ex3qmid: "dipotong oleh garis",
    ex3qc: ". Diberi",
    ex3qd: "dan",
    ex3qe: "ialah sudut dalam sepihak.",
    ex3qf: "Cari nilai",
    ex3qg: "dan semua sudut pada titik A dan B!",
    ex3cond: "Sudut dalam sepihak → berjumlah 180°:",
    ex3calc: "Sudut A3 dan B2:",
    ex3check: "Semak:",
    ex3calc2: "Sudut lain (sudut bertentang bucu):",
    ex3suppPre: "penggenap kepada",
    ex3suppPost: "",
    ex3ans: "Jawapan:",
    tipsBold: "Petua:",
    ingatBold: "Petua:",
  },
  "zh-CN": {
    pageTitle: "平行线被截线所截",
    pageSubtitle2: "角的关系",
    pageSubtitle: "七年级 · 直线与角 · 数学",
    backBtn: "← 返回直线与角",
    intisariTitle: "🌌 要点总结",
    intisariP: "当两条平行线被一条截线所截时，会形成 8 个角，它们之间有",
    intisariBold: "5 种重要关系",
    intisariEnd: ":",
    b1bold: "同位角", b1: "→ 相等",
    b2bold: "内错角", b2: "→ 相等",
    b3bold: "外错角", b3: "→ 相等",
    b4bold: "同旁内角", b4: "→ 和为 180°",
    b5bold: "同旁外角", b5: "→ 和为 180°",
    materiLabel: "📚 学习内容",
    examplesLabel: "✏️ 练习题",
    contoh: "例题",
    pembahasan: "💡 解答：",
    mudah: "简单", sedang: "中等", sulit: "困难",
    lgSejajar: "g₁ ∥ g₂（平行）",
    lgTransversal: "h = 截线",
    lgAtas: "∠A1,A2,B1,B2 = 在直线上方",
    lgBawah: "∠A3,A4,B3,B4 = 在直线下方",
    svgSehadap: "∠A1 = ∠B1  （同位角）",
    nextCorrespondingPair: "查看另一对同位角 →",
    svgDalamBers: "∠A3 = ∠B1  （内错角）",
    nextAlternateInteriorPair: "查看另一对内错角 →",
    svgLuarBers: "∠A1 = ∠B3  （外错角）",
    nextAlternateExteriorPair: "查看另一对外错角 →",
    svgDalamSep: "∠A3 + ∠B2 = 180°  （同旁内角）",
    nextCoInteriorPair: "查看另一对同旁内角 →",
    svgLuarSep: "∠A1 + ∠B4 = 180°  （同旁外角）",
    nextSameSideExteriorPair: "查看另一对同旁外角 →",
    sec1title: "首先：什么是平行线？",
    sec2title: "性质 1——同位角",
    sec3title: "性质 2——内错角",
    sec4title: "性质 3——外错角",
    sec5title: "性质 4——同旁内角",
    sec6title: "性质 5——同旁外角",
    sec7title: "所有角的性质小结",
    s1p1a: "想象两条一直延伸到视线尽头的铁轨——无论延伸多远，它们永不相交。这就是",
    s1bold: "平行线",
    s1nota: "记号：",
    s1notaP2a: "当第三条直线（称为",
    s1notaTransversal: "截线",
    s1notaP2b: "）与两条平行线相交时，",
    s1notaAngles: "会形成 8 个不同的角",
    s1notaP2c: "，它们之间有有趣的关系。",
    s1tipA: "形成 ∠A1、∠A2、∠A3、∠A4。",
    s1tipB: "形成 ∠B1、∠B2、∠B3、∠B4。",
    s1tipPotong: "（截",
    s1atPointA: "在点 A",
    s1atPointB: "在点 B",
    s1notaWord1: "",
    s1notaMeans: "表示",
    s1notaParallel: "平行于",
    s1pengelompokan: "角的分类：",
    s1dalam: "• 内角：",
    s1dalamTxt: "位于两条平行线之间 → ∠A3、∠A4（在 g₁ 下方）和 ∠B1、∠B2（在 g₂ 上方）",
    s1luar: "• 外角：",
    s1luarTxt: "位于两条平行线所夹区域之外 → ∠A1、∠A2 和 ∠B3、∠B4",
    s2p1: "同位角是在每个交点处",
    s2bold: "位置相同",
    s2p1b: "的一对角——它们都在截线的同一侧，并且都在各自平行线的上方（或下方）。",
    s2property: "📌 性质：同位角相等",
    s2tip: "提示：识别同位角的简单方法——它们总是“朝向同一个方向”，就像平移到另一条线上的影子。",
    s3p1: "内错角位于",
    s3bold1: "内部",
    s3p1b: "（两条平行线之间），并且在截线的",
    s3bold2: "两侧",
    s3p1c: "——截线的每一侧各有一个。",
    s3property: "📌 性质：内错角相等",
    s3tip: "提示：想象由这些直线构成的字母",
    s3tipBold: "Z",
    s3tipOr: "或",
    s3tipBold2: "S",
    s3tipEnd: "。Z/S 形两端的两个角就是内错角！",
    s4p1: "与内错角类似，但这两个角都位于",
    s4bold1: "外部",
    s4p1b: "（平行线的最外侧），并且仍然在截线的两侧。",
    s4property: "📌 性质：外错角相等",
    s4tip: "提示：同样是 Z/S 的形状，但这次 Z 的“臂”在两条平行线所夹区域之外。",
    s5p1: "同旁内角都在",
    s5bold1: "内部",
    s5p1b: "（平行线之间），并且在截线的",
    s5bold2: "同一侧",
    s5p1c: "。它们的性质与前三种不同——不是相等，而是",
    s5bold3: "互补",
    s5property: "📌 性质：同旁内角之和为 180°",
    s5tip: "提示：想象由这些直线构成的字母",
    s5tipBold: "U",
    s5tipOr: "或",
    s5tipBold2: "C",
    s5tipEnd: "。Z/S 换成 C 后，C 的“底部”两个角就是同旁内角——它们的和始终是 180°！",
    s6p1: "同旁外角位于平行线之外，并且在截线的同一侧。它们互补。",
    s6property: "📌 性质：同旁外角之和为 180°",
    tblJenis: "角的类型",
    tblPasangan: "示例角对",
    tblHubungan: "位置关系",
    tblSehadap: "同位角",
    tblDalamBers: "内错角",
    tblLuarBers: "外错角",
    tblDalamSep: "同旁内角",
    tblLuarSep: "同旁外角",
    tblSamaBesar: "相等",
    tbl180: "= 180°",
    ex1qa: "已知",
    ex1qb: "被直线",
    ex1qc: "所截。如果",
    ex1qd: "，求：",
    ex1qa2: "a)",
    ex1qb2: "",
    ex1qc2: "b)",
    ex1qd2: "",
    ex1aa: "a) ∠B1 与 ∠A1 是同位角，所以它们相等：",
    ex1ab: "b) ∠A2 与 ∠A1 构成互补的邻角（线性对）：",
    ex1ans: "答：",
    ex2q: "直线",
    ex2qmid: "被直线",
    ex2qc: "所截。已知",
    ex2qd: "和",
    ex2qe: "因为",
    ex2qf: "和",
    ex2qg: "是内错角，求",
    ex2qh: "的值以及这两个角的度数！",
    ex2cond: "内错角 → 相等：",
    ex2calc: "角的度数：",
    ex2ans: "答：",
    ex3q: "直线",
    ex3qmid: "被直线",
    ex3qc: "所截。已知",
    ex3qd: "和",
    ex3qe: "是同旁内角。",
    ex3qf: "求",
    ex3qg: "的值以及点 A 和点 B 处的所有角！",
    ex3cond: "同旁内角 → 和为 180°：",
    ex3calc: "角 A3 和 B2：",
    ex3check: "验算：",
    ex3calc2: "其他角（对顶角）：",
    ex3suppPre: "与",
    ex3suppPost: " 互补",
    ex3ans: "答：",
    tipsBold: "提示：",
    ingatBold: "提示：",
  },
  "ru": {
    pageTitle: "ПАРАЛЛЕЛЬНЫЕ ПРЯМЫЕ, ПЕРЕСЕЧЁННЫЕ СЕКУЩЕЙ",
    pageSubtitle2: "СООТНОШЕНИЯ МЕЖДУ УГЛАМИ",
    pageSubtitle: "7 класс · Прямые и углы · Математика",
    backBtn: "← Назад к «Прямые и углы»",
    intisariTitle: "🌌 Главное",
    intisariP: "Когда две параллельные прямые пересечены секущей, образуется 8 углов с",
    intisariBold: "5 важными соотношениями",
    intisariEnd: ":",
    b1bold: "Соответственные углы", b1: "→ равны",
    b2bold: "Внутренние накрест лежащие углы", b2: "→ равны",
    b3bold: "Внешние накрест лежащие углы", b3: "→ равны",
    b4bold: "Внутренние односторонние углы", b4: "→ в сумме 180°",
    b5bold: "Внешние односторонние углы", b5: "→ в сумме 180°",
    materiLabel: "📚 Материал",
    examplesLabel: "✏️ Упражнения",
    contoh: "ПРИМЕР",
    pembahasan: "💡 Решение:",
    mudah: "ЛЕГКО", sedang: "СРЕДНЕ", sulit: "СЛОЖНО",
    lgSejajar: "g₁ ∥ g₂ (параллельны)",
    lgTransversal: "h = секущая",
    lgAtas: "∠A1,A2,B1,B2 = над прямыми",
    lgBawah: "∠A3,A4,B3,B4 = под прямыми",
    svgSehadap: "∠A1 = ∠B1  (соответственные углы)",
    nextCorrespondingPair: "Показать другую пару соответственных углов →",
    svgDalamBers: "∠A3 = ∠B1  (внутренние накрест лежащие углы)",
    nextAlternateInteriorPair: "Показать другую пару внутренних накрест лежащих углов →",
    svgLuarBers: "∠A1 = ∠B3  (внешние накрест лежащие углы)",
    nextAlternateExteriorPair: "Показать другую пару внешних накрест лежащих углов →",
    svgDalamSep: "∠A3 + ∠B2 = 180°  (внутренние односторонние углы)",
    nextCoInteriorPair: "Показать другую пару внутренних односторонних углов →",
    svgLuarSep: "∠A1 + ∠B4 = 180°  (внешние односторонние углы)",
    nextSameSideExteriorPair: "Показать другую пару внешних односторонних углов →",
    sec1title: "Сначала: что такое параллельные прямые?",
    sec2title: "Свойство 1 — соответственные углы",
    sec3title: "Свойство 2 — внутренние накрест лежащие углы",
    sec4title: "Свойство 3 — внешние накрест лежащие углы",
    sec5title: "Свойство 4 — внутренние односторонние углы",
    sec6title: "Свойство 5 — внешние односторонние углы",
    sec7title: "Итог: все свойства углов",
    s1p1a: "Представьте два железнодорожных пути, уходящих до самого горизонта: они никогда не встречаются, как бы далеко их ни продолжали. Это понятие",
    s1bold: "параллельных прямых",
    s1nota: "Обозначение:",
    s1notaP2a: "Когда третья прямая (называемая",
    s1notaTransversal: "секущей",
    s1notaP2b: ") пересекает две параллельные прямые,",
    s1notaAngles: "образуется 8 различных углов",
    s1notaP2c: ", между которыми есть интересные соотношения.",
    s1tipA: "образует ∠A1, ∠A2, ∠A3, ∠A4.",
    s1tipB: "образует ∠B1, ∠B2, ∠B3, ∠B4.",
    s1tipPotong: "(пересекает",
    s1atPointA: "В точке A",
    s1atPointB: "В точке B",
    s1notaWord1: "",
    s1notaMeans: "означает",
    s1notaParallel: "параллельна",
    s1pengelompokan: "Классификация углов:",
    s1dalam: "• Внутренние углы:",
    s1dalamTxt: "между двумя параллельными прямыми → ∠A3, ∠A4 (под g₁) и ∠B1, ∠B2 (над g₂)",
    s1luar: "• Внешние углы:",
    s1luarTxt: "вне области между параллельными прямыми → ∠A1, ∠A2 и ∠B3, ∠B4",
    s2p1: "Соответственные углы — это пары углов, расположенных на",
    s2bold: "одинаковых местах",
    s2p1b: "в каждой точке пересечения: оба по одну сторону от секущей и оба выше (или ниже) своей параллельной прямой.",
    s2property: "📌 Свойство: соответственные углы равны",
    s2tip: "Совет: соответственные углы легко заметить — они всегда «смотрят в одну сторону», как отражение, сдвинутое на другую прямую.",
    s3p1: "Внутренние накрест лежащие углы лежат",
    s3bold1: "внутри",
    s3p1b: "(между двумя параллельными прямыми) и по",
    s3bold2: "разные стороны",
    s3p1c: "от секущей — по одному с каждой стороны секущей.",
    s3property: "📌 Свойство: внутренние накрест лежащие углы равны",
    s3tip: "Совет: представьте букву",
    s3tipBold: "Z",
    s3tipOr: "или",
    s3tipBold2: "S",
    s3tipEnd: ", образованную прямыми. Два угла на концах фигуры Z/S — внутренние накрест лежащие!",
    s4p1: "Похожи на внутренние накрест лежащие, но оба лежат",
    s4bold1: "снаружи",
    s4p1b: "(на внешних сторонах параллельных прямых) и по-прежнему по разные стороны от секущей.",
    s4property: "📌 Свойство: внешние накрест лежащие углы равны",
    s4tip: "Совет: тот же узор Z/S, но теперь «плечи» буквы Z находятся вне области между параллельными прямыми.",
    s5p1: "Внутренние односторонние углы оба лежат",
    s5bold1: "внутри",
    s5p1b: "(между параллельными прямыми) и по",
    s5bold2: "одну сторону",
    s5p1c: "от секущей. Их свойство отличается от трёх предыдущих — они не равны, а",
    s5bold3: "дополняют друг друга до 180°",
    s5property: "📌 Свойство: внутренние односторонние углы в сумме дают 180°",
    s5tip: "Совет: представьте букву",
    s5tipBold: "U",
    s5tipOr: "или",
    s5tipBold2: "C",
    s5tipEnd: ", образованную прямыми. Два угла у «основания» буквы C — внутренние односторонние, их сумма всегда 180°!",
    s6p1: "Внешние односторонние углы лежат вне параллельных прямых и по одну сторону от секущей. Их сумма равна 180°.",
    s6property: "📌 Свойство: внешние односторонние углы в сумме дают 180°",
    tblJenis: "Тип угла",
    tblPasangan: "Пример пары",
    tblHubungan: "Расположение",
    tblSehadap: "Соответственные",
    tblDalamBers: "Внутренние накрест лежащие",
    tblLuarBers: "Внешние накрест лежащие",
    tblDalamSep: "Внутренние односторонние",
    tblLuarSep: "Внешние односторонние",
    tblSamaBesar: "Равны",
    tbl180: "= 180°",
    ex1qa: "Дано",
    ex1qb: "пересечены прямой",
    ex1qc: ". Если",
    ex1qd: ", найдите:",
    ex1qa2: "a)",
    ex1qb2: "",
    ex1qc2: "b)",
    ex1qd2: "",
    ex1aa: "а) ∠B1 и ∠A1 — соответственные углы, поэтому они равны:",
    ex1ab: "б) ∠A2 и ∠A1 образуют смежные углы (в сумме 180°):",
    ex1ans: "Ответ:",
    ex2q: "Прямая",
    ex2qmid: "пересечена прямой",
    ex2qc: ". Дано",
    ex2qd: "и",
    ex2qe: "Так как",
    ex2qf: "и",
    ex2qg: "— внутренние накрест лежащие углы, найдите значение",
    ex2qh: "и величину обоих углов!",
    ex2cond: "Внутренние накрест лежащие углы → равны:",
    ex2calc: "Величины углов:",
    ex2ans: "Ответ:",
    ex3q: "Прямая",
    ex3qmid: "пересечена прямой",
    ex3qc: ". Дано",
    ex3qd: "и",
    ex3qe: "— внутренние односторонние углы.",
    ex3qf: "Найдите значение",
    ex3qg: "и все углы в точках A и B!",
    ex3cond: "Внутренние односторонние углы → сумма 180°:",
    ex3calc: "Углы A3 и B2:",
    ex3check: "Проверка:",
    ex3calc2: "Остальные углы (вертикальные):",
    ex3suppPre: "смежный с",
    ex3suppPost: "",
    ex3ans: "Ответ:",
    tipsBold: "Совет:",
    ingatBold: "Совет:",
  },
};

type UI = typeof uiMap.id;

/* ──────────────────────────────────────────
   SVG DIAGRAMS
────────────────────────────────────────── */

const TRANSVERSAL_ANGLE = Math.atan2(180, 84) * 180 / Math.PI;
const ANGLE_SECTORS = [
  [180 + TRANSVERSAL_ANGLE, 360],
  [180, 180 + TRANSVERSAL_ANGLE],
  [TRANSVERSAL_ANGLE, 180],
  [0, TRANSVERSAL_ANGLE],
] as const;
const POINT_A = { x: 106, y: 70 };
const POINT_B = { x: 78 + 84 * 145 / 180, y: 155 };
const ANGLE_LABEL_OFFSETS = [
  { x: 12, y: -9 },
  { x: -24, y: -9 },
  { x: -12, y: 15 },
  { x: 24, y: 15 },
] as const;

const angleLabelPosition = (center: { x: number; y: number }, angleNumber: 1 | 2 | 3 | 4) => {
  const offset = ANGLE_LABEL_OFFSETS[angleNumber - 1];
  return {
    x: center.x + offset.x,
    y: center.y + offset.y,
  };
};

const angleSectorPath = (center: { x: number; y: number }, angleNumber: 1 | 2 | 3 | 4) => {
  const [startAngle, endAngle] = ANGLE_SECTORS[angleNumber - 1];
  const pointAt = (angle: number) => ({
    x: center.x + Math.cos(angle * Math.PI / 180) * 19,
    y: center.y + Math.sin(angle * Math.PI / 180) * 19,
  });
  const start = pointAt(startAngle);
  const end = pointAt(endAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${center.x} ${center.y} L ${start.x} ${start.y} A 19 19 0 ${largeArc} 1 ${end.x} ${end.y} Z`;
};

const AngleSector = ({ center, angleNumber, color }: {
  center: { x: number; y: number }; angleNumber: 1 | 2 | 3 | 4; color: string;
}) => (
  <path d={angleSectorPath(center, angleNumber)} fill={color} fillOpacity="0.25" stroke={color} strokeWidth="1.5" />
);

const AngleLabel = ({ center, angleNumber, color, children, offsetX = 0 }: {
  center: { x: number; y: number }; angleNumber: 1 | 2 | 3 | 4; color: string; children: string; offsetX?: number;
}) => {
  const position = angleLabelPosition(center, angleNumber);
  return (
    <text x={position.x + offsetX} y={position.y} fill={color} fontSize="10" fontFamily="monospace" textAnchor="middle">
      {children}
    </text>
  );
};

const DuaGarisSVGAll = ({ lgSejajar, lgTransversal, lgAtas, lgBawah }: {
  lgSejajar: string; lgTransversal: string; lgAtas: string; lgBawah: string;
}) => (
  <svg viewBox="0 0 340 335" className="w-full max-w-sm mx-auto my-3">
    <defs>
      <marker id="ar1" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0,0 L0,6 L8,3 z" fill="#22d3ee" />
      </marker>
      <marker id="ar2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0,0 L0,6 L8,3 z" fill="#a78bfa" />
      </marker>
      <marker id="ar3" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0,0 L0,6 L8,3 z" fill="#fb923c" />
      </marker>
      <marker id="ar1L" markerWidth="8" markerHeight="8" refX="2" refY="3" orient="auto-start-reverse">
        <path d="M8,0 L8,6 L0,3 z" fill="#22d3ee" />
      </marker>
      <marker id="ar2L" markerWidth="8" markerHeight="8" refX="2" refY="3" orient="auto-start-reverse">
        <path d="M8,0 L8,6 L0,3 z" fill="#a78bfa" />
      </marker>
    </defs>
    <line x1="20" y1="80" x2="305" y2="80" stroke="#22d3ee" strokeWidth="2.5"
      markerEnd="url(#ar1)" markerStart="url(#ar1L)" />
    <text x="310" y="84" fill="#22d3ee" fontSize="13" fontFamily="monospace">g₁</text>
    <line x1="20" y1="180" x2="305" y2="180" stroke="#a78bfa" strokeWidth="2.5"
      markerEnd="url(#ar2)" markerStart="url(#ar2L)" />
    <text x="310" y="184" fill="#a78bfa" fontSize="13" fontFamily="monospace">g₂</text>
    <line x1="90" y1="15" x2="210" y2="245" stroke="#fb923c" strokeWidth="2.5"
      markerEnd="url(#ar3)" />
    <text x="213" y="248" fill="#fb923c" fontSize="13" fontFamily="monospace">h</text>
    <circle cx="123.913" cy="80" r="3.5" fill="#facc15" />
    <text x="123.913" y="53" fill="#facc15" fontSize="13" fontFamily="monospace" fontWeight="bold" textAnchor="middle">A</text>
    <text x={angleLabelPosition({ x: 123.913, y: 80 }, 2).x} y={angleLabelPosition({ x: 123.913, y: 80 }, 2).y} fill="#4ade80" fontSize="9" fontFamily="monospace" textAnchor="middle">∠A2</text>
    <text x={angleLabelPosition({ x: 123.913, y: 80 }, 1).x} y={angleLabelPosition({ x: 123.913, y: 80 }, 1).y} fill="#4ade80" fontSize="9" fontFamily="monospace" textAnchor="middle">∠A1</text>
    <text x={angleLabelPosition({ x: 123.913, y: 80 }, 3).x} y={angleLabelPosition({ x: 123.913, y: 80 }, 3).y} fill="#f472b6" fontSize="9" fontFamily="monospace" textAnchor="middle">∠A3</text>
    <text x={angleLabelPosition({ x: 123.913, y: 80 }, 4).x} y={angleLabelPosition({ x: 123.913, y: 80 }, 4).y} fill="#f472b6" fontSize="9" fontFamily="monospace" textAnchor="middle">∠A4</text>
    <circle cx="176.087" cy="180" r="3.5" fill="#facc15" />
    <text x="176.087" y="220" fill="#facc15" fontSize="13" fontFamily="monospace" fontWeight="bold" textAnchor="middle">B</text>
    <text x={angleLabelPosition({ x: 176.087, y: 180 }, 2).x} y={angleLabelPosition({ x: 176.087, y: 180 }, 2).y} fill="#4ade80" fontSize="9" fontFamily="monospace" textAnchor="middle">∠B2</text>
    <text x={angleLabelPosition({ x: 176.087, y: 180 }, 1).x} y={angleLabelPosition({ x: 176.087, y: 180 }, 1).y} fill="#4ade80" fontSize="9" fontFamily="monospace" textAnchor="middle">∠B1</text>
    <text x={angleLabelPosition({ x: 176.087, y: 180 }, 3).x} y={angleLabelPosition({ x: 176.087, y: 180 }, 3).y} fill="#f472b6" fontSize="9" fontFamily="monospace" textAnchor="middle">∠B3</text>
    <text x={angleLabelPosition({ x: 176.087, y: 180 }, 4).x} y={angleLabelPosition({ x: 176.087, y: 180 }, 4).y} fill="#f472b6" fontSize="9" fontFamily="monospace" textAnchor="middle">∠B4</text>
    {/* Legend — translated */}
    <g className="theme-legend-box">
      <rect x="10" y="260" width="320" height="66" rx="6" fill="rgba(15,23,42,0.7)" stroke="#334155" strokeWidth="1"/>
      <text x="18" y="274" fill="#22d3ee" fontSize="10" fontFamily="monospace">{lgSejajar}</text>
      <text x="18" y="289" fill="#fb923c" fontSize="10" fontFamily="monospace">{lgTransversal}</text>
      <text x="18" y="304" fill="#4ade80" fontSize="10" fontFamily="monospace">{lgAtas}</text>
      <text x="18" y="319" fill="#f472b6" fontSize="10" fontFamily="monospace">{lgBawah}</text>
    </g>
  </svg>
);

const SehadapSVG = ({ footerText, nextPairLabel }: { footerText: string; nextPairLabel: string }) => {
  const [selectedPair, setSelectedPair] = useState<1 | 2 | 3 | 4>(1);
  const shownFooter = footerText.replace("A1", `A${selectedPair}`).replace("B1", `B${selectedPair}`);

  return (
    <div>
      <div className="mb-3 flex justify-center">
        <button
          type="button"
          onClick={() => {
            playPopSound();
            setSelectedPair(current => current === 4 ? 1 : (current + 1) as 1 | 2 | 3 | 4);
          }}
          className="inline-flex items-center rounded-full border border-cyan-200 bg-cyan-400 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-950/40 transition-colors hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
        >
          {nextPairLabel}
        </button>
      </div>
      <svg viewBox="0 0 300 225" className="w-full max-w-xs mx-auto my-2">
    <defs>
      <marker id="sh1" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#22d3ee" /></marker>
      <marker id="sh1L" markerWidth="7" markerHeight="7" refX="1" refY="3" orient="auto-start-reverse"><path d="M7,0 L7,6 L0,3 z" fill="#22d3ee" /></marker>
      <marker id="sh2" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#a78bfa" /></marker>
      <marker id="sh2L" markerWidth="7" markerHeight="7" refX="1" refY="3" orient="auto-start-reverse"><path d="M7,0 L7,6 L0,3 z" fill="#a78bfa" /></marker>
      <marker id="sh3" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#fb923c" /></marker>
    </defs>
    <line x1="15" y1="70" x2="285" y2="70" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#sh1)" markerStart="url(#sh1L)" />
    <line x1="15" y1="155" x2="285" y2="155" stroke="#a78bfa" strokeWidth="2" markerEnd="url(#sh2)" markerStart="url(#sh2L)" />
    <line x1="78" y1="10" x2="162" y2="190" stroke="#fb923c" strokeWidth="2" markerEnd="url(#sh3)" />
    <circle cx={POINT_A.x} cy={POINT_A.y} r="3" fill="#facc15" />
    <circle cx={POINT_B.x} cy={POINT_B.y} r="3" fill="#facc15" />
    <text x={POINT_A.x} y={POINT_A.y - 27} fill="#facc15" fontSize="11" fontFamily="monospace" textAnchor="middle">A</text>
    <text x={POINT_B.x} y={POINT_B.y + 38} fill="#facc15" fontSize="11" fontFamily="monospace" textAnchor="middle">B</text>
    <AngleSector center={POINT_A} angleNumber={selectedPair} color="#facc15" />
    <AngleLabel center={POINT_A} angleNumber={selectedPair} color="#facc15" offsetX={selectedPair === 1 ? 12 : 0}>
      {`∠A${selectedPair}`}
    </AngleLabel>
    <AngleSector center={POINT_B} angleNumber={selectedPair} color="#facc15" />
    <AngleLabel center={POINT_B} angleNumber={selectedPair} color="#facc15" offsetX={selectedPair === 1 ? 12 : 0}>
      {`∠B${selectedPair}`}
    </AngleLabel>
    <text x="60" y="215" fill="#e2e8f0" fontSize="10" fontFamily="monospace">{shownFooter}</text>
      </svg>
    </div>
  );
};

const DalamBerseberanganSVG = ({ footerText, nextPairLabel }: { footerText: string; nextPairLabel: string }) => {
  const [selectedPair, setSelectedPair] = useState<0 | 1>(0);
  const angleA: 3 | 4 = selectedPair === 0 ? 3 : 4;
  const angleB: 1 | 2 = selectedPair === 0 ? 1 : 2;
  const shownFooter = footerText.replace("A3", `A${angleA}`).replace("B1", `B${angleB}`);

  return (
    <div>
      <div className="mb-3 flex justify-center">
        <button
          type="button"
          onClick={() => {
            playPopSound();
            setSelectedPair(current => current === 0 ? 1 : 0);
          }}
          className="inline-flex items-center rounded-full border border-cyan-200 bg-cyan-400 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-950/40 transition-colors hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
        >
          {nextPairLabel}
        </button>
      </div>
      <svg viewBox="0 0 300 225" className="w-full max-w-xs mx-auto my-2">
    <defs>
      <marker id="db1" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#22d3ee" /></marker>
      <marker id="db1L" markerWidth="7" markerHeight="7" refX="1" refY="3" orient="auto-start-reverse"><path d="M7,0 L7,6 L0,3 z" fill="#22d3ee" /></marker>
      <marker id="db2" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#a78bfa" /></marker>
      <marker id="db2L" markerWidth="7" markerHeight="7" refX="1" refY="3" orient="auto-start-reverse"><path d="M7,0 L7,6 L0,3 z" fill="#a78bfa" /></marker>
      <marker id="db3" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#fb923c" /></marker>
    </defs>
    <line x1="15" y1="70" x2="285" y2="70" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#db1)" markerStart="url(#db1L)" />
    <line x1="15" y1="155" x2="285" y2="155" stroke="#a78bfa" strokeWidth="2" markerEnd="url(#db2)" markerStart="url(#db2L)" />
    <line x1="78" y1="10" x2="162" y2="190" stroke="#fb923c" strokeWidth="2" markerEnd="url(#db3)" />
    <circle cx={POINT_A.x} cy={POINT_A.y} r="3" fill="#facc15" />
    <circle cx={POINT_B.x} cy={POINT_B.y} r="3" fill="#facc15" />
    <text x={POINT_A.x} y={POINT_A.y - 27} fill="#facc15" fontSize="11" fontFamily="monospace" textAnchor="middle">A</text>
    <text x={POINT_B.x} y={POINT_B.y + 38} fill="#facc15" fontSize="11" fontFamily="monospace" textAnchor="middle">B</text>
    <AngleSector center={POINT_A} angleNumber={angleA} color="#4ade80" />
    <AngleLabel center={POINT_A} angleNumber={angleA} color="#4ade80" offsetX={selectedPair === 0 ? -8 : 0}>
      {`∠A${angleA}`}
    </AngleLabel>
    <AngleSector center={POINT_B} angleNumber={angleB} color="#4ade80" />
    <AngleLabel center={POINT_B} angleNumber={angleB} color="#4ade80" offsetX={selectedPair === 0 ? 8 : 0}>
      {`∠B${angleB}`}
    </AngleLabel>
    <text x="40" y="215" fill="#e2e8f0" fontSize="10" fontFamily="monospace">{shownFooter}</text>
      </svg>
    </div>
  );
};

const LuarBerseberanganSVG = ({ footerText, nextPairLabel }: { footerText: string; nextPairLabel: string }) => {
  const [selectedPair, setSelectedPair] = useState<0 | 1>(0);
  const angleA: 1 | 2 = selectedPair === 0 ? 1 : 2;
  const angleB: 3 | 4 = selectedPair === 0 ? 3 : 4;
  const shownFooter = footerText.replace("A1", `A${angleA}`).replace("B3", `B${angleB}`);

  return (
    <div>
      <div className="mb-3 flex justify-center">
        <button
          type="button"
          onClick={() => {
            playPopSound();
            setSelectedPair(current => current === 0 ? 1 : 0);
          }}
          className="inline-flex items-center rounded-full border border-cyan-200 bg-cyan-400 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-950/40 transition-colors hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
        >
          {nextPairLabel}
        </button>
      </div>
      <svg viewBox="0 0 300 225" className="w-full max-w-xs mx-auto my-2">
    <defs>
      <marker id="lb1" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#22d3ee" /></marker>
      <marker id="lb1L" markerWidth="7" markerHeight="7" refX="1" refY="3" orient="auto-start-reverse"><path d="M7,0 L7,6 L0,3 z" fill="#22d3ee" /></marker>
      <marker id="lb2" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#a78bfa" /></marker>
      <marker id="lb2L" markerWidth="7" markerHeight="7" refX="1" refY="3" orient="auto-start-reverse"><path d="M7,0 L7,6 L0,3 z" fill="#a78bfa" /></marker>
      <marker id="lb3" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#fb923c" /></marker>
    </defs>
    <line x1="15" y1="70" x2="285" y2="70" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#lb1)" markerStart="url(#lb1L)" />
    <line x1="15" y1="155" x2="285" y2="155" stroke="#a78bfa" strokeWidth="2" markerEnd="url(#lb2)" markerStart="url(#lb2L)" />
    <line x1="78" y1="10" x2="162" y2="190" stroke="#fb923c" strokeWidth="2" markerEnd="url(#lb3)" />
    <circle cx={POINT_A.x} cy={POINT_A.y} r="3" fill="#facc15" />
    <circle cx={POINT_B.x} cy={POINT_B.y} r="3" fill="#facc15" />
    <text x={POINT_A.x} y={POINT_A.y - 27} fill="#facc15" fontSize="11" fontFamily="monospace" textAnchor="middle">A</text>
    <text x={POINT_B.x} y={POINT_B.y + 38} fill="#facc15" fontSize="11" fontFamily="monospace" textAnchor="middle">B</text>
    <AngleSector center={POINT_A} angleNumber={angleA} color="#f472b6" />
    <AngleLabel center={POINT_A} angleNumber={angleA} color="#f472b6" offsetX={selectedPair === 0 ? 8 : 0}>
      {`∠A${angleA}`}
    </AngleLabel>
    <AngleSector center={POINT_B} angleNumber={angleB} color="#f472b6" />
    <AngleLabel center={POINT_B} angleNumber={angleB} color="#f472b6" offsetX={selectedPair === 0 ? -8 : 0}>
      {`∠B${angleB}`}
    </AngleLabel>
    <text x="40" y="215" fill="#e2e8f0" fontSize="10" fontFamily="monospace">{shownFooter}</text>
      </svg>
    </div>
  );
};

const DalamSepihakSVG = ({ footerText, nextPairLabel }: { footerText: string; nextPairLabel: string }) => {
  const [selectedPair, setSelectedPair] = useState<0 | 1>(0);
  const angleA: 3 | 4 = selectedPair === 0 ? 3 : 4;
  const angleB: 2 | 1 = selectedPair === 0 ? 2 : 1;
  const shownFooter = footerText.replace("A3", `A${angleA}`).replace("B2", `B${angleB}`);

  return (
    <div>
      <div className="mb-3 flex justify-center">
        <button
          type="button"
          onClick={() => {
            playPopSound();
            setSelectedPair(current => current === 0 ? 1 : 0);
          }}
          className="inline-flex items-center rounded-full border border-cyan-200 bg-cyan-400 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-950/40 transition-colors hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
        >
          {nextPairLabel}
        </button>
      </div>
      <svg viewBox="0 0 300 225" className="w-full max-w-xs mx-auto my-2">
    <defs>
      <marker id="ds1" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#22d3ee" /></marker>
      <marker id="ds1L" markerWidth="7" markerHeight="7" refX="1" refY="3" orient="auto-start-reverse"><path d="M7,0 L7,6 L0,3 z" fill="#22d3ee" /></marker>
      <marker id="ds2" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#a78bfa" /></marker>
      <marker id="ds2L" markerWidth="7" markerHeight="7" refX="1" refY="3" orient="auto-start-reverse"><path d="M7,0 L7,6 L0,3 z" fill="#a78bfa" /></marker>
      <marker id="ds3" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#fb923c" /></marker>
    </defs>
    <line x1="15" y1="70" x2="285" y2="70" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#ds1)" markerStart="url(#ds1L)" />
    <line x1="15" y1="155" x2="285" y2="155" stroke="#a78bfa" strokeWidth="2" markerEnd="url(#ds2)" markerStart="url(#ds2L)" />
    <line x1="78" y1="10" x2="162" y2="190" stroke="#fb923c" strokeWidth="2" markerEnd="url(#ds3)" />
    <circle cx={POINT_A.x} cy={POINT_A.y} r="3" fill="#facc15" />
    <circle cx={POINT_B.x} cy={POINT_B.y} r="3" fill="#facc15" />
    <text x={POINT_A.x} y={POINT_A.y - 27} fill="#facc15" fontSize="11" fontFamily="monospace" textAnchor="middle">A</text>
    <text x={POINT_B.x} y={POINT_B.y + 38} fill="#facc15" fontSize="11" fontFamily="monospace" textAnchor="middle">B</text>
    <AngleSector center={POINT_A} angleNumber={angleA} color="#fb923c" />
    <AngleLabel center={POINT_A} angleNumber={angleA} color="#fb923c" offsetX={selectedPair === 0 ? -8 : 0}>
      {`∠A${angleA}`}
    </AngleLabel>
    <AngleSector center={POINT_B} angleNumber={angleB} color="#fb923c" />
    <AngleLabel center={POINT_B} angleNumber={angleB} color="#fb923c">
      {`∠B${angleB}`}
    </AngleLabel>
    <text x="30" y="215" fill="#e2e8f0" fontSize="10" fontFamily="monospace">{shownFooter}</text>
      </svg>
    </div>
  );
};

const SudutLuarSepihakSVG = ({ footerText, nextPairLabel }: { footerText: string; nextPairLabel: string }) => {
  const [selectedPair, setSelectedPair] = useState<0 | 1>(0);
  const angleA: 1 | 2 = selectedPair === 0 ? 1 : 2;
  const angleB: 4 | 3 = selectedPair === 0 ? 4 : 3;
  const shownFooter = footerText.replace("A1", `A${angleA}`).replace("B4", `B${angleB}`);

  return (
    <div>
      <div className="mb-3 flex justify-center">
        <button
          type="button"
          onClick={() => {
            playPopSound();
            setSelectedPair(current => current === 0 ? 1 : 0);
          }}
          className="inline-flex items-center rounded-full border border-cyan-200 bg-cyan-400 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-950/40 transition-colors hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
        >
          {nextPairLabel}
        </button>
      </div>
      <svg viewBox="0 0 300 225" className="w-full max-w-xs mx-auto my-2">
        <defs>
          <marker id="dse1" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#22d3ee" /></marker>
          <marker id="dse1L" markerWidth="7" markerHeight="7" refX="1" refY="3" orient="auto-start-reverse"><path d="M7,0 L7,6 L0,3 z" fill="#22d3ee" /></marker>
          <marker id="dse2" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#a78bfa" /></marker>
          <marker id="dse2L" markerWidth="7" markerHeight="7" refX="1" refY="3" orient="auto-start-reverse"><path d="M7,0 L7,6 L0,3 z" fill="#a78bfa" /></marker>
          <marker id="dse3" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#fb923c" /></marker>
        </defs>
        <line x1="15" y1="70" x2="285" y2="70" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#dse1)" markerStart="url(#dse1L)" />
        <line x1="15" y1="155" x2="285" y2="155" stroke="#a78bfa" strokeWidth="2" markerEnd="url(#dse2)" markerStart="url(#dse2L)" />
        <line x1="78" y1="10" x2="162" y2="190" stroke="#fb923c" strokeWidth="2" markerEnd="url(#dse3)" />
        <circle cx={POINT_A.x} cy={POINT_A.y} r="3" fill="#facc15" />
        <circle cx={POINT_B.x} cy={POINT_B.y} r="3" fill="#facc15" />
        <text x={POINT_A.x} y={POINT_A.y - 27} fill="#facc15" fontSize="11" fontFamily="monospace" textAnchor="middle">A</text>
        <text x={POINT_B.x} y={POINT_B.y + 38} fill="#facc15" fontSize="11" fontFamily="monospace" textAnchor="middle">B</text>
        <AngleSector center={POINT_A} angleNumber={angleA} color="#c084fc" />
        <AngleLabel center={POINT_A} angleNumber={angleA} color="#c084fc">{`∠A${angleA}`}</AngleLabel>
        <AngleSector center={POINT_B} angleNumber={angleB} color="#c084fc" />
        <AngleLabel center={POINT_B} angleNumber={angleB} color="#c084fc">{`∠B${angleB}`}</AngleLabel>
        <text x="40" y="215" fill="#e2e8f0" fontSize="10" fontFamily="monospace">{shownFooter}</text>
      </svg>
    </div>
  );
};

/* ──────────────────────────────────────────
   SECTION DATA
────────────────────────────────────────── */
type Section = { title: string; icon: string; content: React.ReactNode };

const getSections = (ui: UI): Section[] => [
  {
    title: ui.sec1title, icon: "🚀",
    content: (
      <div className="space-y-3 text-sm text-white/85 font-body leading-relaxed">
        <p>
          {ui.s1p1a} <strong className="text-cyan-300">{ui.s1bold}</strong>.
        </p>
        <div className="bg-cyan-950/60 border border-cyan-700/50 rounded-lg p-4 space-y-2">
          <p><strong className="text-cyan-300">{ui.s1nota}</strong> {ui.s1notaWord1 ? ui.s1notaWord1 + " " : ""}<InlineMath math="g_1 \parallel g_2" /> {ui.s1notaMeans} <InlineMath math="g_1" /> {ui.s1notaParallel} <InlineMath math="g_2" />.</p>
          <p>{ui.s1notaP2a} <strong className="text-orange-300">{ui.s1notaTransversal}</strong>{ui.s1notaP2b} <strong className="text-yellow-300">{ui.s1notaAngles}</strong> {ui.s1notaP2c}</p>
        </div>
        <DuaGarisSVGAll lgSejajar={ui.lgSejajar} lgTransversal={ui.lgTransversal} lgAtas={ui.lgAtas} lgBawah={ui.lgBawah} />
        <div className="bg-yellow-950/50 border border-yellow-600/40 rounded-lg p-3 text-yellow-200 text-xs">
          💡 {ui.s1atPointA} {ui.s1tipPotong} <InlineMath math="g_1" />) {ui.s1tipA}<br />
          {ui.s1atPointB} {ui.s1tipPotong} <InlineMath math="g_2" />) {ui.s1tipB}
        </div>
        <div className="bg-slate-800/60 border border-slate-600/40 rounded-lg p-3 text-xs text-slate-300">
          <p className="text-white/80 font-semibold mb-1">{ui.s1pengelompokan}</p>
          <p><span className="text-cyan-300">{ui.s1dalam}</span> {ui.s1dalamTxt}</p>
          <p><span className="text-pink-300">{ui.s1luar}</span> {ui.s1luarTxt}</p>
        </div>
      </div>
    ),
  },
  {
    title: ui.sec2title, icon: "🔭",
    content: (
      <div className="space-y-3 text-sm text-white/85 font-body leading-relaxed">
        <p>
          {ui.s2p1} <strong className="text-yellow-300">{ui.s2bold}</strong> {ui.s2p1b}
        </p>
        <div className="bg-yellow-950/60 border border-yellow-600/50 rounded-lg p-4 space-y-2">
          <p className="font-semibold text-yellow-300">{ui.s2property}</p>
          <BlockMath math="\angle A1 = \angle B1 \quad ; \quad \angle A2 = \angle B2" />
          <BlockMath math="\angle A3 = \angle B3 \quad ; \quad \angle A4 = \angle B4" />
        </div>
        <SehadapSVG footerText={ui.svgSehadap} nextPairLabel={ui.nextCorrespondingPair} />
        <blockquote className="border-l-4 border-cyan-500 bg-cyan-950/40 pl-4 py-2 text-cyan-200 text-xs rounded-r-lg">
          <strong>{ui.tipsBold}</strong> {ui.s2tip}
        </blockquote>
      </div>
    ),
  },
  {
    title: ui.sec3title, icon: "⚡",
    content: (
      <div className="space-y-3 text-sm text-white/85 font-body leading-relaxed">
        <p>
          {ui.s3p1} <strong className="text-green-300">{ui.s3bold1}</strong> {ui.s3p1b}
          <strong className="text-green-300"> {ui.s3bold2}</strong> {ui.s3p1c}
        </p>
        <div className="bg-green-950/60 border border-green-700/50 rounded-lg p-4 space-y-2">
          <p className="font-semibold text-green-300">{ui.s3property}</p>
          <BlockMath math="\angle A3 = \angle B1 \quad ; \quad \angle A4 = \angle B2" />
        </div>
        <DalamBerseberanganSVG footerText={ui.svgDalamBers} nextPairLabel={ui.nextAlternateInteriorPair} />
        <blockquote className="border-l-4 border-green-500 bg-green-950/40 pl-4 py-2 text-green-200 text-xs rounded-r-lg">
          <strong>{ui.tipsBold}</strong> {ui.s3tip} <strong>{ui.s3tipBold}</strong> {ui.s3tipOr} <strong>{ui.s3tipBold2}</strong> {ui.s3tipEnd}
        </blockquote>
      </div>
    ),
  },
  {
    title: ui.sec4title, icon: "🌟",
    content: (
      <div className="space-y-3 text-sm text-white/85 font-body leading-relaxed">
        <p>
          {ui.s4p1} <strong className="text-pink-300">{ui.s4bold1}</strong> {ui.s4p1b}
        </p>
        <div className="bg-pink-950/60 border border-pink-700/50 rounded-lg p-4 space-y-2">
          <p className="font-semibold text-pink-300">{ui.s4property}</p>
          <BlockMath math="\angle A1 = \angle B3 \quad ; \quad \angle A2 = \angle B4" />
        </div>
        <LuarBerseberanganSVG footerText={ui.svgLuarBers} nextPairLabel={ui.nextAlternateExteriorPair} />
        <blockquote className="border-l-4 border-pink-500 bg-pink-950/40 pl-4 py-2 text-pink-200 text-xs rounded-r-lg">
          <strong>{ui.tipsBold}</strong> {ui.s4tip}
        </blockquote>
      </div>
    ),
  },
  {
    title: ui.sec5title, icon: "🪐",
    content: (
      <div className="space-y-3 text-sm text-white/85 font-body leading-relaxed">
        <p>
          {ui.s5p1} <strong className="text-orange-300">{ui.s5bold1}</strong> {ui.s5p1b}
          <strong className="text-orange-300"> {ui.s5bold2}</strong> {ui.s5p1c}
          <strong className="text-orange-300"> {ui.s5bold3}</strong>!
        </p>
        <div className="bg-orange-950/60 border border-orange-700/50 rounded-lg p-4 space-y-2">
          <p className="font-semibold text-orange-300">{ui.s5property}</p>
          <BlockMath math="\angle A3 + \angle B2 = 180°" />
          <BlockMath math="\angle A4 + \angle B1 = 180°" />
        </div>
        <DalamSepihakSVG footerText={ui.svgDalamSep} nextPairLabel={ui.nextCoInteriorPair} />
        <blockquote className="border-l-4 border-orange-500 bg-orange-950/40 pl-4 py-2 text-orange-200 text-xs rounded-r-lg">
          <strong>{ui.tipsBold}</strong> {ui.s5tip} <strong>{ui.s5tipBold}</strong> {ui.s5tipOr} <strong>{ui.s5tipBold2}</strong> {ui.s5tipEnd}
        </blockquote>
      </div>
    ),
  },
  {
    title: ui.sec6title, icon: "🌙",
    content: (
      <div className="space-y-3 text-sm text-white/85 font-body leading-relaxed">
        <p>{ui.s6p1}</p>
        <div className="bg-violet-950/60 border border-violet-700/50 rounded-lg p-4 space-y-2">
          <p className="font-semibold text-violet-300">{ui.s6property}</p>
          <BlockMath math="\angle A1 + \angle B4 = 180°" />
          <BlockMath math="\angle A2 + \angle B3 = 180°" />
        </div>
        <SudutLuarSepihakSVG footerText={ui.svgLuarSep} nextPairLabel={ui.nextSameSideExteriorPair} />
      </div>
    ),
  },
  {
    title: ui.sec7title, icon: "📊",
    content: (
      <div className="space-y-3 text-sm font-body">
        <div className="overflow-x-auto rounded-lg border border-slate-700">
          <table className="w-full text-xs text-center">
            <thead>
              <tr className="bg-slate-800">
                <th className="px-3 py-2 text-cyan-300 border-r border-slate-700">{ui.tblJenis}</th>
                <th className="px-3 py-2 text-cyan-300 border-r border-slate-700">{ui.tblPasangan}</th>
                <th className="px-3 py-2 text-cyan-300">{ui.tblHubungan}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-slate-700 bg-yellow-950/30">
                <td className="px-3 py-2 text-yellow-300 font-semibold border-r border-slate-700">{ui.tblSehadap}</td>
                <td className="px-3 py-2 text-white/70 border-r border-slate-700"><InlineMath math="\angle A1 \ \& \ \angle B1" /></td>
                <td className="px-3 py-2 text-white/70">{ui.tblSamaBesar}</td>
              </tr>
              <tr className="border-t border-slate-700 bg-green-950/30">
                <td className="px-3 py-2 text-green-300 font-semibold border-r border-slate-700">{ui.tblDalamBers}</td>
                <td className="px-3 py-2 text-white/70 border-r border-slate-700"><InlineMath math="\angle A3 \ \& \ \angle B1" /></td>
                <td className="px-3 py-2 text-white/70">{ui.tblSamaBesar}</td>
              </tr>
              <tr className="border-t border-slate-700 bg-pink-950/30">
                <td className="px-3 py-2 text-pink-300 font-semibold border-r border-slate-700">{ui.tblLuarBers}</td>
                <td className="px-3 py-2 text-white/70 border-r border-slate-700"><InlineMath math="\angle A1 \ \& \ \angle B3" /></td>
                <td className="px-3 py-2 text-white/70">{ui.tblSamaBesar}</td>
              </tr>
              <tr className="border-t border-slate-700 bg-orange-950/30">
                <td className="px-3 py-2 text-orange-300 font-semibold border-r border-slate-700">{ui.tblDalamSep}</td>
                <td className="px-3 py-2 text-white/70 border-r border-slate-700"><InlineMath math="\angle A3 + \angle B2" /></td>
                <td className="px-3 py-2 text-white/70">{ui.tbl180}</td>
              </tr>
              <tr className="border-t border-slate-700 bg-violet-950/30">
                <td className="px-3 py-2 text-violet-300 font-semibold border-r border-slate-700">{ui.tblLuarSep}</td>
                <td className="px-3 py-2 text-white/70 border-r border-slate-700"><InlineMath math="\angle A1 + \angle B4" /></td>
                <td className="px-3 py-2 text-white/70">{ui.tbl180}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
];

/* ──────────────────────────────────────────
   CONTOH SOAL
────────────────────────────────────────── */
type Example = { level: string; color: string; bg: string; border: string; question: React.ReactNode; answer: React.ReactNode };

const EXAMPLE_POINT_A = { x: 65 + 52 * 83 / 160, y: 60 };
const EXAMPLE_POINT_B = { x: 65 + 127 * 83 / 160, y: 135 };

const exampleAngleLabelPosition = (center: { x: number; y: number }, angleNumber: 1 | 2 | 3 | 4) => {
  const isLeft = angleNumber === 2 || angleNumber === 3;
  const isAbove = angleNumber === 1 || angleNumber === 2;
  return {
    x: center.x + (isLeft ? -14 : 14),
    y: center.y + (isAbove ? -12 : 20),
    textAnchor: isLeft ? "end" as const : "start" as const,
  };
};

const ContohSoalSVG = ({ labelA, labelB, angleA, angleB, type, showAllAngles = false, labelAOffset }: {
  labelA: string;
  labelB: string;
  angleA: 1 | 2 | 3 | 4;
  angleB: 1 | 2 | 3 | 4;
  type: "sehadap" | "berseberangan" | "sepihak";
  showAllAngles?: boolean;
  labelAOffset?: { x: number; y: number };
}) => {
  const colorA = type === "sepihak" ? "#fb923c" : "#facc15";
  const colorB = type === "sepihak" ? "#fb923c" : "#facc15";
  const defaultLabelPositionA = exampleAngleLabelPosition(EXAMPLE_POINT_A, angleA);
  const labelPositionA = {
    ...defaultLabelPositionA,
    x: defaultLabelPositionA.x + (labelAOffset?.x ?? 0),
    y: defaultLabelPositionA.y + (labelAOffset?.y ?? 0),
  };
  const labelPositionB = exampleAngleLabelPosition(EXAMPLE_POINT_B, angleB);
  const angleNumbers = [1, 2, 3, 4] as const;
  return (
    <svg viewBox="0 0 280 175" className="w-full max-w-xs mx-auto my-2">
      <defs>
        <marker id={"cAr1" + type} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z" fill="#22d3ee" /></marker>
        <marker id={"cAr1L" + type} markerWidth="6" markerHeight="6" refX="1" refY="3" orient="auto-start-reverse"><path d="M6,0 L6,6 L0,3 z" fill="#22d3ee" /></marker>
        <marker id={"cAr2" + type} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z" fill="#a78bfa" /></marker>
        <marker id={"cAr2L" + type} markerWidth="6" markerHeight="6" refX="1" refY="3" orient="auto-start-reverse"><path d="M6,0 L6,6 L0,3 z" fill="#a78bfa" /></marker>
        <marker id={"cAr3" + type} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z" fill="#fb923c" /></marker>
      </defs>
      <line x1="10" y1="60" x2="265" y2="60" stroke="#22d3ee" strokeWidth="2"
        markerEnd={"url(#cAr1" + type + ")"} markerStart={"url(#cAr1L" + type + ")"} />
      <text x="268" y="64" fill="#22d3ee" fontSize="11" fontFamily="monospace">g₁</text>
      <line x1="10" y1="135" x2="265" y2="135" stroke="#a78bfa" strokeWidth="2"
        markerEnd={"url(#cAr2" + type + ")"} markerStart={"url(#cAr2L" + type + ")"} />
      <text x="268" y="139" fill="#a78bfa" fontSize="11" fontFamily="monospace">g₂</text>
      <line x1="65" y1="8" x2="148" y2="168" stroke="#fb923c" strokeWidth="2"
        markerEnd={"url(#cAr3" + type + ")"} />
      <circle cx={EXAMPLE_POINT_A.x} cy={EXAMPLE_POINT_A.y} r="3" fill="#facc15" />
      <circle cx={EXAMPLE_POINT_B.x} cy={EXAMPLE_POINT_B.y} r="3" fill="#facc15" />
      <text
        x={EXAMPLE_POINT_A.x - (showAllAngles ? 38 : 20)}
        y={EXAMPLE_POINT_A.y - (showAllAngles ? 32 : 4)}
        fill="#facc15"
        fontSize="10"
        fontFamily="monospace"
      >
        A
      </text>
      <text x={EXAMPLE_POINT_B.x} y={EXAMPLE_POINT_B.y + (showAllAngles ? 36 : 30)} fill="#facc15" fontSize="10" fontFamily="monospace" textAnchor="middle">B</text>
      {showAllAngles ? (
        <>
          <AngleSector center={EXAMPLE_POINT_A} angleNumber={angleA} color="#facc15" />
          {angleNumbers.map(angleNumber => {
            const positionA = exampleAngleLabelPosition(EXAMPLE_POINT_A, angleNumber);
            const positionB = exampleAngleLabelPosition(EXAMPLE_POINT_B, angleNumber);
            return (
              <g key={angleNumber}>
                <text x={positionA.x} y={positionA.y} textAnchor={positionA.textAnchor} fill="#facc15" fontSize="9" fontFamily="monospace" fontWeight="bold">
                  {angleNumber === angleA ? labelA : `A${angleNumber}`}
                </text>
                <text x={positionB.x} y={positionB.y} textAnchor={positionB.textAnchor} fill="#facc15" fontSize="9" fontFamily="monospace" fontWeight="bold">B{angleNumber}</text>
              </g>
            );
          })}
        </>
      ) : (
        <>
          <text x={labelPositionA.x} y={labelPositionA.y} textAnchor={labelPositionA.textAnchor} fill={colorA} fontSize="9" fontFamily="monospace" fontWeight="bold">{labelA}</text>
          <text x={labelPositionB.x} y={labelPositionB.y} textAnchor={labelPositionB.textAnchor} fill={colorB} fontSize="9" fontFamily="monospace" fontWeight="bold">{labelB}</text>
        </>
      )}
    </svg>
  );
};

const getExamples = (ui: UI): Example[] => [
  {
    level: ui.mudah,
    color: "text-green-400",
    bg: "bg-green-950/40",
    border: "border-green-700/50",
    question: (
      <div className="space-y-2 text-sm text-white/85 font-body">
        <p>
          {ui.ex1qa} <InlineMath math="g_1 \parallel g_2" /> {ui.ex1qb} <InlineMath math="h" />.
          {ui.ex1qc} <InlineMath math="\angle A1 = 65°" />{ui.ex1qd}
        </p>
        <p>{ui.ex1qa2} <InlineMath math="\angle B1" /> {ui.ex1qb2}</p>
        <p>{ui.ex1qc2} <InlineMath math="\angle A2" /> {ui.ex1qd2}</p>
        <ContohSoalSVG labelA="65°" labelB="∠B1=?" angleA={1} angleB={1} type="sehadap" showAllAngles />
      </div>
    ),
    answer: (
      <div className="space-y-3 text-sm font-body">
        <div className="bg-slate-800/60 border border-slate-600 rounded p-3">
          <p className="text-white/60 text-xs mb-1">{ui.ex1aa}</p>
          <BlockMath math="\angle B1 = \angle A1 = 65°" />
        </div>
        <div className="bg-slate-800/60 border border-slate-600 rounded p-3">
          <p className="text-white/60 text-xs mb-1">{ui.ex1ab}</p>
          <BlockMath math="\angle A2 = 180° - \angle A1 = 180° - 65° = 115°" />
        </div>
        <div className="bg-green-950/60 border border-green-700/40 rounded p-3">
          <p className="text-green-300 font-semibold">{ui.ex1ans} <InlineMath math="\angle B1 = 65°" /> {ui.ex2qd} <InlineMath math="\angle A2 = 115°" /></p>
        </div>
      </div>
    ),
  },
  {
    level: ui.sedang,
    color: "text-yellow-400",
    bg: "bg-yellow-950/40",
    border: "border-yellow-700/50",
    question: (
      <div className="space-y-2 text-sm text-white/85 font-body">
        <p>
          {ui.ex2q} <InlineMath math="g_1 \parallel g_2" /> {ui.ex2qmid} <InlineMath math="h" />.
          {ui.ex2qc} <InlineMath math="\angle A3 = (4x - 10)°" /> {ui.ex2qd} <InlineMath math="\angle B1 = (2x + 30)°" />.
        </p>
        <p>{ui.ex2qe} <InlineMath math="\angle A3" /> {ui.ex2qf} <InlineMath math="\angle B1" /> {ui.ex2qg} <InlineMath math="x" /> {ui.ex2qh}</p>
        <ContohSoalSVG labelA="∠A3=(4x-10)°" labelB="∠B1=(2x+30)°" angleA={3} angleB={1} type="berseberangan" labelAOffset={{ x: 8, y: -10 }} />
      </div>
    ),
    answer: (
      <div className="space-y-3 text-sm font-body">
        <div className="bg-slate-800/60 border border-slate-600 rounded p-3">
          <p className="text-white/60 text-xs mb-1">{ui.ex2cond}</p>
          <BlockMath math="4x - 10 = 2x + 30" />
          <BlockMath math="4x - 2x = 30 + 10" />
          <BlockMath math="2x = 40 \implies x = 20" />
        </div>
        <div className="bg-slate-800/60 border border-slate-600 rounded p-3">
          <p className="text-white/60 text-xs mb-1">{ui.ex2calc}</p>
          <BlockMath math="\angle A3 = 4(20) - 10 = 80 - 10 = 70°" />
          <BlockMath math="\angle B1 = 2(20) + 30 = 40 + 30 = 70° \checkmark" />
        </div>
        <div className="bg-yellow-950/60 border border-yellow-700/40 rounded p-3">
          <p className="text-yellow-300 font-semibold">{ui.ex2ans} <InlineMath math="x = 20" />, <InlineMath math="\angle A3 = \angle B1 = 70°" /></p>
        </div>
      </div>
    ),
  },
  {
    level: ui.sulit,
    color: "text-red-400",
    bg: "bg-red-950/40",
    border: "border-red-700/50",
    question: (
      <div className="space-y-2 text-sm text-white/85 font-body">
        <p>
          {ui.ex3q} <InlineMath math="g_1 \parallel g_2" /> {ui.ex3qmid} <InlineMath math="h" />.
          {ui.ex3qc} <InlineMath math="\angle A3 = (5x + 10)°" /> {ui.ex3qd} <InlineMath math="\angle B2 = (3x + 10)°" />.
        </p>
        <p><strong className="text-red-300"><InlineMath math="\angle A3" /> {ui.ex3qe}</strong></p>
        <p>{ui.ex3qf} <InlineMath math="x" /> {ui.ex3qg}</p>
        <ContohSoalSVG labelA="∠A3=(5x+10)°" labelB="∠B2=(3x+10)°" angleA={3} angleB={2} type="sepihak" labelAOffset={{ x: 6, y: 0 }} />
      </div>
    ),
    answer: (
      <div className="space-y-3 text-sm font-body">
        <div className="bg-slate-800/60 border border-slate-600 rounded p-3">
          <p className="text-white/60 text-xs mb-1">{ui.ex3cond}</p>
          <BlockMath math="(5x + 10) + (3x + 10) = 180" />
          <BlockMath math="8x + 20 = 180" />
          <BlockMath math="8x = 160 \implies x = 20" />
        </div>
        <div className="bg-slate-800/60 border border-slate-600 rounded p-3">
          <p className="text-white/60 text-xs mb-1">{ui.ex3calc}</p>
          <BlockMath math="\angle A3 = 5(20) + 10 = 110°" />
          <BlockMath math="\angle B2 = 3(20) + 10 = 70°" />
          <p className="text-white/60 text-xs mt-1">{ui.ex3check} <InlineMath math="110° + 70° = 180°" /> ✓</p>
        </div>
        <div className="bg-slate-800/60 border border-slate-600 rounded p-3">
          <p className="text-white/60 text-xs mb-1">{ui.ex3calc2}</p>
          <BlockMath math={`\\angle A4 = \\angle A2 \\text{ (${ui.ex3suppPre} } \\angle A3 \\text{${ui.ex3suppPost})} = 180° - 110° = 70°`} />
          <BlockMath math="\angle B1 = 180° - 70° = 110°" />
        </div>
        <div className="bg-red-950/60 border border-red-700/40 rounded p-3">
          <p className="text-red-300 font-semibold">{ui.ex3ans} <InlineMath math="x = 20" />, <InlineMath math="\angle A3 = 110°" />, <InlineMath math="\angle B2 = 70°" /></p>
        </div>
      </div>
    ),
  },
];

/* ──────────────────────────────────────────
   MAIN COMPONENT
────────────────────────────────────────── */
const SifatSudutDuaGarisSejajarPage = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const ui: UI = (uiMap as Record<string, UI>)[language] ?? uiMap.id;

  const sections = getSections(ui);
  const examples = getExamples(ui);

  return (
    <div className="relative min-h-screen flex flex-col items-center gradient-space overflow-hidden">
      <Starfield />
      <PageNavigation />
      <div className="relative z-10 max-w-2xl w-full px-4 py-10">
        <BookOpen className="w-10 h-10 text-primary mx-auto mb-3" />
        <h1 className="font-display text-lg md:text-xl font-bold text-primary text-glow-cyan mb-1 text-center leading-snug">
          {ui.pageTitle}
        </h1>
        <p className="text-cyan-300 text-xs text-center font-display mb-1">{ui.pageSubtitle2}</p>
        <p className="text-white/50 text-xs text-center mb-6 font-body">{ui.pageSubtitle}</p>

        {/* RINGKASAN INTISARI */}
        <div className="bg-slate-900/80 border border-cyan-700/50 rounded-2xl p-4 mb-6 text-sm text-white/80 font-body leading-relaxed">
          <p className="text-cyan-300 font-semibold mb-2">{ui.intisariTitle}</p>
          <p>
            {ui.intisariP} <InlineMath math="g_1 \parallel g_2" /> {ui.intisariBold ? "" : ""}<strong className="text-yellow-300">{ui.intisariBold}</strong> {ui.intisariEnd}
          </p>
          <ul className="mt-2 space-y-1 list-disc list-inside text-xs text-white/70">
            <li><span className="text-yellow-300 font-semibold">{ui.b1bold}</span> {ui.b1}</li>
            <li><span className="text-green-300 font-semibold">{ui.b2bold}</span> {ui.b2}</li>
            <li><span className="text-pink-300 font-semibold">{ui.b3bold}</span> {ui.b3}</li>
            <li><span className="text-orange-300 font-semibold">{ui.b4bold}</span> {ui.b4}</li>
            <li><span className="text-violet-300 font-semibold">{ui.b5bold}</span> {ui.b5}</li>
          </ul>
        </div>

        {/* MATERI */}
        <p className="text-white/60 text-xs font-body mb-3 uppercase tracking-widest">{ui.materiLabel}</p>
        <div className="flex flex-col gap-2 mb-8">
          {sections.map((sec, i) => (
            <div key={i} className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
              <div className="w-full flex items-center px-4 py-3 text-left">
                <span className="font-body text-sm font-semibold text-white flex items-center gap-2">
                  <span className="text-base">{sec.icon}</span> {sec.title}
                </span>
              </div>
              <div className="px-4 pb-4 pt-1 border-t border-border/50">
                {sec.content}
              </div>
            </div>
          ))}
        </div>

        {/* CONTOH SOAL */}
        <p className="text-white/60 text-xs font-body mb-3 uppercase tracking-widest">{ui.examplesLabel}</p>
        <div className="flex flex-col gap-3">
          {examples.map((ex, i) => (
            <div key={i} className={`border rounded-xl overflow-hidden ${ex.border} ${ex.bg}`}>
              <div className="w-full flex items-center px-4 py-3 text-left">
                <span className={`font-display text-xs font-bold ${ex.color}`}>
                  ⭐ {ui.contoh} {i + 1} — {ex.level}
                </span>
              </div>
              <div className="px-4 pb-4 pt-1 border-t border-white/10 space-y-3">
                <div className="bg-slate-900/60 rounded-lg p-3">{ex.question}</div>
                <p className={`text-xs font-semibold font-body ${ex.color}`}>{ui.pembahasan}</p>
                <div className="bg-slate-900/60 rounded-lg p-3">{ex.answer}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => { playPopSound(); navigate("/buku-animasi-matematika/garis-dan-sudut"); }}
            className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer font-body"
          >
            {ui.backBtn}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SifatSudutDuaGarisSejajarPage;
