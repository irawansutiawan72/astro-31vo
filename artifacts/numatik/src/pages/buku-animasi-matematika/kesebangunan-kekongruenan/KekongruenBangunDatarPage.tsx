import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { BookOpen, ChevronDown, ChevronUp, Lightbulb, Calculator, Target } from "lucide-react";
import { playPopSound } from "@/hooks/useAudio";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import "katex/dist/katex.min.css";
import { InlineMath, BlockMath } from "react-katex";
import { DragCongruenceDemo } from "@/components/CongruenceDragDemo";

// ─── Translations ─────────────────────────────────────────────────────────────
const id = {
    pageTitle: "KEKONGRUENAN BANGUN DATAR",
    pageSub: "Kelas 9 · Kesebangunan dan Kekongruenan · Materi Matematika",
    sec_intro: "🧱 Apa Itu Kekongruenan?",
    sec_konsep1: "📘 Sub-Bab 1 — Sifat Dua Segitiga Kongruen",
    sec_konsep2: "📘 Sub-Bab 2 — Syarat Dua Segitiga Kongruen",
    sec_contoh: "📝 Contoh Soal — Kekongruenan Segitiga & Bangun Lain",
    intro_p1: "Dua bangun datar dikatakan",
    intro_k1: "kongruen",
    intro_p1b: "jika salah satunya dapat ditutupkan",
    intro_em: "persis",
    intro_p1c: "di atas yang lain — seperti dua puzzle identik yang saling menutupi tanpa celah. Kekongruenan berlaku untuk",
    intro_k2: "semua jenis bangun datar",
    intro_p1d: ", bukan hanya segitiga!",
    intro_formal: "📌 Definisi Formal",
    intro_f1: "Dua bangun datar",
    intro_f2: "dan",
    intro_f3: "disebut kongruen",
    intro_f3b: "jika dan hanya jika:",
    intro_c1: "① Semua sisi yang bersesuaian",
    intro_c1b: "sama panjang",
    intro_c2: "② Semua sudut yang bersesuaian",
    intro_c2b: "sama besar",
    intro_note: "Bangun yang kongruen bisa saja dibalik (refleksi) atau diputar untuk saling menutupi.",
    k1_summary: "🎯 Ringkasan Intisari",
    k1_p1: "Jika",
    k1_p1b: ", maka berlaku dua sifat sekaligus:",
    k1_rusuk: "① Rusuk-rusuk bersesuaian sama panjang:",
    k1_sudut: "② Sudut-sudut bersesuaian sama besar:",
    k1_diag_label: "🔍 ILUSTRASI SIFAT KEKONGRUENAN SEGITIGA:",
    fig1: "Gambar 1. Ilustrasi △ABC ≅ △PQR — semua sisi bersesuaian sama panjang dan semua sudut bersesuaian sama besar",
    k1_warn: "Perhatikan urutan penulisan!",
    k1_warn2: "berarti A↔P, B↔Q, C↔R. Jadi",
    k1_warn3: "(bukan",
    k1_warn3b: "!)",
    k2_summary: "🎯 Ringkasan Intisari",
    k2_p1: "Untuk membuktikan dua segitiga kongruen, cukup tunjukkan",
    k2_p1b: "salah satu",
    k2_p1c: "dari syarat berikut:",
    k2_rrr: "① Syarat RRR — Sisi-Sisi-Sisi",
    fig2: "Gambar 2. Syarat RRR — ketiga pasang sisi bersesuaian sama panjang: AB=PQ, BC=QR, CA=RP",
    k2_rrr_p: "Ketiga pasang sisi bersesuaian sama panjang.",
    k2_rar: "② Syarat RAR — Sisi-Sudut-Sisi",
    fig3: "Gambar 3. Syarat RAR — dua sisi bersesuaian sama panjang dan sudut apitnya sama besar: AB=PQ, ∠A=∠P, AC=PR",
    k2_rar_p: "Dua sisi bersesuaian sama panjang",
    k2_rar_pb: "dan sudut apitnya",
    k2_rar_pc: "sama besar.",
    badge_mudah: "MUDAH", badge_sedang: "SEDANG",
    c1_title: "Contoh 1 — Segitiga Kongruen",
    c1_q: "Perhatikan gambar berikut.",
    fig12: "Gambar 12. Diagram titik-titik P, T, U, S, R, Q — tentukan banyak segitiga yang kongruen",
    c1_q2: "Banyak segitiga kongruen pada gambar adalah . . . .",
    c1_discuss_title: "PEMBAHASAN:",
    c1_discuss_intro: "Identifikasi segitiga-segitiga yang terbentuk pada gambar:",
    c1_t1: "siku-siku di T", c1_t2: "siku-siku di S", c1_t3: "terbentuk dari T, U, S",
    c1_discuss_p: "Ketiga segitiga tersebut kongruen satu sama lain karena memenuhi syarat kekongruenan.",
    c1_answer: "Jawaban: D. 3 buah ✓",
    c2_title: "Contoh 2 — Aksioma Kekongruenan",
    c2_q: "Diketahui panjang", c2_q2: "menurut aksioma . . . .",
    fig13: "Gambar 13. Diagram △CDA dan △CBE dengan BC = CD dan ∠CDA = ∠CBE = 90°",
    c2_opt_a: "A. \u00a0sisi, sisi, sisi", c2_opt_b: "B. \u00a0sisi, sisi, sudut",
    c2_opt_c: "C. \u00a0sisi, sudut, sisi", c2_opt_d: "D. \u00a0sudut, sisi, sudut",
    c2_discuss_title: "PEMBAHASAN:",
    c2_discuss_intro: "Periksa unsur-unsur yang bersesuaian pada",
    c2_discuss_introb: "dan",
    c2_el1: "(sudut C sama, karena A, B, C segaris)",
    c2_el2: "(diketahui", c2_el2b: ") ← sisi diapit",
    c2_el3: "(sudut siku-siku)",
    c2_discuss_p: "Dua sudut + sisi apit sama → aksioma",
    c2_discuss_pb: "Sudut–Sisi–Sudut (S.Ss.S)",
    c2_answer: "Jawaban: D. sudut, sisi, sudut ✓",
    c3_title: "Contoh 3 — Mencari Nilai m",
    c3_q: "Jika", c3_q2: ", maka nilai", c3_q3: "= . . . .",
    fig14: "Gambar 14. Diagram △ABC ≅ △PQR — sisi AC = (12 – m) bersesuaian dengan sisi PR = 5, tentukan nilai m",
    c3_discuss_title: "PEMBAHASAN:",
    c3_discuss_intro: "Karena", c3_discuss_introb: ", sisi-sisi bersesuaian adalah:",
    c3_el1: "Sisi AC bersesuaian dengan sisi PR",
    c3_answer: "Jawaban: D. 7 ✓",
    rang_title: "📋 Rangkuman — Kekongruenan Bangun Datar",
    rang_h1: "Bangun", rang_h2: "Syarat Kongruen", rang_h3: "Jumlah Syarat Min.",
    rang_r1n: "Segitiga", rang_r1v: "RRR, RAR, ARA, atau AAR (salah satu)", rang_r1e: "3 unsur",
    rang_r2n: "Persegi", rang_r2v: "Sisi yang sama panjang", rang_r2e: "1 unsur",
    rang_r3n: "Persegi Panjang", rang_r3v: "Panjang dan lebar bersesuaian sama", rang_r3e: "2 unsur",
    rang_r4n: "Jajar Genjang", rang_r4v: "2 pasang sisi bersesuaian sama + sudut apit sama", rang_r4e: "3 unsur",
    rang_r5n: "Trapesium & Poligon", rang_r5v: "Semua sisi bersesuaian sama + semua sudut sama", rang_r5e: "Semua unsur",
    rang_r6n: "Lingkaran", rang_r6v: "Jari-jari sama panjang", rang_r6e: "1 unsur",
    rang_note1: "Definisi:",
    rang_note1b: "Dua bangun kongruen (≅) jika semua sisi bersesuaian sama panjang DAN semua sudut bersesuaian sama besar",
    rang_note2: "Notasi penting:",
    rang_note2b: "berarti A↔P, B↔Q, C↔R. Urutan huruf menentukan pasangan!",
    rang_note3: "Bangun bisa diputar/dicermin:",
    rang_note3b: "Kongruen tetap berlaku meski salah satu bangun diputar atau direfleksi (dicermin)",
    tips_title: "💡 Tips & Trik",
    tips_1t: "Ingat urutan syarat segitiga (RRR, RAR, ARA, AAR):",
    tips_1b: "Huruf R = Rusuk, A = sudut (Angle). Syarat tersebut menjamin ketiga sisi dan ketiga sudut otomatis sama — tidak perlu cek semuanya satu per satu!",
    tips_2t: "Cara cepat menentukan sisi bersesuaian dari notasi:",
    tips_2b: "Jika", tips_2bb: ", pasangkan huruf-huruf di posisi yang sama:",
    tips_3t: "Bedakan kongruen dengan sebangun di soal pilihan ganda:",
    tips_3b: "Jika ada \"faktor skala k ≠ 1\" → sebangun bukan kongruen. Jika \"semua ukurannya sama persis\" → kongruen (k=1).",
    tips_4t: "Untuk soal \"cari nilai x\":",
    tips_4b: "Gunakan pasangan sisi bersesuaian yang sama. Jika",
    tips_4bb: ", tulis persamaan langsung dan selesaikan.",
    conc_title: "✅ Kesimpulan",
    conc_p1: "Kekongruenan bangun datar adalah konsep",
    conc_p1k: "\"berimpit sempurna\"",
    conc_p1b: "— dua bangun yang bisa saling ditumpuk tanpa celah dan tanpa sisa.",
    conc_l1: "🔹 Tidak semua bangun memerlukan semua syarat:",
    conc_l1k: "persegi dan lingkaran", conc_l1b: "hanya butuh 1 syarat",
    conc_l2: "🔹 Segitiga memiliki", conc_l2k: "4 cara pembuktian",
    conc_l2b: "kekongruenan (RRR, RAR, ARA, AAR)",
    conc_l3: "🔹 Bangun yang diputar atau dicermin", conc_l3k: "tetap kongruen",
    conc_l4: "🔹 Kongruen adalah kasus khusus sebangun:",
    conc_note: "Kekongruenan adalah fondasi pembuktian geometri — digunakan untuk membuktikan garis sejajar, persamaan sudut, dan sifat-sifat bangun ruang.",
    back: "← Kembali ke Kesebangunan dan Kekongruenan",
};
type T = typeof id;

const en: T = {
    pageTitle: "CONGRUENCE OF PLANE FIGURES",
    pageSub: "Grade 9 · Congruence & Similarity · Mathematics",
    sec_intro: "🧱 What Is Congruence?",
    sec_konsep1: "📘 Sub-Topic 1 — Properties of Two Congruent Triangles",
    sec_konsep2: "📘 Sub-Topic 2 — Conditions for Two Congruent Triangles",
    sec_contoh: "📝 Practice Problems — Triangle & Figure Congruence",
    intro_p1: "Two plane figures are said to be",
    intro_k1: "congruent",
    intro_p1b: "if one can be placed",
    intro_em: "exactly",
    intro_p1c: "on top of the other — like two identical puzzle pieces covering each other without gaps. Congruence applies to",
    intro_k2: "all types of plane figures",
    intro_p1d: ", not just triangles!",
    intro_formal: "📌 Formal Definition",
    intro_f1: "Two plane figures",
    intro_f2: "and",
    intro_f3: "are called congruent",
    intro_f3b: "if and only if:",
    intro_c1: "① All corresponding sides are",
    intro_c1b: "equal in length",
    intro_c2: "② All corresponding angles are",
    intro_c2b: "equal in measure",
    intro_note: "Congruent figures may be flipped (reflected) or rotated to coincide.",
    k1_summary: "🎯 Key Summary",
    k1_p1: "If",
    k1_p1b: ", then two properties hold simultaneously:",
    k1_rusuk: "① Corresponding sides are equal:",
    k1_sudut: "② Corresponding angles are equal:",
    k1_diag_label: "🔍 ILLUSTRATION OF TRIANGLE CONGRUENCE PROPERTIES:",
    fig1: "Figure 1. Illustration △ABC ≅ △PQR — all corresponding sides equal and all corresponding angles equal",
    k1_warn: "Watch the order of vertices!",
    k1_warn2: "means A↔P, B↔Q, C↔R. So",
    k1_warn3: "(not",
    k1_warn3b: "!)",
    k2_summary: "🎯 Key Summary",
    k2_p1: "To prove two triangles congruent, it suffices to show",
    k2_p1b: "any one",
    k2_p1c: "of the following conditions:",
    k2_rrr: "① Condition SSS — Side-Side-Side",
    fig2: "Figure 2. Condition SSS — all three pairs of corresponding sides equal: AB=PQ, BC=QR, CA=RP",
    k2_rrr_p: "All three pairs of corresponding sides are equal.",
    k2_rar: "② Condition SAS — Side-Angle-Side",
    fig3: "Figure 3. Condition SAS — two sides equal and included angle equal: AB=PQ, ∠A=∠P, AC=PR",
    k2_rar_p: "Two corresponding sides are equal",
    k2_rar_pb: "and their included angle",
    k2_rar_pc: "is equal.",
    badge_mudah: "EASY", badge_sedang: "MEDIUM",
    c1_title: "Example 1 — Congruent Triangles",
    c1_q: "Look at the figure.",
    fig12: "Figure 12. Diagram of points P, T, U, S, R, Q — find the number of congruent triangles",
    c1_q2: "The number of congruent triangles in the figure is . . . .",
    c1_discuss_title: "SOLUTION:",
    c1_discuss_intro: "Identify the triangles formed in the figure:",
    c1_t1: "right-angled at T", c1_t2: "right-angled at S", c1_t3: "formed by T, U, S",
    c1_discuss_p: "All three triangles are congruent to each other as they satisfy the congruence conditions.",
    c1_answer: "Answer: D. 3 triangles ✓",
    c2_title: "Example 2 — Congruence Axiom",
    c2_q: "Given", c2_q2: "by which axiom? . . . .",
    fig13: "Figure 13. Diagram △CDA and △CBE with BC = CD and ∠CDA = ∠CBE = 90°",
    c2_opt_a: "A. \u00a0side, side, side", c2_opt_b: "B. \u00a0side, side, angle",
    c2_opt_c: "C. \u00a0side, angle, side", c2_opt_d: "D. \u00a0angle, side, angle",
    c2_discuss_title: "SOLUTION:",
    c2_discuss_intro: "Check the corresponding elements of",
    c2_discuss_introb: "and",
    c2_el1: "(angle C is equal, since A, B, C are collinear)",
    c2_el2: "(given", c2_el2b: ") ← included side",
    c2_el3: "(right angles)",
    c2_discuss_p: "Two angles + included side equal → axiom",
    c2_discuss_pb: "Angle–Side–Angle (ASA)",
    c2_answer: "Answer: D. angle, side, angle ✓",
    c3_title: "Example 3 — Finding the Value of m",
    c3_q: "If", c3_q2: ", find the value of", c3_q3: ". . . .",
    fig14: "Figure 14. Diagram △ABC ≅ △PQR — side AC = (12 – m) corresponds to side PR = 5, find m",
    c3_discuss_title: "SOLUTION:",
    c3_discuss_intro: "Since", c3_discuss_introb: ", the corresponding sides are:",
    c3_el1: "Side AC corresponds to side PR",
    c3_answer: "Answer: D. 7 ✓",
    rang_title: "📋 Summary — Congruence of Plane Figures",
    rang_h1: "Figure", rang_h2: "Congruence Condition", rang_h3: "Min. No. of Conditions",
    rang_r1n: "Triangle", rang_r1v: "SSS, SAS, ASA, or AAS (any one)", rang_r1e: "3 elements",
    rang_r2n: "Square", rang_r2v: "Equal side length", rang_r2e: "1 element",
    rang_r3n: "Rectangle", rang_r3v: "Corresponding length and width equal", rang_r3e: "2 elements",
    rang_r4n: "Parallelogram", rang_r4v: "2 corresponding sides + included angle equal", rang_r4e: "3 elements",
    rang_r5n: "Trapezoid & Polygon", rang_r5v: "All corresponding sides + all angles equal", rang_r5e: "All elements",
    rang_r6n: "Circle", rang_r6v: "Equal radii", rang_r6e: "1 element",
    rang_note1: "Definition:",
    rang_note1b: "Two figures are congruent (≅) if all corresponding sides are equal AND all corresponding angles are equal",
    rang_note2: "Important notation:",
    rang_note2b: "means A↔P, B↔Q, C↔R. Vertex order determines the pairing!",
    rang_note3: "Figures may be rotated/reflected:",
    rang_note3b: "Congruence still holds even if one figure is rotated or reflected",
    tips_title: "💡 Tips & Tricks",
    tips_1t: "Remember the triangle congruence conditions (SSS, SAS, ASA, AAS):",
    tips_1b: "S = Side, A = Angle. These conditions guarantee all three sides and three angles are equal — no need to check them one by one!",
    tips_2t: "Quick way to find corresponding sides from the notation:",
    tips_2b: "If", tips_2bb: ", match vertices in the same position:",
    tips_3t: "Distinguish congruence from similarity in multiple-choice:",
    tips_3b: "If there is a \"scale factor k ≠ 1\" → similar, not congruent. If \"all measurements are exactly equal\" → congruent (k=1).",
    tips_4t: "For \"find the value of x\" problems:",
    tips_4b: "Use pairs of corresponding equal sides. If",
    tips_4bb: ", write the equation directly and solve.",
    conc_title: "✅ Conclusion",
    conc_p1: "Congruence of plane figures is the concept of",
    conc_p1k: "\"perfect overlap\"",
    conc_p1b: "— two figures that can be stacked on each other with no gaps.",
    conc_l1: "🔹 Not all figures need all conditions:",
    conc_l1k: "squares and circles", conc_l1b: "need only 1 condition",
    conc_l2: "🔹 Triangles have", conc_l2k: "4 proof methods",
    conc_l2b: "for congruence (SSS, SAS, ASA, AAS)",
    conc_l3: "🔹 A rotated or reflected figure", conc_l3k: "remains congruent",
    conc_l4: "🔹 Congruence is a special case of similarity:",
    conc_note: "Congruence is the foundation of geometric proof — used to prove parallel lines, equal angles, and properties of 3D shapes.",
    back: "← Back to Congruence and Similarity",
};

const ja: T = {
    pageTitle: "平面図形の合同",
    pageSub: "中学3年 · 合同と相似 · 数学",
    sec_intro: "🧱 合同とは？",
    sec_konsep1: "📘 第1節 — 合同な2つの三角形の性質",
    sec_konsep2: "📘 第2節 — 2つの三角形が合同な条件",
    sec_contoh: "📝 練習問題 — 三角形と図形の合同",
    intro_p1: "2つの平面図形が",
    intro_k1: "合同",
    intro_p1b: "であるとは、一方を",
    intro_em: "ぴったり",
    intro_p1c: "他方の上に重ねることができることです — まるで同じジグソーパズルのピースのように。合同は",
    intro_k2: "すべての種類の平面図形",
    intro_p1d: "に適用されます。三角形だけではありません！",
    intro_formal: "📌 形式的な定義",
    intro_f1: "2つの平面図形",
    intro_f2: "と",
    intro_f3: "が合同",
    intro_f3b: "であるのは、次の条件を満たすときかつそのときに限ります：",
    intro_c1: "① 対応するすべての辺が",
    intro_c1b: "等しい",
    intro_c2: "② 対応するすべての角が",
    intro_c2b: "等しい",
    intro_note: "合同な図形は、反転（鏡映）または回転して重ね合わせることができます。",
    k1_summary: "🎯 重要なまとめ",
    k1_p1: "もし",
    k1_p1b: "ならば、同時に2つの性質が成立します：",
    k1_rusuk: "① 対応する辺は等しい：",
    k1_sudut: "② 対応する角は等しい：",
    k1_diag_label: "🔍 三角形の合同の性質のイラスト：",
    fig1: "図1. △ABC ≅ △PQR のイラスト — 対応するすべての辺が等しく、すべての角が等しい",
    k1_warn: "頂点の順序に注意！",
    k1_warn2: "はA↔P, B↔Q, C↔Rを意味します。つまり",
    k1_warn3: "（ではなく",
    k1_warn3b: "！）",
    k2_summary: "🎯 重要なまとめ",
    k2_p1: "2つの三角形の合同を証明するには、次の4つの条件の",
    k2_p1b: "いずれか1つ",
    k2_p1c: "を示せば十分です：",
    k2_rrr: "① 条件SSS — 3辺相等",
    fig2: "図2. 条件SSS — 3組の対応する辺がすべて等しい：AB=PQ, BC=QR, CA=RP",
    k2_rrr_p: "3組の対応する辺がすべて等しい。",
    k2_rar: "② 条件SAS — 2辺夾角",
    fig3: "図3. 条件SAS — 2辺が等しく挟む角も等しい：AB=PQ, ∠A=∠P, AC=PR",
    k2_rar_p: "2辺が等しく",
    k2_rar_pb: "その挟む角も",
    k2_rar_pc: "等しい。",
    badge_mudah: "やさしい", badge_sedang: "ふつう",
    c1_title: "例題1 — 合同な三角形",
    c1_q: "次の図を見なさい。",
    fig12: "図12. 点P, T, U, S, R, Qの図 — 合同な三角形の数を求めよ",
    c1_q2: "図の中の合同な三角形の数は . . . .",
    c1_discuss_title: "解説：",
    c1_discuss_intro: "図の中にできる三角形を特定する：",
    c1_t1: "Tで直角", c1_t2: "Sで直角", c1_t3: "T, U, Sからなる",
    c1_discuss_p: "3つの三角形はいずれも合同の条件を満たすため、互いに合同です。",
    c1_answer: "答え：D. 3個 ✓",
    c2_title: "例題2 — 合同の公理",
    c2_q: "辺の長さ", c2_q2: "はどの公理によるか . . . .",
    fig13: "図13. △CDAと△CBEの図（BC = CD、∠CDA = ∠CBE = 90°）",
    c2_opt_a: "A. \u00a0辺、辺、辺", c2_opt_b: "B. \u00a0辺、辺、角",
    c2_opt_c: "C. \u00a0辺、角、辺", c2_opt_d: "D. \u00a0角、辺、角",
    c2_discuss_title: "解説：",
    c2_discuss_intro: "対応する要素を確認する：",
    c2_discuss_introb: "と",
    c2_el1: "（A, B, Cが同一直線上にあるためCの角は等しい）",
    c2_el2: "（既知", c2_el2b: "）← 挟む辺",
    c2_el3: "（直角）",
    c2_discuss_p: "2角＋挟む辺が等しい → 公理",
    c2_discuss_pb: "角–辺–角（ASA）",
    c2_answer: "答え：D. 角、辺、角 ✓",
    c3_title: "例題3 — mの値を求める",
    c3_q: "もし", c3_q2: "ならば", c3_q3: "の値は . . . .",
    fig14: "図14. △ABC ≅ △PQRの図 — 辺AC = (12 – m)が辺PR = 5に対応、mを求めよ",
    c3_discuss_title: "解説：",
    c3_discuss_intro: "より", c3_discuss_introb: "、対応する辺は：",
    c3_el1: "辺ACは辺PRに対応する",
    c3_answer: "答え：D. 7 ✓",
    rang_title: "📋 まとめ — 平面図形の合同",
    rang_h1: "図形", rang_h2: "合同条件", rang_h3: "最小条件数",
    rang_r1n: "三角形", rang_r1v: "SSS, SAS, ASA, またはAAS（いずれか）", rang_r1e: "3要素",
    rang_r2n: "正方形", rang_r2v: "等しい辺の長さ", rang_r2e: "1要素",
    rang_r3n: "長方形", rang_r3v: "対応する縦と横が等しい", rang_r3e: "2要素",
    rang_r4n: "平行四辺形", rang_r4v: "2辺対応等しい＋挟む角等しい", rang_r4e: "3要素",
    rang_r5n: "台形・多角形", rang_r5v: "すべての辺が対応等しい＋すべての角等しい", rang_r5e: "全要素",
    rang_r6n: "円", rang_r6v: "等しい半径", rang_r6e: "1要素",
    rang_note1: "定義：",
    rang_note1b: "2つの図形は合同(≅)、すべての対応する辺が等しくかつすべての対応する角が等しいとき",
    rang_note2: "重要な記法：",
    rang_note2b: "はA↔P, B↔Q, C↔Rを意味します。頂点の順序が対応を決めます！",
    rang_note3: "図形は回転・反転可能：",
    rang_note3b: "一方の図形が回転または鏡映されていても合同は成立します",
    tips_title: "💡 コツとテクニック",
    tips_1t: "三角形の合同条件（SSS, SAS, ASA, AAS）を覚える：",
    tips_1b: "S = 辺（Side）、A = 角（Angle）。これらの条件で3辺と3角がすべて自動的に等しくなります — 一つ一つ確認する必要はありません！",
    tips_2t: "記法から対応する辺を素早く見つける方法：",
    tips_2b: "もし", tips_2bb: "なら、同じ位置の頂点を対応させる：",
    tips_3t: "選択問題で合同と相似を区別する：",
    tips_3b: "「スケール係数k ≠ 1」があれば → 相似（合同ではない）。「すべての寸法がまったく同じ」なら → 合同（k=1）。",
    tips_4t: "「xの値を求める」問題：",
    tips_4b: "等しい対応辺の組を使う。もし",
    tips_4bb: "なら、直接方程式を立てて解く。",
    conc_title: "✅ 結論",
    conc_p1: "平面図形の合同は",
    conc_p1k: "「完全に重なる」",
    conc_p1b: "という概念です — 隙間も余りもなく重ねることができる2つの図形。",
    conc_l1: "🔹 すべての図形がすべての条件を必要とするわけではない：",
    conc_l1k: "正方形と円", conc_l1b: "は条件が1つだけ",
    conc_l2: "🔹 三角形には合同の", conc_l2k: "4つの証明方法",
    conc_l2b: "がある（SSS, SAS, ASA, AAS）",
    conc_l3: "🔹 回転・鏡映された図形も", conc_l3k: "合同のまま",
    conc_l4: "🔹 合同は相似の特殊なケース：",
    conc_note: "合同は幾何学的証明の基礎 — 平行線、等角、立体図形の性質を証明するのに使われます。",
    back: "← 合同と相似に戻る",
};

const msMY: T = {
  pageTitle: "KEKONGRUENAN BENTUK SATAH",
  pageSub: "Tingkatan 3 · Kesebangunan dan Kekongruenan · Matematik",
  sec_intro: "🧱 Apakah Kekongruenan?",
  sec_konsep1: "📘 Subtopik 1 — Sifat Dua Segi Tiga Kongruen",
  sec_konsep2: "📘 Subtopik 2 — Syarat Dua Segi Tiga Kongruen",
  sec_contoh: "📝 Contoh Soalan — Kekongruenan Segi Tiga dan Bentuk Lain",
  intro_p1: "Dua bentuk satah dikatakan",
  intro_k1: "kongruen",
  intro_p1b: "jika satu bentuk boleh diletakkan",
  intro_em: "tepat",
  intro_p1c: "di atas bentuk yang lain — seperti dua kepingan teka-teki serupa yang bertindih tanpa ruang. Kekongruenan meliputi",
  intro_k2: "semua jenis bentuk satah",
  intro_p1d: ", bukan segi tiga sahaja!",
  intro_formal: "📌 Takrif Formal",
  intro_f1: "Dua bentuk satah",
  intro_f2: "dan",
  intro_f3: "dikatakan kongruen",
  intro_f3b: "jika dan hanya jika:",
  intro_c1: "① Semua sisi sepadan",
  intro_c1b: "sama panjang",
  intro_c2: "② Semua sudut sepadan",
  intro_c2b: "sama besar",
  intro_note: "Bentuk kongruen boleh diterbalikkan (pantulan) atau diputarkan supaya bertindih.",
  k1_summary: "🎯 Ringkasan Utama",
  k1_p1: "Jika",
  k1_p1b: ", maka dua sifat berikut berlaku serentak:",
  k1_rusuk: "① Sisi sepadan sama panjang:",
  k1_sudut: "② Sudut sepadan sama besar:",
  k1_diag_label: "🔍 ILUSTRASI SIFAT KEKONGRUENAN SEGI TIGA:",
  fig1: "Rajah 1. Ilustrasi △ABC ≅ △PQR — semua sisi sepadan dan semua sudut sepadan sama",
  k1_warn: "Perhatikan tertib bucu!",
  k1_warn2: "bermaksud A↔P, B↔Q, C↔R. Maka",
  k1_warn3: "(bukan",
  k1_warn3b: "!)",
  k2_summary: "🎯 Ringkasan Utama",
  k2_p1: "Untuk membuktikan dua segi tiga kongruen, cukup tunjukkan",
  k2_p1b: "salah satu",
  k2_p1c: "daripada syarat berikut:",
  k2_rrr: "① Syarat SSS — Sisi-Sisi-Sisi",
  fig2: "Rajah 2. Syarat SSS — ketiga-tiga pasangan sisi sepadan sama panjang: AB=PQ, BC=QR, CA=RP",
  k2_rrr_p: "Ketiga-tiga pasangan sisi sepadan sama panjang.",
  k2_rar: "② Syarat SAS — Sisi-Sudut-Sisi",
  fig3: "Rajah 3. Syarat SAS — dua sisi sepadan dan sudut terkepung sama: AB=PQ, ∠A=∠P, AC=PR",
  k2_rar_p: "Dua sisi sepadan sama panjang",
  k2_rar_pb: "dan sudut terkepungnya",
  k2_rar_pc: "sama besar.",
  badge_mudah: "MUDAH", badge_sedang: "SEDERHANA",
  c1_title: "Contoh 1 — Segi Tiga Kongruen",
  c1_q: "Perhatikan rajah berikut.",
  fig12: "Rajah 12. Titik P, T, U, S, R, Q — tentukan bilangan segi tiga kongruen",
  c1_q2: "Bilangan segi tiga kongruen dalam rajah ialah . . . .",
  c1_discuss_title: "PENYELESAIAN:",
  c1_discuss_intro: "Kenal pasti segi tiga yang terbentuk:",
  c1_t1: "bersudut tegak di T", c1_t2: "bersudut tegak di S", c1_t3: "terbentuk daripada T, U, S",
  c1_discuss_p: "Ketiga-tiga segi tiga itu kongruen kerana memenuhi syarat kekongruenan.",
  c1_answer: "Jawapan: D. 3 segi tiga ✓",
  c2_title: "Contoh 2 — Aksiom Kekongruenan",
  c2_q: "Diberi", c2_q2: "mengikut aksiom yang mana? . . . .",
  fig13: "Rajah 13. △CDA dan △CBE dengan BC=CD dan ∠CDA=∠CBE=90°",
  c2_opt_a: "A. sisi, sisi, sisi", c2_opt_b: "B. sisi, sisi, sudut",
  c2_opt_c: "C. sisi, sudut, sisi", c2_opt_d: "D. sudut, sisi, sudut",
  c2_discuss_title: "PENYELESAIAN:",
  c2_discuss_intro: "Semak unsur sepadan bagi",
  c2_discuss_introb: "dan",
  c2_el1: "(sudut C sama kerana A, B, C segaris)",
  c2_el2: "(diberi", c2_el2b: ") ← sisi terkepung",
  c2_el3: "(sudut tegak)",
  c2_discuss_p: "Dua sudut + sisi di antaranya sama → aksiom",
  c2_discuss_pb: "Sudut–Sisi–Sudut (ASA)",
  c2_answer: "Jawapan: D. sudut, sisi, sudut ✓",
  c3_title: "Contoh 3 — Mencari Nilai m",
  c3_q: "Jika", c3_q2: ", cari nilai", c3_q3: ". . . .",
  fig14: "Rajah 14. △ABC ≅ △PQR — AC=(12−m) sepadan dengan PR=5; cari m",
  c3_discuss_title: "PENYELESAIAN:",
  c3_discuss_intro: "Oleh sebab", c3_discuss_introb: ", sisi sepadan ialah:",
  c3_el1: "Sisi AC sepadan dengan sisi PR",
  c3_answer: "Jawapan: D. 7 ✓",
  rang_title: "📋 Rumusan — Kekongruenan Bentuk Satah",
  rang_h1: "Bentuk", rang_h2: "Syarat Kongruen", rang_h3: "Bil. Syarat Minimum",
  rang_r1n: "Segi tiga", rang_r1v: "SSS, SAS, ASA atau AAS (salah satu)", rang_r1e: "3 unsur",
  rang_r2n: "Segi empat sama", rang_r2v: "Panjang sisi sama", rang_r2e: "1 unsur",
  rang_r3n: "Segi empat tepat", rang_r3v: "Panjang dan lebar sepadan sama", rang_r3e: "2 unsur",
  rang_r4n: "Segi empat selari", rang_r4v: "2 sisi sepadan + sudut terkepung sama", rang_r4e: "3 unsur",
  rang_r5n: "Trapezium & poligon", rang_r5v: "Semua sisi dan sudut sepadan sama", rang_r5e: "Semua unsur",
  rang_r6n: "Bulatan", rang_r6v: "Jejari sama panjang", rang_r6e: "1 unsur",
  rang_note1: "Takrif:",
  rang_note1b: "Dua bentuk kongruen (≅) jika semua sisi sepadan sama panjang DAN semua sudut sepadan sama besar",
  rang_note2: "Notasi penting:",
  rang_note2b: "bermaksud A↔P, B↔Q, C↔R. Tertib huruf menentukan pasangan!",
  rang_note3: "Bentuk boleh diputarkan/dipantulkan:",
  rang_note3b: "Kekongruenan kekal walaupun satu bentuk diputarkan atau dipantulkan",
  tips_title: "💡 Petua & Trik",
  tips_1t: "Ingat syarat kekongruenan segi tiga (SSS, SAS, ASA, AAS):",
  tips_1b: "S = Sisi, A = Angle (Sudut). Syarat ini memastikan ketiga-tiga sisi dan sudut sama — tidak perlu menyemaknya satu demi satu!",
  tips_2t: "Cara cepat menentukan sisi sepadan daripada notasi:",
  tips_2b: "Jika", tips_2bb: ", padankan bucu pada kedudukan yang sama:",
  tips_3t: "Bezakan kongruen dengan serupa dalam soalan aneka pilihan:",
  tips_3b: "Jika faktor skala k ≠ 1 → serupa, bukan kongruen. Jika semua ukuran sama tepat → kongruen (k=1).",
  tips_4t: "Untuk soalan \"cari nilai x\":",
  tips_4b: "Gunakan pasangan sisi sepadan yang sama. Jika",
  tips_4bb: ", bina persamaan terus dan selesaikan.",
  conc_title: "✅ Kesimpulan",
  conc_p1: "Kekongruenan bentuk satah ialah konsep",
  conc_p1k: "\"bertindih dengan tepat\"",
  conc_p1b: "— dua bentuk yang boleh ditindihkan tanpa ruang atau lebihan.",
  conc_l1: "🔹 Bukan semua bentuk memerlukan semua syarat:",
  conc_l1k: "segi empat sama dan bulatan", conc_l1b: "hanya memerlukan 1 syarat",
  conc_l2: "🔹 Segi tiga mempunyai", conc_l2k: "4 kaedah pembuktian",
  conc_l2b: "kekongruenan (SSS, SAS, ASA, AAS)",
  conc_l3: "🔹 Bentuk yang diputarkan atau dipantulkan", conc_l3k: "kekal kongruen",
  conc_l4: "🔹 Kongruen ialah kes khas bagi keserupaan:",
  conc_note: "Kekongruenan ialah asas pembuktian geometri — digunakan untuk membuktikan garis selari, sudut sama dan sifat bentuk 3D.",
  back: "← Kembali ke Kesebangunan dan Kekongruenan",
};

const zhCN: T = {
  pageTitle: "平面图形的全等",
  pageSub: "九年级 · 全等与相似 · 数学",
  sec_intro: "🧱 什么是全等？",
  sec_konsep1: "📘 子主题 1 — 全等三角形的性质",
  sec_konsep2: "📘 子主题 2 — 两个三角形全等的条件",
  sec_contoh: "📝 练习题 — 三角形与图形的全等",
  intro_p1: "如果两个平面图形",
  intro_k1: "全等",
  intro_p1b: "，那么其中一个可以",
  intro_em: "完全",
  intro_p1c: "覆盖另一个，就像两块完全相同的拼图严丝合缝地重叠。全等适用于",
  intro_k2: "所有类型的平面图形",
  intro_p1d: "，不只是三角形！",
  intro_formal: "📌 形式定义",
  intro_f1: "两个平面图形",
  intro_f2: "和",
  intro_f3: "称为全等",
  intro_f3b: "，当且仅当：",
  intro_c1: "① 所有对应边",
  intro_c1b: "长度相等",
  intro_c2: "② 所有对应角",
  intro_c2b: "大小相等",
  intro_note: "全等图形可以翻转（反射）或旋转后重合。",
  k1_summary: "🎯 要点总结",
  k1_p1: "如果",
  k1_p1b: "，则以下两个性质同时成立：",
  k1_rusuk: "① 对应边相等：",
  k1_sudut: "② 对应角相等：",
  k1_diag_label: "🔍 三角形全等性质示意图：",
  fig1: "图1. △ABC ≅ △PQR — 所有对应边和对应角都相等",
  k1_warn: "注意顶点的书写顺序！",
  k1_warn2: "表示 A↔P、B↔Q、C↔R。因此",
  k1_warn3: "（而不是",
  k1_warn3b: "！）",
  k2_summary: "🎯 要点总结",
  k2_p1: "证明两个三角形全等，只需证明以下4个条件中的",
  k2_p1b: "任意一个",
  k2_p1c: "：",
  k2_rrr: "① SSS 条件 — 边边边",
  fig2: "图2. SSS 条件 — 三组对应边分别相等：AB=PQ、BC=QR、CA=RP",
  k2_rrr_p: "三组对应边分别相等。",
  k2_rar: "② SAS 条件 — 边角边",
  fig3: "图3. SAS 条件 — 两边及其夹角相等：AB=PQ、∠A=∠P、AC=PR",
  k2_rar_p: "两条对应边相等",
  k2_rar_pb: "且它们的夹角",
  k2_rar_pc: "相等。",
  badge_mudah: "简单", badge_sedang: "中等",
  c1_title: "例题1 — 全等三角形",
  c1_q: "观察下图。",
  fig12: "图12. 点P、T、U、S、R、Q的示意图 — 求全等三角形的个数",
  c1_q2: "图中全等三角形的个数是……",
  c1_discuss_title: "解答：",
  c1_discuss_intro: "找出图中形成的三角形：",
  c1_t1: "T处为直角", c1_t2: "S处为直角", c1_t3: "由T、U、S组成",
  c1_discuss_p: "这三个三角形都满足全等条件，因此彼此全等。",
  c1_answer: "答案：D. 3个 ✓",
  c2_title: "例题2 — 全等公理",
  c2_q: "已知", c2_q2: "根据哪条公理？……",
  fig13: "图13. △CDA与△CBE，BC=CD且∠CDA=∠CBE=90°",
  c2_opt_a: "A. 边、边、边", c2_opt_b: "B. 边、边、角",
  c2_opt_c: "C. 边、角、边", c2_opt_d: "D. 角、边、角",
  c2_discuss_title: "解答：",
  c2_discuss_intro: "检查",
  c2_discuss_introb: "的对应元素：",
  c2_el1: "（角C相等，因为A、B、C共线）",
  c2_el2: "（已知", c2_el2b: "）← 夹边",
  c2_el3: "（直角）",
  c2_discuss_p: "两个角和它们之间的边相等 → 公理",
  c2_discuss_pb: "角–边–角（ASA）",
  c2_answer: "答案：D. 角、边、角 ✓",
  c3_title: "例题3 — 求m的值",
  c3_q: "如果", c3_q2: "，求", c3_q3: "的值……",
  fig14: "图14. △ABC ≅ △PQR — AC=(12−m)对应PR=5，求m",
  c3_discuss_title: "解答：",
  c3_discuss_intro: "由于", c3_discuss_introb: "，对应边为：",
  c3_el1: "边AC对应边PR",
  c3_answer: "答案：D. 7 ✓",
  rang_title: "📋 总结 — 平面图形的全等",
  rang_h1: "图形", rang_h2: "全等条件", rang_h3: "最少条件数",
  rang_r1n: "三角形", rang_r1v: "SSS、SAS、ASA或AAS（任一）", rang_r1e: "3个元素",
  rang_r2n: "正方形", rang_r2v: "边长相等", rang_r2e: "1个元素",
  rang_r3n: "长方形", rang_r3v: "对应长和宽相等", rang_r3e: "2个元素",
  rang_r4n: "平行四边形", rang_r4v: "2组对应边及夹角相等", rang_r4e: "3个元素",
  rang_r5n: "梯形和多边形", rang_r5v: "所有对应边和角相等", rang_r5e: "所有元素",
  rang_r6n: "圆", rang_r6v: "半径相等", rang_r6e: "1个元素",
  rang_note1: "定义：",
  rang_note1b: "两个图形全等（≅），当且仅当所有对应边和对应角分别相等",
  rang_note2: "重要记号：",
  rang_note2b: "表示 A↔P、B↔Q、C↔R。顶点顺序决定对应关系！",
  rang_note3: "图形可以旋转或反射：",
  rang_note3b: "即使一个图形经过旋转或反射，全等关系仍成立",
  tips_title: "💡 提示与技巧",
  tips_1t: "记住三角形全等条件（SSS、SAS、ASA、AAS）：",
  tips_1b: "S = 边（Side），A = 角（Angle）。这些条件保证三条边和三个角都相等，无需逐一检查！",
  tips_2t: "根据记号快速判断对应边：",
  tips_2b: "如果", tips_2bb: "，将位置相同的顶点配对：",
  tips_3t: "在选择题中区分全等与相似：",
  tips_3b: "若比例因子 k ≠ 1 → 相似而非全等；若所有尺寸完全相等 → 全等（k=1）。",
  tips_4t: "对于“求x的值”问题：",
  tips_4b: "使用相等的对应边。如果",
  tips_4bb: "，直接列方程求解。",
  conc_title: "✅ 结论",
  conc_p1: "平面图形的全等指",
  conc_p1k: "“完全重合”",
  conc_p1b: "——两个图形可以无空隙、无剩余地叠在一起。",
  conc_l1: "🔹 并非所有图形都需要全部条件：",
  conc_l1k: "正方形和圆", conc_l1b: "只需1个条件",
  conc_l2: "🔹 三角形有", conc_l2k: "4种证明方法",
  conc_l2b: "证明全等（SSS、SAS、ASA、AAS）",
  conc_l3: "🔹 旋转或反射后的图形", conc_l3k: "仍然全等",
  conc_l4: "🔹 全等是相似的一种特殊情况：",
  conc_note: "全等是几何证明的基础，可用于证明平行线、相等的角和立体图形的性质。",
  back: "← 返回全等与相似",
};

const ru: T = {
  pageTitle: "КОНГРУЭНТНОСТЬ ПЛОСКИХ ФИГУР",
  pageSub: "9 класс · Подобие и конгруэнтность фигур · Математика",
  sec_intro: "🧱 Что такое конгруэнтные фигуры?",
  sec_konsep1: "📘 Раздел 1 — Свойства конгруэнтных треугольников",
  sec_konsep2: "📘 Раздел 2 — Признаки конгруэнтности треугольников",
  sec_contoh: "📝 Задачи — Конгруэнтность треугольников и фигур",
  intro_p1: "Две плоские фигуры называются",
  intro_k1: "конгруэнтными",
  intro_p1b: ", если одну можно наложить",
  intro_em: "точно",
  intro_p1c: "на другую — как две одинаковые детали пазла без зазоров. Конгруэнтность применима к",
  intro_k2: "любым плоским фигурам",
  intro_p1d: ", а не только к треугольникам!",
  intro_formal: "📌 Формальное определение",
  intro_f1: "Две плоские фигуры",
  intro_f2: "и",
  intro_f3: "называются конгруэнтными",
  intro_f3b: "тогда и только тогда, когда:",
  intro_c1: "① Все соответствующие стороны",
  intro_c1b: "равны",
  intro_c2: "② Все соответствующие углы",
  intro_c2b: "равны",
  intro_note: "Конгруэнтные фигуры можно перевернуть (отразить) или повернуть, чтобы они совпали.",
  k1_summary: "🎯 Краткий итог",
  k1_p1: "Если",
  k1_p1b: ", то одновременно выполняются два свойства:",
  k1_rusuk: "① Соответствующие стороны равны:",
  k1_sudut: "② Соответствующие углы равны:",
  k1_diag_label: "🔍 ИЛЛЮСТРАЦИЯ СВОЙСТВ КОНГРУЭНТНЫХ ТРЕУГОЛЬНИКОВ:",
  fig1: "Рисунок 1. △ABC ≅ △PQR — все соответствующие стороны и углы равны",
  k1_warn: "Следите за порядком вершин!",
  k1_warn2: "означает A↔P, B↔Q, C↔R. Значит",
  k1_warn3: "(не",
  k1_warn3b: "!)",
  k2_summary: "🎯 Краткий итог",
  k2_p1: "Чтобы доказать конгруэнтность двух треугольников, достаточно показать",
  k2_p1b: "любой один",
  k2_p1c: "из следующих признаков:",
  k2_rrr: "① Признак SSS — сторона-сторона-сторона",
  fig2: "Рисунок 2. Признак SSS — равны три пары соответствующих сторон: AB=PQ, BC=QR, CA=RP",
  k2_rrr_p: "Равны все три пары соответствующих сторон.",
  k2_rar: "② Признак SAS — сторона-угол-сторона",
  fig3: "Рисунок 3. Признак SAS — равны две стороны и угол между ними: AB=PQ, ∠A=∠P, AC=PR",
  k2_rar_p: "Две соответствующие стороны равны",
  k2_rar_pb: "и угол между ними",
  k2_rar_pc: "равен.",
  badge_mudah: "ЛЕГКО", badge_sedang: "СРЕДНЕ",
  c1_title: "Пример 1 — Конгруэнтные треугольники",
  c1_q: "Рассмотрите рисунок.",
  fig12: "Рисунок 12. Точки P, T, U, S, R, Q — найдите число конгруэнтных треугольников",
  c1_q2: "Число конгруэнтных треугольников на рисунке равно . . . .",
  c1_discuss_title: "РЕШЕНИЕ:",
  c1_discuss_intro: "Определим треугольники на рисунке:",
  c1_t1: "прямой угол при T", c1_t2: "прямой угол при S", c1_t3: "образован точками T, U, S",
  c1_discuss_p: "Все три треугольника конгруэнтны, поскольку выполняются соответствующие признаки.",
  c1_answer: "Ответ: D. 3 треугольника ✓",
  c2_title: "Пример 2 — Аксиома конгруэнтности",
  c2_q: "Дано", c2_q2: "по какой аксиоме? . . . .",
  fig13: "Рисунок 13. △CDA и △CBE, BC=CD и ∠CDA=∠CBE=90°",
  c2_opt_a: "A. сторона, сторона, сторона", c2_opt_b: "B. сторона, сторона, угол",
  c2_opt_c: "C. сторона, угол, сторона", c2_opt_d: "D. угол, сторона, угол",
  c2_discuss_title: "РЕШЕНИЕ:",
  c2_discuss_intro: "Проверим соответствующие элементы",
  c2_discuss_introb: "и",
  c2_el1: "(угол C равен, так как A, B, C лежат на одной прямой)",
  c2_el2: "(по условию", c2_el2b: ") ← сторона между углами",
  c2_el3: "(прямые углы)",
  c2_discuss_p: "Равны два угла и сторона между ними → признак",
  c2_discuss_pb: "конгруэнтности: угол–сторона–угол (ASA)",
  c2_answer: "Ответ: D. угол, сторона, угол ✓",
  c3_title: "Пример 3 — Найдите значение m",
  c3_q: "Если", c3_q2: ", найдите значение", c3_q3: ". . . .",
  fig14: "Рисунок 14. △ABC ≅ △PQR — стороне AC=(12−m) соответствует PR=5; найдите m",
  c3_discuss_title: "РЕШЕНИЕ:",
  c3_discuss_intro: "Так как", c3_discuss_introb: ", соответствующие стороны:",
  c3_el1: "Стороне AC соответствует сторона PR",
  c3_answer: "Ответ: D. 7 ✓",
  rang_title: "📋 Итог — Конгруэнтность плоских фигур",
  rang_h1: "Фигура", rang_h2: "Условие конгруэнтности", rang_h3: "Мин. число условий",
  rang_r1n: "Треугольник", rang_r1v: "SSS, SAS, ASA или AAS (любой один)", rang_r1e: "3 элемента",
  rang_r2n: "Квадрат", rang_r2v: "Равные стороны", rang_r2e: "1 элемент",
  rang_r3n: "Прямоугольник", rang_r3v: "Равные длина и ширина", rang_r3e: "2 элемента",
  rang_r4n: "Параллелограмм", rang_r4v: "2 стороны и угол между ними равны", rang_r4e: "3 элемента",
  rang_r5n: "Трапеция и многоугольник", rang_r5v: "Равны все соответствующие стороны и углы", rang_r5e: "Все элементы",
  rang_r6n: "Круг", rang_r6v: "Равные радиусы", rang_r6e: "1 элемент",
  rang_note1: "Определение:",
  rang_note1b: "Фигуры конгруэнтны (≅), если все соответствующие стороны и углы равны",
  rang_note2: "Важная запись:",
  rang_note2b: "означает A↔P, B↔Q, C↔R. Порядок вершин задаёт соответствие!",
  rang_note3: "Фигуры можно поворачивать и отражать:",
  rang_note3b: "Конгруэнтность сохраняется, даже если одну фигуру повернуть или отразить",
  tips_title: "💡 Советы",
  tips_1t: "Запомните признаки конгруэнтности треугольников (SSS, SAS, ASA, AAS):",
  tips_1b: "S = сторона, A = угол (Angle). Эти признаки гарантируют равенство всех трёх сторон и углов — не нужно проверять их по отдельности!",
  tips_2t: "Как быстро определить соответствующие стороны по записи:",
  tips_2b: "Если", tips_2bb: ", сопоставьте вершины в одинаковом порядке:",
  tips_3t: "Отличайте конгруэнтность от подобия в тестах:",
  tips_3b: "Если коэффициент масштаба k ≠ 1 → фигуры подобны, но не конгруэнтны. Если размеры полностью совпадают → конгруэнтны (k=1).",
  tips_4t: "В задачах «найдите значение x»:",
  tips_4b: "Используйте пары равных соответствующих сторон. Если",
  tips_4bb: ", составьте уравнение и решите его.",
  conc_title: "✅ Вывод",
  conc_p1: "Конгруэнтность плоских фигур означает",
  conc_p1k: "«полное совпадение»",
  conc_p1b: "— фигуры можно наложить друг на друга без зазоров и остатков.",
  conc_l1: "🔹 Не каждой фигуре нужны все условия:",
  conc_l1k: "квадрату и кругу", conc_l1b: "достаточно 1 условия",
  conc_l2: "🔹 Для треугольников есть", conc_l2k: "4 способа доказательства",
  conc_l2b: "конгруэнтности (SSS, SAS, ASA, AAS)",
  conc_l3: "🔹 Повернутая или отражённая фигура", conc_l3k: "остаётся конгруэнтной",
  conc_l4: "🔹 Конгруэнтность — частный случай подобия:",
  conc_note: "Конгруэнтность фигур — основа геометрических доказательств: с её помощью доказывают параллельность прямых, равенство углов и свойства пространственных фигур.",
  back: "← Назад к теме «Подобие и конгруэнтность»",
};

const translations = {
  id,
  en,
  ja,
  "ms-MY": msMY,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, T>;

/* ─────────────────────────────────────────────────────────────────────────────
   SVG DIAGRAMS — TRIANGLE CONGRUENCE
───────────────────────────────────────────────────────────────────────────── */

/**
 * DiagramSifatKongruen
 *
 * Triangles: ABC = A(40,185) B(160,185) C(100,55)
 *            PQR = P(230,185) Q(350,185) R(290,55)  (offset +190 in x)
 *
 * Tick placement — each tick line is drawn PERPENDICULAR to its side,
 * centred on the side's midpoint.
 *
 * Side AB / PQ  (horizontal):  perp = vertical  → double tick (green)
 * Side AC / PR  (left, slope): perp = (0.908, 0.419) → single tick (orange)
 * Side BC / QR  (right, slope):perp = (0.908,-0.419) → triple tick (yellow)
 *
 * Computed values:
 *   AC direction (60,-130), |AC|=143.2, unit=(0.419,-0.908)
 *   AC perp unit = (0.908, 0.419), half-len = 7
 *   Midpoint AC = (70,120)  → tick (63.6,117.1)→(76.4,122.9)
 *
 *   BC direction (-60,-130), perp unit=(0.908,-0.419), half-len=7
 *   Midpoint BC = (130,120)
 *   Triple spacing: along-unit=(-0.419,-0.908)*5=(-2.1,-4.5)
 *   Centers: (127.9,115.5) (130,120) (132.1,124.5)
 *   Each tick: center ± perp*7 = (±6.4, ∓2.9)
 */
const DiagramSifatKongruen = () => (
  <svg viewBox="0 0 410 215" className="w-full max-w-md mx-auto">

    {/* ── Triangle ABC  A(40,185) B(160,185) C(100,55) ── */}
    <polygon points="40,185 160,185 100,55"
      fill="#facc15" fillOpacity="0.55" stroke="#fde047" strokeWidth="2.5" strokeLinejoin="round" />
    <circle cx="40"  cy="185" r="3.5" fill="#fde047" />
    <circle cx="160" cy="185" r="3.5" fill="#fde047" />
    <circle cx="100" cy="55"  r="3.5" fill="#fde047" />
    <text x="22"  y="202" fontSize="14" fill="#fde047" fontWeight="bold" fontFamily="sans-serif">A</text>
    <text x="163" y="202" fontSize="14" fill="#fde047" fontWeight="bold" fontFamily="sans-serif">B</text>
    <text x="95"  y="47"  fontSize="14" fill="#fde047" fontWeight="bold" fontFamily="sans-serif">C</text>

    {/* AB — double tick (green) — perpendicular = vertical, midpoint (100,185) */}
    <line x1="94"  y1="178" x2="94"  y2="192" stroke="#22c55e" strokeWidth="2.4" />
    <line x1="106" y1="178" x2="106" y2="192" stroke="#22c55e" strokeWidth="2.4" />

    {/* AC — single tick (orange) — midpoint (70,120), perp=(0.908,0.419)*7 */}
    <line x1="64" y1="117" x2="76" y2="123" stroke="#f97316" strokeWidth="2.4" />

    {/* BC — triple tick (yellow) — midpoint (130,120), perp=(0.908,-0.419)*7 */}
    {/* center 1: (128,116)  line: (122,119)→(134,113) */}
    <line x1="122" y1="119" x2="134" y2="113" stroke="#facc15" strokeWidth="2.4" />
    {/* center 2: (130,120)  line: (124,123)→(136,117) */}
    <line x1="124" y1="123" x2="136" y2="117" stroke="#facc15" strokeWidth="2.4" />
    {/* center 3: (132,125)  line: (126,128)→(138,122) */}
    <line x1="126" y1="128" x2="138" y2="122" stroke="#facc15" strokeWidth="2.4" />

    {/*
      Angle arcs — △ABC
      A(40,185): between AB→right and AC→upper-right  color orange (#f97316)
      B(160,185): between BC→upper-left and BA→left   color sky   (#38bdf8)
      C(100,55) : between CA→lower-left and CB→lower-right color pink (#e879f9)
      radius = 18 px, drawn as proper SVG circular arcs centered at each vertex
      unit_AC = (60,-130)/143.2 = (0.419,-0.908)
      unit_BC = (-60,-130)/143.2 = (-0.419,-0.908)
    */}
    {/* ∠A — orange: arc from (58,185) on AB → (48,169) on AC, sweep CCW (0) */}
    <path d="M 58,185 A 18,18 0 0,0 48,169" fill="none" stroke="#f97316" strokeWidth="2.2" strokeLinecap="round" />
    {/* circle marker inside ∠A arc (bisector dir ≈ (0.843,−0.539), r=10 from A) */}
    <circle cx="48" cy="180" r="2.5" fill="#f97316" />
    {/* ∠B — sky: arc from (142,185) on BA → (153,169) on BC, sweep CW (1) into triangle */}
    <path d="M 142,185 A 18,18 0 0,1 153,169" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
    {/* ∠C — pink: proper circular arc sweeping into triangle interior.
        Start r=15 on CA: (94,69), End r=15 on CB: (106,69), sweep CW (flag 1) */}
    <path d="M 94,69 A 15,15 0 0,1 106,69" fill="none" stroke="#e879f9" strokeWidth="2.2" strokeLinecap="round" />
    {/* × marker inside ∠C arc — bisector at (100,67) */}
    <line x1="97" y1="64" x2="103" y2="70" stroke="#e879f9" strokeWidth="2" strokeLinecap="round" />
    <line x1="103" y1="64" x2="97" y2="70" stroke="#e879f9" strokeWidth="2" strokeLinecap="round" />

    {/* ≅ */}
    <text x="195" y="128" fontSize="28" fill="#facc15" fontWeight="bold" fontFamily="serif">≅</text>

    {/* ── Triangle PQR  P(230,185) Q(350,185) R(290,55) — same shape, x+190 ── */}
    <polygon points="230,185 350,185 290,55"
      fill="#4ade80" fillOpacity="0.55" stroke="#86efac" strokeWidth="2.5" strokeLinejoin="round" />
    <circle cx="230" cy="185" r="3.5" fill="#86efac" />
    <circle cx="350" cy="185" r="3.5" fill="#86efac" />
    <circle cx="290" cy="55"  r="3.5" fill="#86efac" />
    <text x="212" y="202" fontSize="14" fill="#86efac" fontWeight="bold" fontFamily="sans-serif">P</text>
    <text x="353" y="202" fontSize="14" fill="#86efac" fontWeight="bold" fontFamily="sans-serif">Q</text>
    <text x="285" y="47"  fontSize="14" fill="#86efac" fontWeight="bold" fontFamily="sans-serif">R</text>

    {/* PQ — double tick (green) — midpoint (290,185) */}
    <line x1="284" y1="178" x2="284" y2="192" stroke="#22c55e" strokeWidth="2.4" />
    <line x1="296" y1="178" x2="296" y2="192" stroke="#22c55e" strokeWidth="2.4" />

    {/* PR — single tick (orange) — midpoint (260,120) = AC+190 */}
    <line x1="254" y1="117" x2="266" y2="123" stroke="#f97316" strokeWidth="2.4" />

    {/* QR — triple tick (yellow) — midpoint (320,120) = BC+190 */}
    <line x1="312" y1="119" x2="324" y2="113" stroke="#facc15" strokeWidth="2.4" />
    <line x1="314" y1="123" x2="326" y2="117" stroke="#facc15" strokeWidth="2.4" />
    <line x1="316" y1="128" x2="328" y2="122" stroke="#facc15" strokeWidth="2.4" />

    {/*
      Angle arcs — △PQR  (x+190 from △ABC, same colors → A↔P, B↔Q, C↔R)
      All arcs use proper SVG circular arcs (radius=18), same geometry as △ABC shifted +190 in x
    */}
    {/* ∠P — orange: arc from (248,185) on PQ → (238,169) on PR, sweep CCW (0) */}
    <path d="M 248,185 A 18,18 0 0,0 238,169" fill="none" stroke="#f97316" strokeWidth="2.2" strokeLinecap="round" />
    {/* circle marker inside ∠P arc (same as ∠A marker, bisector r=10 from P) */}
    <circle cx="238" cy="180" r="2.5" fill="#f97316" />
    {/* ∠Q — sky: arc from (332,185) on QP → (343,169) on QR, sweep CW (1) into triangle */}
    <path d="M 332,185 A 18,18 0 0,1 343,169" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
    {/* ∠R — pink: proper circular arc sweeping into triangle interior.
        Start r=15 on RP: (284,69), End r=15 on RQ: (296,69), sweep CW (flag 1) */}
    <path d="M 284,69 A 15,15 0 0,1 296,69" fill="none" stroke="#e879f9" strokeWidth="2.2" strokeLinecap="round" />
    {/* × marker inside ∠R arc — bisector at (290,67) */}
    <line x1="287" y1="64" x2="293" y2="70" stroke="#e879f9" strokeWidth="2" strokeLinecap="round" />
    <line x1="293" y1="64" x2="287" y2="70" stroke="#e879f9" strokeWidth="2" strokeLinecap="round" />

    {/* title */}
    <text x="205" y="20" textAnchor="middle" fontSize="12" fill="#fde68a" fontWeight="bold" fontFamily="sans-serif">△ABC ≅ △PQR</text>
    <text x="205" y="36" textAnchor="middle" fontSize="9.5" fill="#94a3b8" fontFamily="sans-serif">Semua rusuk bersesuaian sama panjang &amp; sudut sama besar</text>
  </svg>
);

const DiagramSyaratRRR = () => (
  <svg viewBox="0 0 340 150" className="w-full max-w-sm mx-auto">
    <rect x="0" y="0" width="340" height="150" rx="10" fill="#0f172a" fillOpacity="0.5" />

    {/* Triangle 1 — kuning cerah */}
    <polygon points="30,125 145,125 88,30" fill="#facc15" fillOpacity="0.58" stroke="#fde047" strokeWidth="2.2" strokeLinejoin="round" />
    <circle cx="30" cy="125" r="3" fill="#fde047" />
    <circle cx="145" cy="125" r="3" fill="#fde047" />
    <circle cx="88" cy="30" r="3" fill="#fde047" />
    <text x="16" y="140" fontSize="12" fill="#fde047" fontWeight="bold" fontFamily="sans-serif">A</text>
    <text x="147" y="140" fontSize="12" fill="#fde047" fontWeight="bold" fontFamily="sans-serif">B</text>
    <text x="83" y="24" fontSize="12" fill="#fde047" fontWeight="bold" fontFamily="sans-serif">C</text>
    {/* AB double tick — perp=vertical, midpoint(87.5,125), centers x=85 & x=90 */}
    <line x1="85" y1="118" x2="85" y2="132" stroke="#ffffff" strokeWidth="2.2" />
    <line x1="90" y1="118" x2="90" y2="132" stroke="#ffffff" strokeWidth="2.2" />
    {/* AC single tick — perp=(0.853,0.521), midpoint(59,77.5), half-len=7 */}
    <line x1="53" y1="74" x2="65" y2="81" stroke="#ffffff" strokeWidth="2.2" />
    {/* BC triple tick — perp=(0.857,-0.514), midpoint(116.5,77.5), spacing=4 along side, half-len=6 */}
    <line x1="114" y1="84" x2="124" y2="78" stroke="#ffffff" strokeWidth="2.2" />
    <line x1="112" y1="81" x2="122" y2="75" stroke="#ffffff" strokeWidth="2.2" />
    <line x1="109" y1="77" x2="119" y2="71" stroke="#ffffff" strokeWidth="2.2" />

    {/* ≅ */}
    <text x="163" y="90" fontSize="22" fill="#facc15" fontFamily="serif">≅</text>

    {/* Triangle 2 — hijau cerah */}
    <polygon points="195,125 310,125 252,30" fill="#4ade80" fillOpacity="0.58" stroke="#86efac" strokeWidth="2.2" strokeLinejoin="round" />
    <circle cx="195" cy="125" r="3" fill="#86efac" />
    <circle cx="310" cy="125" r="3" fill="#86efac" />
    <circle cx="252" cy="30" r="3" fill="#86efac" />
    <text x="181" y="140" fontSize="12" fill="#86efac" fontWeight="bold" fontFamily="sans-serif">P</text>
    <text x="312" y="140" fontSize="12" fill="#86efac" fontWeight="bold" fontFamily="sans-serif">Q</text>
    <text x="247" y="24" fontSize="12" fill="#86efac" fontWeight="bold" fontFamily="sans-serif">R</text>
    {/* PQ double tick — x+165 from AB */}
    <line x1="250" y1="118" x2="250" y2="132" stroke="#ffffff" strokeWidth="2.2" />
    <line x1="255" y1="118" x2="255" y2="132" stroke="#ffffff" strokeWidth="2.2" />
    {/* PR single tick — x+165 from AC */}
    <line x1="218" y1="74" x2="230" y2="81" stroke="#ffffff" strokeWidth="2.2" />
    {/* QR triple tick — x+165 from BC */}
    <line x1="279" y1="84" x2="289" y2="78" stroke="#ffffff" strokeWidth="2.2" />
    <line x1="277" y1="81" x2="287" y2="75" stroke="#ffffff" strokeWidth="2.2" />
    <line x1="274" y1="77" x2="284" y2="71" stroke="#ffffff" strokeWidth="2.2" />

    <text x="170" y="14" textAnchor="middle" fontSize="10" fill="#fde68a" fontWeight="bold" fontFamily="sans-serif">RRR — 3 sisi bersesuaian sama panjang</text>
  </svg>
);

const DiagramSyaratRAR = () => (
  /*
   * Triangles: △ABC = A(30,125) B(145,125) C(88,30)
   *            △PQR = P(195,125) Q(310,125) R(252,30)  (offset x+165)
   *
   * RAR (Ruas-Apit-Ruas / SAS): AB=PQ, ∠A=∠P, AC=PR
   *
   * Ticks:
   *   AB/PQ (horizontal): double tick, perpendicular=vertical, midpoint (87.5,125)/(252.5,125)
   *     centers at x=85,90 and x=250,255  — extend ±7 from y=125
   *   AC/PR: single tick, perpendicular to side
   *     AC unit=(0.521,-0.854), perp=(0.854,0.521), midpoint (59,77.5)
   *     tick: (53,74)→(65,81)  |  PR: x+165 → (218,74)→(230,81)
   *
   * Angle arc at A(30,125) and P(195,125), radius=18, CCW (sweep=0):
   *   Start on AB ray r=18: (48,125) / (213,125)
   *   End   on AC ray r=18: A+(18·0.521, 18·(-0.854))=(39,110) / P+(same)=(204,110)
   *   Arc: M 48,125 A 18,18 0 0,0 39,110
   *
   * Dot inside ∠A/∠P — bisector unit≈(0.872,-0.490), r=12:
   *   A+(10.5,-5.9) = (41,119) | P+(same) = (206,119)
   */
  <svg viewBox="0 0 340 150" className="w-full max-w-sm mx-auto">
    <rect x="0" y="0" width="340" height="150" rx="10" fill="#0f172a" fillOpacity="0.5" />

    {/* ── Triangle 1: A(30,125) B(145,125) C(88,30) — magenta ── */}
    <polygon points="30,125 145,125 88,30" fill="#f472b6" fillOpacity="0.58" stroke="#fb7dd3" strokeWidth="2.2" strokeLinejoin="round" />
    <circle cx="30"  cy="125" r="3" fill="#fb7dd3" />
    <circle cx="145" cy="125" r="3" fill="#fb7dd3" />
    <circle cx="88"  cy="30"  r="3" fill="#fb7dd3" />
    <text x="16"  y="140" fontSize="12" fill="#fb7dd3" fontWeight="bold" fontFamily="sans-serif">A</text>
    <text x="147" y="140" fontSize="12" fill="#fb7dd3" fontWeight="bold" fontFamily="sans-serif">B</text>
    <text x="83"  y="24"  fontSize="12" fill="#fb7dd3" fontWeight="bold" fontFamily="sans-serif">C</text>

    {/* AB — double tick (vertical), midpoint (87.5,125), centers x=85 & x=90 */}
    <line x1="85" y1="118" x2="85" y2="132" stroke="#ffffff" strokeWidth="2.2" />
    <line x1="90" y1="118" x2="90" y2="132" stroke="#ffffff" strokeWidth="2.2" />

    {/* AC — single tick (perp to AC), midpoint (59,77.5), half-len=7 */}
    <line x1="53" y1="74" x2="65" y2="81" stroke="#ffffff" strokeWidth="2.2" />

    {/* ∠A arc — proper circular arc CCW, radius 18, from AB→AC sweeping into triangle */}
    <path d="M 48,125 A 18,18 0 0,0 39,110" fill="none" stroke="#facc15" strokeWidth="2.2" strokeLinecap="round" />
    {/* Circle dot inside ∠A — at bisector r=12 from A */}
    <circle cx="41" cy="119" r="2.5" fill="#facc15" />

    {/* ≅ */}
    <text x="163" y="90" fontSize="22" fill="#facc15" fontFamily="serif">≅</text>

    {/* ── Triangle 2: P(195,125) Q(310,125) R(252,30) — orange (x+165) ── */}
    <polygon points="195,125 310,125 252,30" fill="#fb923c" fillOpacity="0.58" stroke="#fdba74" strokeWidth="2.2" strokeLinejoin="round" />
    <circle cx="195" cy="125" r="3" fill="#fdba74" />
    <circle cx="310" cy="125" r="3" fill="#fdba74" />
    <circle cx="252" cy="30"  r="3" fill="#fdba74" />
    <text x="181" y="140" fontSize="12" fill="#fdba74" fontWeight="bold" fontFamily="sans-serif">P</text>
    <text x="312" y="140" fontSize="12" fill="#fdba74" fontWeight="bold" fontFamily="sans-serif">Q</text>
    <text x="247" y="24"  fontSize="12" fill="#fdba74" fontWeight="bold" fontFamily="sans-serif">R</text>

    {/* PQ — double tick (vertical), midpoint (252.5,125), centers x=250 & x=255 */}
    <line x1="250" y1="118" x2="250" y2="132" stroke="#ffffff" strokeWidth="2.2" />
    <line x1="255" y1="118" x2="255" y2="132" stroke="#ffffff" strokeWidth="2.2" />

    {/* PR — single tick (perp to PR), midpoint (224,77.5) = AC midpoint+165 */}
    <line x1="218" y1="74" x2="230" y2="81" stroke="#ffffff" strokeWidth="2.2" />

    {/* ∠P arc — same geometry as ∠A arc, x+165 */}
    <path d="M 213,125 A 18,18 0 0,0 204,110" fill="none" stroke="#facc15" strokeWidth="2.2" strokeLinecap="round" />
    {/* Circle dot inside ∠P — at bisector r=12 from P */}
    <circle cx="206" cy="119" r="2.5" fill="#facc15" />

    <text x="170" y="14" textAnchor="middle" fontSize="10" fill="#fde68a" fontWeight="bold" fontFamily="sans-serif">RAR — 2 sisi + sudut apit bersesuaian sama</text>
  </svg>
);

const KekongruenBangunDatarPage = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const [expandedSections, setExpandedSections] = useState<string[]>([
    "intro", "konsep1", "konsep2", "bangunLain", "contoh1",
  ]);
  const toggleSection = (s: string) => {
    playPopSound();
    setExpandedSections(prev =>
      prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]
    );
  };

  const Header = ({
    id, icon, color, label,
  }: {
    id: string; icon: React.ReactNode; color: string; label: string;
  }) => (
    <button
      onClick={() => toggleSection(id)}
      className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer"
    >
      <div className="flex items-center gap-3">
        <span style={{ color }}>{icon}</span>
        <span className="font-body font-semibold text-white">{label}</span>
      </div>
      {true
        ? <ChevronUp className="w-5 h-5 text-primary" />
        : <ChevronDown className="w-5 h-5 text-primary" />}
    </button>
  );

  return (
    <div className="relative min-h-screen flex flex-col items-center gradient-space overflow-hidden kesebangunan-kekongruenan-route">
      <Starfield />
      <PageNavigation />
      <div className="relative z-10 max-w-3xl w-full px-4 py-10">
        <BookOpen className="w-10 h-10 text-primary mx-auto mb-3" />
        <h1 className="font-display text-xl md:text-2xl font-bold text-primary text-glow-cyan mb-2 text-center">
          {t.pageTitle}
        </h1>
        <p className="text-white/50 text-xs text-center mb-6 font-body">
          {t.pageSub}
        </p>

        <div className="flex flex-col gap-4 animate-slide-up">

          {/* ── INTRO ── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <Header id="intro" icon={<Lightbulb className="w-5 h-5" />} color="#facc15" label={t.sec_intro} />
            {true && (
              <div className="px-5 pb-5 space-y-4">
                <p className="font-body text-sm text-white/80 leading-relaxed">
                  {t.intro_p1} <strong className="text-cyan-300">{t.intro_k1}</strong> {t.intro_p1b}{" "}
                  <em>{t.intro_em}</em> {t.intro_p1c}{" "}
                  <strong className="text-yellow-300">{t.intro_k2}</strong>{t.intro_p1d}
                </p>
                <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4 space-y-2">
                  <p className="font-body text-sm font-semibold text-cyan-300">{t.intro_formal}</p>
                  <p className="font-body text-sm text-white/80">
                    {t.intro_f1} <InlineMath math="F_1" /> {t.intro_f2} <InlineMath math="F_2" /> {t.intro_f3}{" "}
                    (<InlineMath math="F_1 \cong F_2" />) {t.intro_f3b}
                  </p>
                  <div className="bg-slate-900/60 rounded-lg p-3 space-y-1 font-body text-sm text-white/80">
                    <p>{t.intro_c1} <strong className="text-green-300">{t.intro_c1b}</strong></p>
                    <p>{t.intro_c2} <strong className="text-blue-300">{t.intro_c2b}</strong></p>
                  </div>
                  <p className="font-body text-xs text-white/60 italic">{t.intro_note}</p>
                </div>
              </div>
            )}
          </div>

          {/* ── SIFAT SEGITIGA ── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <Header id="konsep1" icon={<Target className="w-5 h-5" />} color="#4ade80" label={t.sec_konsep1} />
            {true && (
              <div className="px-5 pb-5 space-y-4">
                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 space-y-3">
                  <p className="font-body text-sm font-semibold text-green-300">{t.k1_summary}</p>
                  <p className="font-body text-sm text-white/80">
                    {t.k1_p1} <InlineMath math="\triangle ABC \cong \triangle PQR" /> {t.k1_p1b}
                  </p>
                  <div className="bg-slate-900/60 rounded-lg p-4 space-y-3">
                    <div>
                      <p className="font-body text-xs font-semibold text-green-300 mb-1">{t.k1_rusuk}</p>
                      <BlockMath math="AB = PQ, \quad BC = QR, \quad CA = RP" />
                    </div>
                    <div>
                      <p className="font-body text-xs font-semibold text-blue-300 mb-1">{t.k1_sudut}</p>
                      <BlockMath math="\angle A = \angle P, \quad \angle B = \angle Q, \quad \angle C = \angle R" />
                    </div>
                  </div>
                </div>
                <div className="bg-slate-800/60 border border-slate-600/40 rounded-lg p-4">
                  <p className="font-body text-xs font-semibold text-slate-300 mb-3">{t.k1_diag_label}</p>
                  <figure aria-label={t.fig1}>
                    <DragCongruenceDemo shape="triangle" leftLabels={["A","B","C"]} rightLabels={["P","Q","R"]} angleMarks={["○","×","y"]} />
                    <figcaption className="text-center text-xs text-white/50 italic mt-2 font-body">{t.fig1}</figcaption>
                  </figure>
                </div>
                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                  <p className="font-body text-sm text-yellow-200">
                    <strong>⚠️ {t.k1_warn}</strong>{" "}
                    <InlineMath math="\triangle ABC \cong \triangle PQR" /> {t.k1_warn2}{" "}
                    <InlineMath math="AB = PQ" /> {t.k1_warn3} <InlineMath math="AB = PR" />{t.k1_warn3b}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* ── SYARAT SEGITIGA ── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <Header id="konsep2" icon={<Target className="w-5 h-5" />} color="#c084fc" label={t.sec_konsep2} />
            {true && (
              <div className="px-5 pb-5 space-y-4">
                <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4 space-y-2">
                  <p className="font-body text-sm font-semibold text-purple-300">{t.k2_summary}</p>
                  <p className="font-body text-sm text-white/80">
                    {t.k2_p1} <strong>{t.k2_p1b}</strong> {t.k2_p1c}
                  </p>
                </div>

                {/* SSS / RRR */}
                <div className="bg-slate-800/60 border border-green-500/30 rounded-lg p-4 space-y-3">
                  <p className="font-body text-sm font-semibold text-green-300">{t.k2_rrr}</p>
                  <figure aria-label={t.fig2}>
                    <DragCongruenceDemo shape="triangle" leftLabels={["A","B","C"]} rightLabels={["P","Q","R"]} />
                    <figcaption className="text-center text-xs text-white/50 italic mt-2 font-body">{t.fig2}</figcaption>
                  </figure>
                  <p className="font-body text-sm text-white/80">{t.k2_rrr_p}</p>
                  <div className="bg-slate-900/50 rounded p-3">
                    <BlockMath math="AB=PQ,\; BC=QR,\; CA=RP \Rightarrow \triangle ABC \cong \triangle PQR" />
                  </div>
                </div>

                {/* SAS / RAR */}
                <div className="bg-slate-800/60 border border-purple-500/30 rounded-lg p-4 space-y-3">
                  <p className="font-body text-sm font-semibold text-purple-300">{t.k2_rar}</p>
                  <figure aria-label={t.fig3}>
                    <DragCongruenceDemo shape="triangle" leftLabels={["A","B","C"]} rightLabels={["P","Q","R"]} angleMarks={["○"]} hideTicks={[2]} />
                    <figcaption className="text-center text-xs text-white/50 italic mt-2 font-body">{t.fig3}</figcaption>
                  </figure>
                  <p className="font-body text-sm text-white/80">
                    {t.k2_rar_p} <strong>{t.k2_rar_pb}</strong> {t.k2_rar_pc}
                  </p>
                  <div className="bg-slate-900/50 rounded p-3">
                    <BlockMath math="AB=PQ,\; \angle A=\angle P,\; AC=PR \Rightarrow \triangle ABC \cong \triangle PQR" />
                  </div>
                </div>

              </div>
            )}
          </div>

          {/* ── CONTOH SOAL ── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <Header id="contoh1" icon={<Calculator className="w-5 h-5" />} color="#60a5fa" label={t.sec_contoh} />
            {true && (
              <div className="px-5 pb-5 space-y-6">

                {/* MUDAH */}
                <div className="border-l-4 border-green-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded">{t.badge_mudah}</span>
                    <span className="font-body font-semibold text-white">{t.c1_title}</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4 space-y-3">
                    <p className="font-body text-sm text-white">{t.c1_q}</p>
                    <figure aria-label={t.fig12}>
                      <svg role="img" aria-label={t.fig12} viewBox="0 0 280 275" className="w-full max-w-xs mx-auto">
                        <line x1="35" y1="135" x2="240" y2="18"  stroke="#facc15" strokeWidth="1.6" />
                        <line x1="35" y1="135" x2="240" y2="257" stroke="#facc15" strokeWidth="1.6" />
                        <line x1="35" y1="135" x2="149" y2="136" stroke="#facc15" strokeWidth="1.6" />
                        <line x1="115" y1="83"  x2="149" y2="136" stroke="#facc15" strokeWidth="1.6" />
                        <line x1="149" y1="136" x2="120" y2="183" stroke="#facc15" strokeWidth="1.6" />
                        <line x1="240" y1="18"  x2="149" y2="136" stroke="#facc15" strokeWidth="1.6" />
                        <line x1="240" y1="257" x2="149" y2="136" stroke="#facc15" strokeWidth="1.6" />
                        <polyline points="121,80 125,86 119,89" fill="none" stroke="#facc15" strokeWidth="1.4" strokeLinejoin="miter" />
                        <polyline points="126,187 130,181 124,177" fill="none" stroke="#facc15" strokeWidth="1.4" strokeLinejoin="miter" />
                        <circle cx="35"  cy="135" r="3" fill="#facc15" />
                        <circle cx="115" cy="83"  r="3" fill="#facc15" />
                        <circle cx="149" cy="136" r="3" fill="#facc15" />
                        <circle cx="120" cy="183" r="3" fill="#facc15" />
                        <circle cx="240" cy="18"  r="3" fill="#facc15" />
                        <circle cx="240" cy="257" r="3" fill="#facc15" />
                        <text x="16"  y="140" fontSize="13" fill="#ffffff" fontWeight="bold" fontFamily="serif">P</text>
                        <text x="108" y="74"  fontSize="13" fill="#ffffff" fontWeight="bold" fontFamily="serif">T</text>
                        <text x="153" y="132" fontSize="13" fill="#ffffff" fontWeight="bold" fontFamily="serif">U</text>
                        <text x="112" y="200" fontSize="13" fill="#ffffff" fontWeight="bold" fontFamily="serif">S</text>
                        <text x="245" y="22"  fontSize="13" fill="#ffffff" fontWeight="bold" fontFamily="serif">R</text>
                        <text x="245" y="263" fontSize="13" fill="#ffffff" fontWeight="bold" fontFamily="serif">Q</text>
                      </svg>
                      <figcaption className="text-center text-xs text-white/50 italic mt-2 font-body">{t.fig12}</figcaption>
                    </figure>
                    <p className="font-body text-sm text-white">{t.c1_q2}</p>
                    <div className="grid grid-cols-2 gap-2 font-body text-sm text-white/90">
                      <p>A. &nbsp;8</p><p>C. &nbsp;4</p>
                      <p>B. &nbsp;6</p><p>D. &nbsp;3</p>
                    </div>
                  </div>
                  <div className="bg-green-500/5 border border-green-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-green-400 mb-3">{t.c1_discuss_title}</p>
                    <div className="space-y-2 font-body text-sm text-white/80">
                      <p>{t.c1_discuss_intro}</p>
                      <div className="bg-slate-900/50 rounded p-3 space-y-1">
                        <p>① <InlineMath math="\triangle PTU" /> — {t.c1_t1} (<InlineMath math="\angle PTU = 90°" />)</p>
                        <p>② <InlineMath math="\triangle PSU" /> — {t.c1_t2} (<InlineMath math="\angle PSU = 90°" />)</p>
                        <p>③ <InlineMath math="\triangle TUS" /> — {t.c1_t3}</p>
                      </div>
                      <p>{t.c1_discuss_p}</p>
                      <p><strong className="text-green-300">{t.c1_answer}</strong></p>
                    </div>
                  </div>
                </div>

                {/* SEDANG */}
                <div className="border-l-4 border-yellow-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-yellow-500/20 text-yellow-400 text-xs font-bold px-2 py-1 rounded">{t.badge_sedang}</span>
                    <span className="font-body font-semibold text-white">{t.c2_title}</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4 space-y-3">
                    <p className="font-body text-sm text-white">
                      {t.c2_q} <InlineMath math="BC = CD" />. <InlineMath math="\triangle CDA \cong \triangle CBE" /> {t.c2_q2}
                    </p>
                    <figure aria-label={t.fig13}>
                      <svg role="img" aria-label={t.fig13} viewBox="0 0 260 250" className="w-full max-w-xs mx-auto">
                        <line x1="20"  y1="220" x2="220" y2="220" stroke="#facc15" strokeWidth="1.6" />
                        <line x1="120" y1="20"  x2="120" y2="220" stroke="#facc15" strokeWidth="1.6" />
                        <line x1="120" y1="20"  x2="220" y2="220" stroke="#facc15" strokeWidth="1.6" />
                        <line x1="20"  y1="220" x2="180" y2="140" stroke="#facc15" strokeWidth="1.6" />
                        <polyline points="120,212 112,212 112,220" fill="none" stroke="#facc15" strokeWidth="1.4" strokeLinejoin="miter" />
                        <polyline points="183,146 177,149 174,143" fill="none" stroke="#facc15" strokeWidth="1.4" strokeLinejoin="miter" />
                        <circle cx="20"  cy="220" r="3" fill="#facc15" />
                        <circle cx="120" cy="220" r="3" fill="#facc15" />
                        <circle cx="220" cy="220" r="3" fill="#facc15" />
                        <circle cx="120" cy="20"  r="3" fill="#facc15" />
                        <circle cx="180" cy="140" r="3" fill="#facc15" />
                        <circle cx="120" cy="170" r="3" fill="#facc15" />
                        <text x="10"  y="238" fontSize="13" fill="#ffffff" fontWeight="bold" fontFamily="serif">A</text>
                        <text x="114" y="238" fontSize="13" fill="#ffffff" fontWeight="bold" fontFamily="serif">B</text>
                        <text x="224" y="238" fontSize="13" fill="#ffffff" fontWeight="bold" fontFamily="serif">C</text>
                        <text x="124" y="16"  fontSize="13" fill="#ffffff" fontWeight="bold" fontFamily="serif">E</text>
                        <text x="185" y="137" fontSize="13" fill="#ffffff" fontWeight="bold" fontFamily="serif">D</text>
                        <text x="124" y="168" fontSize="13" fill="#ffffff" fontWeight="bold" fontFamily="serif">F</text>
                      </svg>
                      <figcaption className="text-center text-xs text-white/50 italic mt-2 font-body">{t.fig13}</figcaption>
                    </figure>
                    <div className="grid grid-cols-2 gap-2 font-body text-sm text-white/90">
                      <p>{t.c2_opt_a}</p><p>{t.c2_opt_c}</p>
                      <p>{t.c2_opt_b}</p><p>{t.c2_opt_d}</p>
                    </div>
                  </div>
                  <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-yellow-400 mb-3">{t.c2_discuss_title}</p>
                    <div className="space-y-2 font-body text-sm text-white/80">
                      <p>{t.c2_discuss_intro} <InlineMath math="\triangle CDA" /> {t.c2_discuss_introb} <InlineMath math="\triangle CBE" />:</p>
                      <div className="bg-slate-900/50 rounded p-3 space-y-1">
                        <p>① <InlineMath math="\angle DCA = \angle BCE" /> {t.c2_el1}</p>
                        <p>② <InlineMath math="CD = CB" /> ({t.c2_el2} <InlineMath math="BC = CD" />) {t.c2_el2b}</p>
                        <p>③ <InlineMath math="\angle CDA = \angle CBE = 90°" /> {t.c2_el3}</p>
                      </div>
                      <p>{t.c2_discuss_p} <strong className="text-yellow-300">{t.c2_discuss_pb}</strong></p>
                      <p><strong className="text-yellow-300">{t.c2_answer}</strong></p>
                    </div>
                  </div>
                </div>

                {/* SEDANG 2 */}
                <div className="border-l-4 border-orange-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-orange-500/20 text-orange-400 text-xs font-bold px-2 py-1 rounded">{t.badge_sedang}</span>
                    <span className="font-body font-semibold text-white">{t.c3_title}</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4 space-y-3">
                    <p className="font-body text-sm text-white">
                      {t.c3_q} <InlineMath math="\triangle ABC \cong \triangle PQR" />, {t.c3_q2} <InlineMath math="m" /> {t.c3_q3}
                    </p>
                    <figure aria-label={t.fig14}>
                      <svg role="img" aria-label={t.fig14} viewBox="0 0 270 195" className="w-full max-w-sm mx-auto">
                        <polygon points="20,165 120,165 55,25" fill="none" stroke="#facc15" strokeWidth="1.6" strokeLinejoin="round" />
                        <text x="12" y="103" fontSize="11" fill="#ffffff" fontFamily="serif" fontStyle="italic"
                          textAnchor="middle" transform="rotate(-57,12,103)">12 – m</text>
                        <path d="M 32,165 A 12,12 0 0,0 26,154" fill="none" stroke="#facc15" strokeWidth="1" />
                        <text x="33" y="158" fontSize="10" fill="#ffffff" fontFamily="serif">60°</text>
                        <path d="M 108,165 A 12,12 0 0,1 113,153" fill="none" stroke="#facc15" strokeWidth="1" />
                        <text x="85" y="158" fontSize="10" fill="#ffffff" fontFamily="serif">70°</text>
                        <text x="8"   y="180" fontSize="13" fill="#ffffff" fontWeight="bold" fontFamily="serif">A</text>
                        <text x="118" y="180" fontSize="13" fill="#ffffff" fontWeight="bold" fontFamily="serif">B</text>
                        <text x="48"  y="18"  fontSize="13" fill="#ffffff" fontWeight="bold" fontFamily="serif">C</text>
                        <polygon points="148,165 242,165 196,30" fill="none" stroke="#facc15" strokeWidth="1.6" strokeLinejoin="round" />
                        <text x="163" y="105" fontSize="12" fill="#ffffff" fontFamily="serif" fontStyle="italic" textAnchor="middle">5</text>
                        <path d="M 160,165 A 12,12 0 0,0 154,154" fill="none" stroke="#facc15" strokeWidth="1" />
                        <text x="161" y="158" fontSize="10" fill="#ffffff" fontFamily="serif">60°</text>
                        <path d="M 188,42 A 12,12 0 0,1 204,42" fill="none" stroke="#facc15" strokeWidth="1" />
                        <text x="183" y="55"  fontSize="10" fill="#ffffff" fontFamily="serif">50°</text>
                        <text x="136" y="180" fontSize="13" fill="#ffffff" fontWeight="bold" fontFamily="serif">P</text>
                        <text x="240" y="180" fontSize="13" fill="#ffffff" fontWeight="bold" fontFamily="serif">Q</text>
                        <text x="193" y="22"  fontSize="13" fill="#ffffff" fontWeight="bold" fontFamily="serif">R</text>
                      </svg>
                      <figcaption className="text-center text-xs text-white/50 italic mt-2 font-body">{t.fig14}</figcaption>
                    </figure>
                    <div className="grid grid-cols-2 gap-2 font-body text-sm text-white/90">
                      <p>A. &nbsp;4</p><p>C. &nbsp;6</p>
                      <p>B. &nbsp;5</p><p>D. &nbsp;7</p>
                    </div>
                  </div>
                  <div className="bg-orange-500/5 border border-orange-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-orange-400 mb-3">{t.c3_discuss_title}</p>
                    <div className="space-y-2 font-body text-sm text-white/80">
                      <p>{t.c3_discuss_intro} <InlineMath math="\triangle ABC \cong \triangle PQR" />{t.c3_discuss_introb}</p>
                      <div className="bg-slate-900/50 rounded p-3 space-y-1">
                        <p><InlineMath math="A \leftrightarrow P,\quad B \leftrightarrow Q,\quad C \leftrightarrow R" /></p>
                        <p>{t.c3_el1}</p>
                        <p><InlineMath math="AC = PR \Rightarrow 12 - m = 5" /></p>
                        <p><InlineMath math="m = 12 - 5 = 7" /></p>
                      </div>
                      <p><strong className="text-orange-300">{t.c3_answer}</strong></p>
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>

          {/* ── RANGKUMAN, TIPS & TRIK, KESIMPULAN ── */}
          <div className="space-y-4">

            {/* Rangkuman */}
            <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 border border-purple-500/30 rounded-xl p-5 space-y-4">
              <p className="font-body text-base font-bold text-purple-300">{t.rang_title}</p>
              <div className="overflow-x-auto">
                <table className="w-full font-body text-xs text-white/80">
                  <thead>
                    <tr className="border-b border-purple-500/30">
                      <th className="text-left py-2 pr-3 text-purple-300">{t.rang_h1}</th>
                      <th className="text-left py-2 pr-3 text-purple-300">{t.rang_h2}</th>
                      <th className="text-left py-2 text-purple-300">{t.rang_h3}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700">
                    <tr><td className="py-2 pr-3 text-blue-300 font-semibold">{t.rang_r1n}</td><td className="py-2 pr-3">{t.rang_r1v}</td><td className="py-2 text-yellow-300">{t.rang_r1e}</td></tr>
                    <tr><td className="py-2 pr-3 text-green-300 font-semibold">{t.rang_r2n}</td><td className="py-2 pr-3">{t.rang_r2v}</td><td className="py-2 text-yellow-300">{t.rang_r2e}</td></tr>
                    <tr><td className="py-2 pr-3 text-cyan-300 font-semibold">{t.rang_r3n}</td><td className="py-2 pr-3">{t.rang_r3v}</td><td className="py-2 text-yellow-300">{t.rang_r3e}</td></tr>
                    <tr><td className="py-2 pr-3 text-pink-300 font-semibold">{t.rang_r4n}</td><td className="py-2 pr-3">{t.rang_r4v}</td><td className="py-2 text-yellow-300">{t.rang_r4e}</td></tr>
                    <tr><td className="py-2 pr-3 text-orange-300 font-semibold">{t.rang_r5n}</td><td className="py-2 pr-3">{t.rang_r5v}</td><td className="py-2 text-yellow-300">{t.rang_r5e}</td></tr>
                    <tr><td className="py-2 pr-3 text-red-300 font-semibold">{t.rang_r6n}</td><td className="py-2 pr-3">{t.rang_r6v}</td><td className="py-2 text-yellow-300">{t.rang_r6e}</td></tr>
                  </tbody>
                </table>
              </div>
              <div className="bg-slate-900/60 rounded-lg p-3 space-y-1 font-body text-xs text-white/75">
                <p>📌 <strong className="text-purple-300">{t.rang_note1}</strong> {t.rang_note1b}</p>
                <p>📌 <strong className="text-purple-300">{t.rang_note2}</strong> <InlineMath math="\triangle ABC \cong \triangle PQR" /> {t.rang_note2b}</p>
                <p>📌 <strong className="text-purple-300">{t.rang_note3}</strong> {t.rang_note3b}</p>
              </div>
            </div>

            {/* Tips & Trik */}
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-5 space-y-3">
              <p className="font-body text-base font-bold text-amber-300">{t.tips_title}</p>
              <div className="space-y-3 font-body text-sm text-white/80">
                <div className="flex gap-3">
                  <span className="text-amber-400 font-bold shrink-0">①</span>
                  <p><strong className="text-amber-300">{t.tips_1t}</strong> {t.tips_1b}</p>
                </div>
                <div className="flex gap-3">
                  <span className="text-amber-400 font-bold shrink-0">②</span>
                  <div>
                    <p><strong className="text-amber-300">{t.tips_2t}</strong> {t.tips_2b} <InlineMath math="\triangle ABC \cong \triangle PQR" />{t.tips_2bb}</p>
                    <div className="bg-slate-900/50 rounded p-2 mt-1 text-xs font-mono text-center">
                      <p>A ↔ P &nbsp;|&nbsp; B ↔ Q &nbsp;|&nbsp; C ↔ R</p>
                      <p className="text-white/50 mt-1">AB=PQ &nbsp;|&nbsp; BC=QR &nbsp;|&nbsp; AC=PR</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-amber-400 font-bold shrink-0">③</span>
                  <p><strong className="text-amber-300">{t.tips_3t}</strong> {t.tips_3b}</p>
                </div>
                <div className="flex gap-3">
                  <span className="text-amber-400 font-bold shrink-0">④</span>
                  <p><strong className="text-amber-300">{t.tips_4t}</strong> {t.tips_4b} <InlineMath math="AB = PQ" />{t.tips_4bb}</p>
                </div>
              </div>
            </div>

            {/* Kesimpulan */}
            <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-5 space-y-3">
              <p className="font-body text-base font-bold text-green-300">{t.conc_title}</p>
              <div className="space-y-2 font-body text-sm text-white/80">
                <p>{t.conc_p1} <strong className="text-yellow-300">{t.conc_p1k}</strong> {t.conc_p1b}</p>
                <div className="bg-slate-900/60 rounded-lg p-3 space-y-1">
                  <p>{t.conc_l1} <strong className="text-cyan-300">{t.conc_l1k}</strong> {t.conc_l1b}</p>
                  <p>{t.conc_l2} <strong className="text-purple-300">{t.conc_l2k}</strong> {t.conc_l2b}</p>
                  <p>{t.conc_l3} <strong className="text-green-300">{t.conc_l3k}</strong></p>
                  <p>{t.conc_l4} <InlineMath math="k = 1" /></p>
                </div>
                <p className="text-xs text-white/55 italic">{t.conc_note}</p>
              </div>
            </div>

          </div>

        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => { playPopSound(); navigate("/buku-animasi-matematika/kesebangunan-kekongruenan"); }}
            className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer font-body"
          >
            {t.back}
          </button>
        </div>
      </div>
    </div>
  );
};

export default KekongruenBangunDatarPage;
