import { pickLang } from "@/lib/pickLang";
import React, { useState } from "react";
import { BookOpen, ChevronDown, ChevronUp, Lightbulb, Shuffle } from "lucide-react";
import { playPopSound } from "@/hooks/useAudio";
import "katex/dist/katex.min.css";
import { InlineMath, BlockMath } from "react-katex";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Language } from "@/contexts/LanguageContext";

/* ─────────────────────────────────────────────────────────────
   TRANSLATIONS
───────────────────────────────────────────────────────────── */


const kali: Record<Language, string> = { id: "\\,\\mathrm{kali}", en: "\\,\\mathrm{times}", ja: "\\,\\mathrm{回}",
  "ms-MY": "\\,\\mathrm{kali}",
  "zh-CN": "\\,\\text{次}",
  "ru": "\\,\\mathrm{раз}", };


const sectionTitles = {
  id: {
        konsep1: "📘 Rumus & Sifat Komplemen Kejadian",
        rangkuman: "📋 Rangkuman",
  },
  en: {
        konsep1: "📘 Formula & Properties of the Complement",
        rangkuman: "📋 Summary",
  },
  ja: {
        konsep1: "📘 余事象の公式と性質",
        rangkuman: "📋 まとめ",
  },
  "ms-MY": {
        konsep1: "📘 Rumus & Sifat Pelengkap",
        rangkuman: "📋 Rumusan",
  },
  "zh-CN": {
        konsep1: "📘 对立事件的公式与性质",
        rangkuman: "📋 小结",
  },
  "ru": {
        konsep1: "📘 Формула и свойства противоположного события",
        rangkuman: "📋 Итоги",
  },
} as const;

const introTrans = {
  id: {
        diagramLabel: "🌐 Diagram Ruang Sampel",
    kejadianA: "Kejadian A",
    komplemenLabel: "Komplemen",
    ruangSampelLabel: "S (Ruang Sampel)",
    diagramFooter: "A dan A' saling melengkapi — bersama-sama memenuhi seluruh ruang sampel S",
    cards: [
      { term: "Kejadian A", icon: "🎯", desc: "Kejadian yang kita definisikan, misalnya 'muncul bilangan genap' saat melempar dadu.", color: "bg-cyan-900/40 border-cyan-500/40 text-cyan-300" },
      { term: "Komplemen A (A')", icon: "🔄", desc: "Semua kejadian dalam ruang sampel yang tidak termasuk dalam kejadian A.", color: "bg-red-900/40 border-red-500/40 text-red-300" },
      { term: "A ∪ A' = S", icon: "🌐", desc: "Gabungan A dan komplemen A selalu sama dengan ruang sampel S — tidak ada yang terlewat.", color: "bg-violet-900/40 border-violet-500/40 text-violet-300" },
      { term: "A ∩ A' = ∅", icon: "🚫", desc: "Irisan A dan komplemen A selalu kosong — tidak ada anggota yang sekaligus ada di A dan A'.", color: "bg-orange-900/40 border-orange-500/40 text-orange-300" },
    ],
    tipsTitle: "Tips:",
    tipsText: "Komplemen sering lebih mudah dihitung daripada kejadian aslinya! Jika menghitung P(A) langsung terasa rumit, coba hitung P(A') dulu, lalu gunakan rumus P(A) = 1 − P(A').",
  },
  en: {
        diagramLabel: "🌐 Sample Space Diagram",
    kejadianA: "Event A",
    komplemenLabel: "Complement",
    ruangSampelLabel: "S (Sample Space)",
    diagramFooter: "A and A' complement each other — together they cover the entire sample space S",
    cards: [
      { term: "Event A", icon: "🎯", desc: "The event we define, e.g. 'an even number appears' when rolling a die.", color: "bg-cyan-900/40 border-cyan-500/40 text-cyan-300" },
      { term: "Complement of A (A')", icon: "🔄", desc: "All outcomes in the sample space that are not included in event A.", color: "bg-red-900/40 border-red-500/40 text-red-300" },
      { term: "A ∪ A' = S", icon: "🌐", desc: "The union of A and its complement always equals the sample space S — nothing is left out.", color: "bg-violet-900/40 border-violet-500/40 text-violet-300" },
      { term: "A ∩ A' = ∅", icon: "🚫", desc: "The intersection of A and its complement is always empty — no outcome belongs to both A and A' at once.", color: "bg-orange-900/40 border-orange-500/40 text-orange-300" },
    ],
    tipsTitle: "Tip:",
    tipsText: "The complement is often easier to calculate than the original event! If finding P(A) directly feels complicated, try finding P(A') first, then use the formula P(A) = 1 − P(A').",
  },
  ja: {
        diagramLabel: "🌐 標本空間の図",
    kejadianA: "事象A",
    komplemenLabel: "余事象",
    ruangSampelLabel: "S（標本空間）",
    diagramFooter: "AとA'は互いを補い合い、合わせて標本空間Sの全体を満たす",
    cards: [
      { term: "事象A", icon: "🎯", desc: "私たちが定義する事象。例：サイコロを投げて「偶数の目が出る」。", color: "bg-cyan-900/40 border-cyan-500/40 text-cyan-300" },
      { term: "Aの余事象（A'）", icon: "🔄", desc: "標本空間の中で、事象Aに含まれないすべての事象。", color: "bg-red-900/40 border-red-500/40 text-red-300" },
      { term: "A ∪ A' = S", icon: "🌐", desc: "Aとその余事象の和集合は常に標本空間Sに等しい — 漏れがない。", color: "bg-violet-900/40 border-violet-500/40 text-violet-300" },
      { term: "A ∩ A' = ∅", icon: "🚫", desc: "Aとその余事象の積集合は常に空集合 — AとA'の両方に属する要素はない。", color: "bg-orange-900/40 border-orange-500/40 text-orange-300" },
    ],
    tipsTitle: "ヒント：",
    tipsText: "余事象は元の事象より計算が簡単な場合が多い！P(A)を直接求めるのが複雑に感じるなら、先にP(A')を求めて、公式P(A) = 1 − P(A')を使うとよい。",
  },
  "ms-MY": {
        diagramLabel: "🌐 Gambar Rajah Ruang Sampel",
    kejadianA: "Peristiwa A",
    komplemenLabel: "Pelengkap",
    ruangSampelLabel: "S (Ruang Sampel)",
    diagramFooter: "A dan A' saling melengkapi — bersama-sama kedua-duanya meliputi seluruh ruang sampel S",
    cards: [
      { term: "Peristiwa A", icon: "🎯", desc: "Peristiwa yang kita takrifkan, cth. 'nombor genap muncul' apabila menggolek dadu.", color: "bg-cyan-900/40 border-cyan-500/40 text-cyan-300" },
      { term: "Pelengkap A (A')", icon: "🔄", desc: "Semua kesudahan dalam ruang sampel yang tidak termasuk dalam peristiwa A.", color: "bg-red-900/40 border-red-500/40 text-red-300" },
      { term: "A ∪ A' = S", icon: "🌐", desc: "Kesatuan A dengan pelengkapnya sentiasa sama dengan ruang sampel S — tiada yang tertinggal.", color: "bg-violet-900/40 border-violet-500/40 text-violet-300" },
      { term: "A ∩ A' = ∅", icon: "🚫", desc: "Persilangan A dengan pelengkapnya sentiasa kosong — tiada kesudahan yang menjadi ahli A dan A' pada masa yang sama.", color: "bg-orange-900/40 border-orange-500/40 text-orange-300" },
    ],
    tipsTitle: "Tip:",
    tipsText: "Pelengkap sering lebih mudah dikira daripada peristiwa asal! Jika mencari P(A) secara langsung terasa rumit, cuba cari P(A') dahulu, kemudian gunakan rumus P(A) = 1 − P(A').",
  },
  "zh-CN": {
        diagramLabel: "🌐 样本空间示意图",
    kejadianA: "事件 A",
    komplemenLabel: "对立事件",
    ruangSampelLabel: "S(样本空间)",
    diagramFooter: "A 与 A' 互为对立——合起来涵盖整个样本空间 S",
    cards: [
      { term: "事件 A", icon: "🎯", desc: "我们所定义的事件,例如掷骰子时&quot;出现偶数&quot;。", color: "bg-cyan-900/40 border-cyan-500/40 text-cyan-300" },
      { term: "A 的对立事件 (A')", icon: "🔄", desc: "样本空间中所有不包含在事件 A 内的结果。", color: "bg-red-900/40 border-red-500/40 text-red-300" },
      { term: "A ∪ A' = S", icon: "🌐", desc: "A 与它的对立事件的并集总是等于样本空间 S——不会遗漏任何结果。", color: "bg-violet-900/40 border-violet-500/40 text-violet-300" },
      { term: "A ∩ A' = ∅", icon: "🚫", desc: "A 与它的对立事件的交集总是空集——没有任何结果同时属于 A 和 A'。", color: "bg-orange-900/40 border-orange-500/40 text-orange-300" },
    ],
    tipsTitle: "Tip:",
    tipsText: "对立事件往往比原事件更容易计算!如果直接求 P(A) 感觉复杂,可以先求 P(A'),再用公式 P(A) = 1 − P(A')。",
  },
  "ru": {
        diagramLabel: "🌐 Диаграмма пространства элементарных исходов",
    kejadianA: "Событие A",
    komplemenLabel: "Противоположное",
    ruangSampelLabel: "S (пространство элементарных исходов)",
    diagramFooter: "A и A' дополняют друг друга — вместе они покрывают всё пространство элементарных исходов S",
    cards: [
      { term: "Событие A", icon: "🎯", desc: "Событие, которое мы задаём, например «выпало чётное число» при бросании кубика.", color: "bg-cyan-900/40 border-cyan-500/40 text-cyan-300" },
      { term: "Противоположное событию A (A')", icon: "🔄", desc: "Все исходы пространства элементарных исходов, не входящие в событие A.", color: "bg-red-900/40 border-red-500/40 text-red-300" },
      { term: "A ∪ A' = S", icon: "🌐", desc: "Объединение A и противоположного ему события всегда равно пространству элементарных исходов S — ничего не упущено.", color: "bg-violet-900/40 border-violet-500/40 text-violet-300" },
      { term: "A ∩ A' = ∅", icon: "🚫", desc: "Пересечение A и противоположного ему события всегда пусто — ни один исход не принадлежит одновременно и A, и A'.", color: "bg-orange-900/40 border-orange-500/40 text-orange-300" },
    ],
    tipsTitle: "Tip:",
    tipsText: "Противоположное событие часто проще вычислить, чем исходное! Если найти P(A) напрямую сложно, сначала найдите P(A'), а затем используйте формулу P(A) = 1 − P(A').",
  },
} as const;

const konsepTrans = {
  id: {
    ringkasanLabel: "🎯 Ringkasan Intisari",
    ringkasanText: "Jumlah peluang suatu kejadian dan komplemennya selalu sama dengan 1. Ini karena kejadian A dan komplemen A' bersama-sama mencakup seluruh ruang sampel S.",
    rumusLabel: "📐 Rumus Komplemen",
    rumusFooter: "Ketiga bentuk ini setara — gunakan yang paling sesuai dengan soal!",
    hubunganLabel: "🔗 Hubungan n(A) dan n(A')",
    hubunganFooter: "Ini berguna untuk menghitung banyak anggota komplemen tanpa perlu mendaftar satu per satu!",
    ilustrasi: "🎲 Ilustrasi: Dadu & Komplemen",
    thKejadianA: "Kejadian A",
    thKomplemenA: "Komplemen A'",
    tableRows: [
      ["Muncul bilangan genap {2,4,6}", "3/6 = 1/2", "Muncul bilangan ganjil {1,3,5}", "1/2"],
      ["Muncul bilangan prima {2,3,5}", "3/6 = 1/2", "Muncul bukan prima {1,4,6}", "1/2"],
      ["Muncul angka > 4 {5,6}", "2/6 = 1/3", "Muncul angka ≤ 4 {1,2,3,4}", "2/3"],
      ["Muncul angka 6 {6}", "1/6", "Muncul bukan 6 {1,2,3,4,5}", "5/6"],
    ],
    tableFooter: "Perhatikan: setiap baris, P(A) + P(A') = 1 ✓",
  },
  en: {
    ringkasanLabel: "🎯 Key Summary",
    ringkasanText: "The sum of the probability of an event and its complement always equals 1. This is because event A and its complement A' together cover the entire sample space S.",
    rumusLabel: "📐 Complement Formula",
    rumusFooter: "These three forms are equivalent — use whichever suits the problem best!",
    hubunganLabel: "🔗 Relationship Between n(A) and n(A')",
    hubunganFooter: "This is useful for counting the members of the complement without listing them one by one!",
    ilustrasi: "🎲 Illustration: A Die & Its Complement",
    thKejadianA: "Event A",
    thKomplemenA: "Complement A'",
    tableRows: [
      ["An even number appears {2,4,6}", "3/6 = 1/2", "An odd number appears {1,3,5}", "1/2"],
      ["A prime number appears {2,3,5}", "3/6 = 1/2", "A non-prime appears {1,4,6}", "1/2"],
      ["A number > 4 appears {5,6}", "2/6 = 1/3", "A number ≤ 4 appears {1,2,3,4}", "2/3"],
      ["The number 6 appears {6}", "1/6", "A number other than 6 appears {1,2,3,4,5}", "5/6"],
    ],
    tableFooter: "Notice: in every row, P(A) + P(A') = 1 ✓",
  },
  ja: {
    ringkasanLabel: "🎯 要点まとめ",
    ringkasanText: "ある事象の確率とその余事象の確率の合計は常に1になる。これは、事象Aとその余事象A'が合わせて標本空間S全体をカバーするからである。",
    rumusLabel: "📐 余事象の公式",
    rumusFooter: "この3つの形はすべて同じことを表す — 問題に合わせて使いやすいものを選ぼう！",
    hubunganLabel: "🔗 n(A)とn(A')の関係",
    hubunganFooter: "これは、余事象の要素を1つずつ数えなくても、その個数を求めるのに役立つ！",
    ilustrasi: "🎲 例：サイコロとその余事象",
    thKejadianA: "事象A",
    thKomplemenA: "余事象A'",
    tableRows: [
      ["偶数の目が出る {2,4,6}", "3/6 = 1/2", "奇数の目が出る {1,3,5}", "1/2"],
      ["素数の目が出る {2,3,5}", "3/6 = 1/2", "素数以外の目が出る {1,4,6}", "1/2"],
      ["4より大きい目が出る {5,6}", "2/6 = 1/3", "4以下の目が出る {1,2,3,4}", "2/3"],
      ["6の目が出る {6}", "1/6", "6以外の目が出る {1,2,3,4,5}", "5/6"],
    ],
    tableFooter: "注目：どの行も、P(A) + P(A') = 1 ✓",
  },
  "ms-MY": {
    ringkasanLabel: "🎯 Ringkasan Utama",
    ringkasanText: "Hasil tambah kebarangkalian suatu peristiwa dengan pelengkapnya sentiasa sama dengan 1. Hal ini kerana peristiwa A dan pelengkapnya A' bersama-sama meliputi seluruh ruang sampel S.",
    rumusLabel: "📐 Rumus Pelengkap",
    rumusFooter: "Ketiga-tiga bentuk ini setara — gunakan yang paling sesuai dengan soalan!",
    hubunganLabel: "🔗 Hubungan antara n(A) dengan n(A')",
    hubunganFooter: "Ini berguna untuk mengira bilangan ahli pelengkap tanpa menyenaraikannya satu demi satu!",
    ilustrasi: "🎲 Ilustrasi: Dadu & Pelengkapnya",
    thKejadianA: "Peristiwa A",
    thKomplemenA: "Pelengkap A'",
    tableRows: [
      ["Nombor genap muncul {2,4,6}", "3/6 = 1/2", "Nombor ganjil muncul {1,3,5}", "1/2"],
      ["Nombor perdana muncul {2,3,5}", "3/6 = 1/2", "Nombor bukan perdana muncul {1,4,6}", "1/2"],
      ["Nombor > 4 muncul {5,6}", "2/6 = 1/3", "Nombor ≤ 4 muncul {1,2,3,4}", "2/3"],
      ["Nombor 6 muncul {6}", "1/6", "Nombor selain 6 muncul {1,2,3,4,5}", "5/6"],
    ],
    tableFooter: "Perhatikan: dalam setiap baris, P(A) + P(A') = 1 ✓",
  },
  "zh-CN": {
    ringkasanLabel: "🎯 重点总结",
    ringkasanText: "一个事件的概率与其对立事件的概率之和总是等于 1。这是因为事件 A 与对立事件 A' 合起来涵盖整个样本空间 S。",
    rumusLabel: "📐 对立事件公式",
    rumusFooter: "这三种形式是等价的——选择最适合题目的一种即可!",
    hubunganLabel: "🔗 n(A) 与 n(A') 的关系",
    hubunganFooter: "这有助于不必逐个列举就能数出对立事件中的元素个数!",
    ilustrasi: "🎲 示意:骰子及其对立事件",
    thKejadianA: "事件 A",
    thKomplemenA: "对立事件 A'",
    tableRows: [
      ["出现偶数 {2,4,6}", "3/6 = 1/2", "出现奇数 {1,3,5}", "1/2"],
      ["出现质数 {2,3,5}", "3/6 = 1/2", "出现非质数 {1,4,6}", "1/2"],
      ["出现大于4的数 {5,6}", "2/6 = 1/3", "出现不大于4的数 {1,2,3,4}", "2/3"],
      ["出现6点 {6}", "1/6", "出现6以外的点数 {1,2,3,4,5}", "5/6"],
    ],
    tableFooter: "注意:每一行都有 P(A) + P(A') = 1 ✓",
  },
  "ru": {
    ringkasanLabel: "🎯 Главное",
    ringkasanText: "Сумма вероятности события и вероятности противоположного ему события всегда равна 1. Это потому, что событие A и противоположное ему A' вместе покрывают всё пространство элементарных исходов S.",
    rumusLabel: "📐 Формула противоположного события",
    rumusFooter: "Эти три записи равносильны — используйте ту, которая удобнее для задачи!",
    hubunganLabel: "🔗 Связь между n(A) и n(A')",
    hubunganFooter: "Это удобно, чтобы посчитать число элементов противоположного события, не перечисляя их по одному!",
    ilustrasi: "🎲 Иллюстрация: кубик и противоположные события",
    thKejadianA: "Событие A",
    thKomplemenA: "Противоположное событие A'",
    tableRows: [
      ["Выпало чётное число {2,4,6}", "3/6 = 1/2", "Выпало нечётное число {1,3,5}", "1/2"],
      ["Выпало простое число {2,3,5}", "3/6 = 1/2", "Выпало непростое число {1,4,6}", "1/2"],
      ["Выпало число > 4 {5,6}", "2/6 = 1/3", "Выпало число ≤ 4 {1,2,3,4}", "2/3"],
      ["Выпало число 6 {6}", "1/6", "Выпало число, отличное от 6 {1,2,3,4,5}", "5/6"],
    ],
    tableFooter: "Обратите внимание: в каждой строке P(A) + P(A') = 1 ✓",
  },
} as const;


const rangkumanPoinTrans = {
  id: [
    { poin: "Komplemen A (ditulis A') adalah semua kejadian dalam S yang bukan anggota A.", icon: "🔄" },
    { poin: "Rumus utama: P(A') = 1 − P(A), atau P(A) + P(A') = 1.", icon: "📐" },
    { poin: "n(A') = n(S) − n(A) — menghitung banyak anggota komplemen.", icon: "🔢" },
    { poin: "A ∪ A' = S dan A ∩ A' = ∅ — A dan A' saling lepas dan melengkapi.", icon: "🌐" },
    { poin: "Gunakan strategi komplemen saat kejadian yang diminta lebih mudah dihitung dari kebalikannya.", icon: "💡" },
  ],
  en: [
    { poin: "The complement of A (written A') is every outcome in S that is not a member of A.", icon: "🔄" },
    { poin: "Main formula: P(A') = 1 − P(A), or P(A) + P(A') = 1.", icon: "📐" },
    { poin: "n(A') = n(S) − n(A) — for counting the members of the complement.", icon: "🔢" },
    { poin: "A ∪ A' = S and A ∩ A' = ∅ — A and A' are mutually exclusive and complementary.", icon: "🌐" },
    { poin: "Use the complement strategy when the requested event is easier to compute from its opposite.", icon: "💡" },
  ],
  ja: [
    { poin: "Aの余事象（A'と表す）は、Sの中でAに属さないすべての事象である。", icon: "🔄" },
    { poin: "基本公式：P(A') = 1 − P(A)、または P(A) + P(A') = 1。", icon: "📐" },
    { poin: "n(A') = n(S) − n(A) — 余事象の要素数を求める式。", icon: "🔢" },
    { poin: "A ∪ A' = S、A ∩ A' = ∅ — AとA'は排反であり、互いを補い合う。", icon: "🌐" },
    { poin: "求める事象がその反対から計算する方が簡単な場合は、余事象戦略を使う。", icon: "💡" },
  ],
  "ms-MY": [
    { poin: "Pelengkap A (ditulis A') ialah setiap kesudahan dalam S yang bukan ahli A.", icon: "🔄" },
    { poin: "Rumus utama: P(A') = 1 − P(A), atau P(A) + P(A') = 1.", icon: "📐" },
    { poin: "n(A') = n(S) − n(A) — untuk mengira bilangan ahli pelengkap.", icon: "🔢" },
    { poin: "A ∪ A' = S dan A ∩ A' = ∅ — A dan A' saling eksklusif dan saling melengkapi.", icon: "🌐" },
    { poin: "Gunakan strategi pelengkap apabila peristiwa yang diminta lebih mudah dikira daripada peristiwa bertentangannya.", icon: "💡" },
  ],
  "zh-CN": [
    { poin: "A 的对立事件(记作 A')是 S 中所有不属于 A 的结果。", icon: "🔄" },
    { poin: "主要公式:P(A') = 1 − P(A),或 P(A) + P(A') = 1。", icon: "📐" },
    { poin: "n(A') = n(S) − n(A)——用于数出对立事件中的元素个数。", icon: "🔢" },
    { poin: "A ∪ A' = S 且 A ∩ A' = ∅——A 与 A' 互斥且互补。", icon: "🌐" },
    { poin: "当所求事件从它的反面更容易计算时,就使用对立事件策略。", icon: "💡" },
  ],
  "ru": [
    { poin: "Противоположное событие к A (обозначается A') — это все исходы в S, которые не входят в A.", icon: "🔄" },
    { poin: "Основная формула: P(A') = 1 − P(A), или P(A) + P(A') = 1.", icon: "📐" },
    { poin: "n(A') = n(S) − n(A) — для подсчёта числа элементов противоположного события.", icon: "🔢" },
    { poin: "A ∪ A' = S и A ∩ A' = ∅ — A и A' несовместны и дополняют друг друга до всего пространства.", icon: "🌐" },
    { poin: "Применяйте стратегию противоположного события, когда нужное событие проще вычислить через противоположное.", icon: "💡" },
  ],
} as const;


const KomplementPage = () => {
  const { language } = useLanguage();
  const st = pickLang(sectionTitles, language);
  const it = pickLang(introTrans, language);
  const kt = pickLang(konsepTrans, language);
  const rt = pickLang(rangkumanPoinTrans, language);

  const [expandedSections, setExpandedSections] = useState<string[]>([
    "intro", "konsep1", "rangkuman",
  ]);

  const toggleSection = (section: string) => {
    playPopSound();
    setExpandedSections((prev) =>
      prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]
    );
  };

  const SectionHeader = ({
    id, icon, iconColor, title,
  }: { id: string; icon: React.ReactNode; iconColor?: string; title: string }) => (
    <button
      onClick={() => toggleSection(id)}
      className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer"
    >
      <div className="flex items-center gap-3">
        <span className={iconColor}>{icon}</span>
        <span className="font-body font-semibold text-white">{title}</span>
      </div>
      {true
        ? <ChevronUp className="w-5 h-5 text-primary" />
        : <ChevronDown className="w-5 h-5 text-primary" />}
    </button>
  );


  return (
    <div className="relative w-full">
      <div className="relative z-10 mx-auto w-full max-w-3xl px-4 pb-4">
        <BookOpen className="w-10 h-10 text-primary mx-auto mb-3" />
        <div className="flex flex-col gap-4 animate-slide-up">

          {/* ── PENGANTAR ── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="intro" icon={<Lightbulb className="w-5 h-5" />} iconColor="text-yellow-400" title="" />
            {true && (
              <div className="px-5 pb-5 space-y-4">
                {/* Diagram Visual Komplemen */}
                <div className="bg-slate-800/60 border border-purple-500/20 rounded-xl p-4 space-y-3">
                  <p className="font-body text-xs font-bold text-purple-300 uppercase tracking-wide text-center">{it.diagramLabel}</p>
                  <div className="relative flex items-center justify-center">
                    <div className="w-64 h-32 rounded-xl border-2 border-purple-400/60 bg-purple-900/20 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute left-3 top-3 right-3 bottom-3 rounded-lg border-2 border-cyan-400/60 bg-cyan-900/30 flex items-center justify-center w-24 h-24">
                        <div className="text-center">
                          <p className="font-display text-lg font-bold text-cyan-300">A</p>
                          <p className="font-body text-xs text-cyan-200/70">{it.kejadianA}</p>
                        </div>
                      </div>
                      <div className="absolute right-6 top-1/2 -translate-y-1/2">
                        <div className="text-center">
                          <p className="font-display text-lg font-bold text-red-300">A'</p>
                          <p className="font-body text-xs text-red-200/70">{it.komplemenLabel}</p>
                        </div>
                      </div>
                      <div className="absolute top-1 left-1/2 -translate-x-1/2">
                        <p className="font-body text-xs text-purple-300 font-bold">{it.ruangSampelLabel}</p>
                      </div>
                    </div>
                  </div>
                  <p className="font-body text-xs text-center text-white/60">{it.diagramFooter}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {it.cards.map(({ term, icon, desc, color }) => (
                    <div key={term} className={`border ${color} rounded-xl p-3`}>
                      <p className="font-display text-sm font-bold mb-1">{icon} {term}</p>
                      <p className="font-body text-xs text-white/70 leading-relaxed">{desc}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3">
                  <p className="font-body text-sm text-yellow-200">
                    <strong>{it.tipsTitle}</strong> {it.tipsText}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* ── KONSEP & RUMUS ── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="konsep1" icon={<Shuffle className="w-5 h-5" />} iconColor="text-purple-400" title={st.konsep1} />
            {true && (
              <div className="px-5 pb-5 space-y-5">

                <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
                  <p className="font-body text-sm font-semibold text-purple-300 mb-2">{kt.ringkasanLabel}</p>
                  <p className="font-body text-sm text-white/80 leading-relaxed">
                    {kt.ringkasanText}
                  </p>
                </div>

                {/* Rumus Utama */}
                <div className="bg-slate-800/60 border border-purple-500/30 rounded-xl p-4 space-y-4">
                  <p className="font-body text-xs font-bold text-purple-300 uppercase tracking-wide">{kt.rumusLabel}</p>
                  <div className="space-y-2">
                    <div className="bg-purple-900/20 rounded-lg p-3">
                      <BlockMath math="P(A) + P(A') = 1" />
                    </div>
                    <div className="bg-cyan-900/20 rounded-lg p-3">
                      <BlockMath math="P(A') = 1 - P(A)" />
                    </div>
                    <div className="bg-green-900/20 rounded-lg p-3">
                      <BlockMath math="P(A) = 1 - P(A')" />
                    </div>
                  </div>
                  <p className="font-body text-xs text-white/60 text-center">{kt.rumusFooter}</p>
                </div>

                {/* Hubungan n(A) dan n(A') */}
                <div className="bg-slate-800/40 border border-white/10 rounded-xl p-4 space-y-3">
                  <p className="font-body text-sm font-bold text-white">{kt.hubunganLabel}</p>
                  <BlockMath math="n(A) + n(A') = n(S)" />
                  <BlockMath math="n(A') = n(S) - n(A)" />
                  <p className="font-body text-xs text-white/60 text-center">{kt.hubunganFooter}</p>
                </div>

                {/* Contoh Visual: Dadu */}
                <div className="space-y-3">
                  <p className="font-body text-sm font-bold text-white">{kt.ilustrasi}</p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs font-body border-collapse">
                      <thead>
                        <tr className="bg-purple-900/50">
                          <th className="border border-purple-500/30 px-3 py-2 text-purple-200 text-left">{kt.thKejadianA}</th>
                          <th className="border border-purple-500/30 px-3 py-2 text-purple-200 text-center"><InlineMath math="P(A)" /></th>
                          <th className="border border-purple-500/30 px-3 py-2 text-purple-200 text-left">{kt.thKomplemenA}</th>
                          <th className="border border-purple-500/30 px-3 py-2 text-purple-200 text-center"><InlineMath math="P(A')" /></th>
                        </tr>
                      </thead>
                      <tbody>
                        {kt.tableRows.map(([a, pa, ak, pak], i) => (
                          <tr key={i} className={i % 2 === 0 ? "bg-white/5" : ""}>
                            <td className="border border-white/10 px-3 py-2 text-cyan-200">{a}</td>
                            <td className="border border-white/10 px-3 py-2 text-center text-green-300">{pa}</td>
                            <td className="border border-white/10 px-3 py-2 text-red-200">{ak}</td>
                            <td className="border border-white/10 px-3 py-2 text-center text-orange-300">{pak}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="font-body text-xs text-center text-white/50">{kt.tableFooter}</p>
                </div>

              </div>
            )}
          </div>

          {/* ── RANGKUMAN ── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="rangkuman" icon={<BookOpen className="w-5 h-5" />} iconColor="text-primary" title={st.rangkuman} />
            {true && (
              <div className="px-5 pb-5 space-y-3">
                <div className="grid grid-cols-1 gap-2 font-body text-sm">
                  {rt.map(({ poin, icon }) => (
                    <div key={poin} className="flex items-start gap-3 bg-slate-800/40 border border-white/10 rounded-lg px-4 py-3">
                      <span className="text-lg shrink-0">{icon}</span>
                      <p className="text-white/80">{poin}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-3 mt-2">
                  <BlockMath math="P(A') = 1 - P(A) \quad \Leftrightarrow \quad P(A) + P(A') = 1" />
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default KomplementPage;
