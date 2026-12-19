import { pickLang } from "@/lib/pickLang";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { BookOpen, ChevronDown, ChevronUp, Lightbulb, Target, Shuffle } from "lucide-react";
import { playPopSound } from "@/hooks/useAudio";
import "katex/dist/katex.min.css";
import { InlineMath, BlockMath } from "react-katex";
import { RangkumanSection } from "@/components/RangkumanSection";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Language } from "@/contexts/LanguageContext";

/* ─────────────────────────────────────────────────────────────
   TRANSLATIONS
───────────────────────────────────────────────────────────── */

const levelLabels: Record<string, Record<Language, string>> = {
  MUDAH: { id: "MUDAH", en: "EASY", ja: "基本",
  "ms-MY": "EASY",
  "zh-CN": "EASY",
  "ru": "EASY", },
  SEDANG: { id: "SEDANG", en: "MEDIUM", ja: "標準",
  "ms-MY": "MEDIUM",
  "zh-CN": "MEDIUM",
  "ru": "MEDIUM", },
  SULIT: { id: "SULIT", en: "HARD", ja: "発展",
  "ms-MY": "HARD",
  "zh-CN": "HARD",
  "ru": "HARD", },
};
function levelLabel(level: string, language: Language): string {
  return levelLabels[level]?.[language] ?? level;
}

const kali: Record<Language, string> = { id: "\\,\\mathrm{kali}", en: "\\,\\mathrm{times}", ja: "\\,\\mathrm{回}",
  "ms-MY": "\\,\\mathrm{kali}",
  "zh-CN": "\\,\\text{次}",
  "ru": "\\,\\mathrm{раз}", };

const pageTrans = {
  id: {
    h1: "KOMPLEMEN SUATU KEJADIAN",
    h2: "Peluang Kejadian \"Kebalikan\" yang Selalu Berpasangan",
    ctx: "Kelas 9 · Peluang · Materi Matematika",
    back: "← Kembali ke Menu Peluang",
    soal: "Soal",
    pembahasan: "✅ Pembahasan",
  },
  en: {
    h1: "COMPLEMENT OF AN EVENT",
    h2: "The Probability of the \"Opposite\" Event — Always Paired",
    ctx: "Grade 9 · Probability · Math Material",
    back: "← Back to Probability Menu",
    soal: "Problem",
    pembahasan: "✅ Solution",
  },
  ja: {
    h1: "余事象（事象の補集合）",
    h2: "常にペアで存在する「反対の」事象の確率",
    ctx: "中学3年・確率・数学教材",
    back: "← 確率メニューに戻る",
    soal: "問題",
    pembahasan: "✅ 解説",
  },
  "ms-MY": {
    h1: "PELENGKAP SESUATU PERISTIWA",
    h2: "Kebarangkalian Peristiwa \"Bertentangan\" — Sentiasa Berpasangan",
    ctx: "Gred 9 · Kebarangkalian · Matematik",
    back: "← Kembali ke Menu Kebarangkalian",
    soal: "Soalan",
    pembahasan: "✅ Penyelesaian",
  },
  "zh-CN": {
    h1: "事件的对立事件",
    h2: "“相反”事件的概率——总是成对出现",
    ctx: "九年级 · 概率 · 数学教材",
    back: "← 返回概率目录",
    soal: "题目",
    pembahasan: "✅ 解答",
  },
  "ru": {
    h1: "ПРОТИВОПОЛОЖНОЕ СОБЫТИЕ",
    h2: "Вероятность «противоположного» события — они всегда идут парой",
    ctx: "9 класс · Вероятность · Учебный материал по математике",
    back: "← Назад в меню «Вероятность»",
    soal: "Задача",
    pembahasan: "✅ Решение",
  },
} as const;

const sectionTitles = {
  id: {
    intro: "🌟 Apa Itu Komplemen Kejadian?",
    konsep1: "📘 Rumus & Sifat Komplemen Kejadian",
    contoh1: "📝 Contoh Soal & Pembahasan",
    rangkuman: "📋 Rangkuman",
  },
  en: {
    intro: "🌟 What Is the Complement of an Event?",
    konsep1: "📘 Formula & Properties of the Complement",
    contoh1: "📝 Examples & Solutions",
    rangkuman: "📋 Summary",
  },
  ja: {
    intro: "🌟 余事象とは？",
    konsep1: "📘 余事象の公式と性質",
    contoh1: "📝 例題と解説",
    rangkuman: "📋 まとめ",
  },
  "ms-MY": {
    intro: "🌟 Apakah Pelengkap Sesuatu Peristiwa?",
    konsep1: "📘 Rumus & Sifat Pelengkap",
    contoh1: "📝 Contoh & Penyelesaian",
    rangkuman: "📋 Rumusan",
  },
  "zh-CN": {
    intro: "🌟 什么是事件的对立事件?",
    konsep1: "📘 对立事件的公式与性质",
    contoh1: "📝 例题与解答",
    rangkuman: "📋 小结",
  },
  "ru": {
    intro: "🌟 Что такое противоположное событие?",
    konsep1: "📘 Формула и свойства противоположного события",
    contoh1: "📝 Примеры и решения",
    rangkuman: "📋 Итоги",
  },
} as const;

const introTrans = {
  id: {
    p1: <>Saat kamu melempar dadu, ada dua kemungkinan besar: muncul angka 6, atau <em>tidak</em> muncul angka 6. Nah, &quot;tidak muncul angka 6&quot; inilah yang disebut <strong className="text-cyan-300">komplemen</strong> dari kejadian &quot;muncul angka 6&quot;. Komplemen kejadian A adalah himpunan semua kejadian dalam ruang sampel yang <em>bukan</em> merupakan anggota A. Dilambangkan dengan <InlineMath math="A'" /> atau <InlineMath math="\bar{A}" />.</>,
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
    p1: <>When you roll a die, there are two main possibilities: a 6 comes up, or a 6 does <em>not</em> come up. That &quot;a 6 does not come up&quot; is exactly what we call the <strong className="text-cyan-300">complement</strong> of the event &quot;a 6 comes up&quot;. The complement of event A is the set of all outcomes in the sample space that are <em>not</em> members of A. It is denoted <InlineMath math="A'" /> or <InlineMath math="\bar{A}" />.</>,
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
    p1: <>サイコロを投げるとき、大きく2つの可能性がある：6の目が出る、または6の目が<em>出ない</em>。この「6の目が出ない」ことこそが、「6の目が出る」という事象の<strong className="text-cyan-300">余事象</strong>と呼ばれる。事象Aの余事象とは、標本空間の中でAに<em>属さない</em>すべての事象の集合である。<InlineMath math="A'" />または<InlineMath math="\bar{A}" />と表す。</>,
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
    p1: <>Apabila anda menggolek dadu, terdapat dua kemungkinan utama: nombor 6 muncul, atau nombor 6 <em>tidak</em> muncul. &quot;Nombor 6 tidak muncul&quot; itulah yang kita panggil <strong className="text-cyan-300">pelengkap</strong> bagi peristiwa &quot;nombor 6 muncul&quot;. Pelengkap peristiwa A ialah set semua kesudahan dalam ruang sampel yang <em>tidak</em> bukan ahli A. Ia dilambangkan <InlineMath math="A'" /> or <InlineMath math="\bar{A}" />.</>,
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
    p1: <>掷一枚骰子时,有两种主要的可能:出现6点,或者 <em>不</em> 出现6点。那个&quot;不出现6点&quot;正是我们所说的事件&quot;出现6点&quot;的 <strong className="text-cyan-300">对立事件</strong> 。事件 A 的对立事件是样本空间中所有不属于 A 的结果的集合。 <em>不</em> 记作 <InlineMath math="A'" /> or <InlineMath math="\bar{A}" />.</>,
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
    p1: <>Когда вы бросаете кубик, возможны два основных исхода: шестёрка выпадает или шестёрка <em>не</em> выпадает. Вот это &quot;шестёрка не выпадает&quot; и есть то, что мы называем <strong className="text-cyan-300">противоположным событием</strong> к событию &quot;шестёрка выпадает&quot;. Противоположное событие к событию A — это множество всех исходов пространства элементарных исходов, которые не <em>не</em> входят в A. Оно обозначается <InlineMath math="A'" /> or <InlineMath math="\bar{A}" />.</>,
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

const soalTrans = {
  id: {
    s1q: <>Peluang seorang siswa lulus ujian adalah <InlineMath math="\frac{3}{4}" />. Tentukan peluang siswa tersebut <strong>tidak lulus</strong> ujian!</>,
    s1diketahui: "Diketahui:",
    s1p: <>• <InlineMath math="P(\text{lulus}) = \frac{3}{4}" /></>,
    s1ditanya: <>• Ditanya: <InlineMath math="P(\text{tidak lulus}) = P(\text{lulus}')" /></>,
    s1gunakan: "Gunakan rumus komplemen:",
    s1kunci: <>🔑 Peluang siswa tidak lulus adalah <InlineMath math="\frac{1}{4}" />.</>,
    s2q: <>Dalam sebuah kotak terdapat 4 bola merah, 5 bola putih, dan 3 bola hitam. Sebuah bola diambil secara acak. Tentukan peluang terambil:<br />a. Bola bukan bola merah<br />b. Bola bukan bola hitam</>,
    s2diketahui: "Diketahui:",
    s2total: <>• <InlineMath math="n(S) = 4 + 5 + 3 = 12" /></>,
    s2jumlah: "• Merah: 4, Putih: 5, Hitam: 3",
    s2a: "a. P(bukan merah) = P(merah'):",
    s2aCara1: "Cara 1 (langsung): bukan merah = putih + hitam = 5 + 3 = 8",
    s2aCara2: "Cara 2 (komplemen): P(merah) = 4/12 = 1/3, lalu:",
    s2b: "b. P(bukan hitam) = P(hitam'):",
    s2kunci: "💡 Kedua cara (langsung dan komplemen) memberikan hasil yang sama. Pilih cara yang lebih mudah sesuai soal!",
    s3q: <>Dua buah dadu dilempar bersama-sama. Gunakan konsep komplemen untuk menentukan peluang bahwa jumlah kedua mata dadu <strong>bukan 12</strong>. Kemudian, jika dadu dilempar 360 kali, berapa kali diharapkan jumlah mata dadu bukan 12?</>,
    s3total: <>• Dua dadu: <InlineMath math="n(S) = 6 \times 6 = 36" /></>,
    s3step1: "Langkah 1 — Cari P(jumlah = 12):",
    s3step1sub: "Jumlah 12 hanya dari (6,6) → 1 pasangan",
    s3step2: "Langkah 2 — Gunakan komplemen:",
    s3step3: "Langkah 3 — Frekuensi harapan bukan 12 dalam 360 lemparan:",
    s3kunci: "⚠️ Strategi komplemen sangat efektif ketika kejadian yang ditanyakan lebih banyak anggotanya daripada komplemennya — menghitung komplemen dulu jauh lebih cepat!",
  },
  en: {
    s1q: <>The probability that a student passes an exam is <InlineMath math="\frac{3}{4}" />. Find the probability that the student <strong>does not pass</strong> the exam!</>,
    s1diketahui: "Given:",
    s1p: <>• <InlineMath math="P(\text{pass}) = \frac{3}{4}" /></>,
    s1ditanya: <>• Find: <InlineMath math="P(\text{not pass}) = P(\text{pass}')" /></>,
    s1gunakan: "Use the complement formula:",
    s1kunci: <>🔑 The probability that the student does not pass is <InlineMath math="\frac{1}{4}" />.</>,
    s2q: <>A box contains 4 red balls, 5 white balls, and 3 black balls. A ball is drawn at random. Find the probability of drawing:<br />a. A ball that is not red<br />b. A ball that is not black</>,
    s2diketahui: "Given:",
    s2total: <>• <InlineMath math="n(S) = 4 + 5 + 3 = 12" /></>,
    s2jumlah: "• Red: 4, White: 5, Black: 3",
    s2a: "a. P(not red) = P(red'):",
    s2aCara1: "Method 1 (direct): not red = white + black = 5 + 3 = 8",
    s2aCara2: "Method 2 (complement): P(red) = 4/12 = 1/3, then:",
    s2b: "b. P(not black) = P(black'):",
    s2kunci: "💡 Both methods (direct and complement) give the same result. Choose whichever is easier for the problem!",
    s3q: <>Two dice are rolled together. Use the complement concept to find the probability that the sum of the two dice is <strong>not 12</strong>. Then, if the dice are rolled 360 times, how many times is a sum other than 12 expected?</>,
    s3total: <>• Two dice: <InlineMath math="n(S) = 6 \times 6 = 36" /></>,
    s3step1: "Step 1 — Find P(sum = 12):",
    s3step1sub: "A sum of 12 only comes from (6,6) → 1 pair",
    s3step2: "Step 2 — Use the complement:",
    s3step3: "Step 3 — Expected frequency of a sum other than 12 in 360 rolls:",
    s3kunci: "⚠️ The complement strategy is very effective when the requested event has more members than its complement — calculating the complement first is much faster!",
  },
  ja: {
    s1q: <>ある生徒が試験に合格する確率は<InlineMath math="\frac{3}{4}" />である。その生徒が試験に<strong>合格しない</strong>確率を求めよ！</>,
    s1diketahui: "与えられた条件：",
    s1p: <>• <InlineMath math="P(\text{合格}) = \frac{3}{4}" /></>,
    s1ditanya: <>• 求める：<InlineMath math="P(\text{不合格}) = P(\text{合格}')" /></>,
    s1gunakan: "余事象の公式を使う：",
    s1kunci: <>🔑 その生徒が不合格になる確率は<InlineMath math="\frac{1}{4}" />である。</>,
    s2q: <>箱の中に赤玉4個、白玉5個、黒玉3個が入っている。玉を1個ランダムに取り出す。次の玉が出る確率を求めよ：<br />a. 赤玉ではない玉<br />b. 黒玉ではない玉</>,
    s2diketahui: "与えられた条件：",
    s2total: <>• <InlineMath math="n(S) = 4 + 5 + 3 = 12" /></>,
    s2jumlah: "• 赤：4個、白：5個、黒：3個",
    s2a: "a. P(赤ではない) = P(赤'):",
    s2aCara1: "方法1（直接）：赤ではない = 白 + 黒 = 5 + 3 = 8",
    s2aCara2: "方法2（余事象）：P(赤) = 4/12 = 1/3、よって：",
    s2b: "b. P(黒ではない) = P(黒'):",
    s2kunci: "💡 直接法と余事象を使う方法、どちらも同じ結果になる。問題に合わせて簡単な方を選ぼう！",
    s3q: <>2つのサイコロを同時に投げる。余事象の考え方を使って、2つのサイコロの目の合計が<strong>12ではない</strong>確率を求めよ。さらに、このサイコロ投げを360回行うとき、合計が12ではない回数は何回と期待されるか？</>,
    s3total: <>• 2つのサイコロ：<InlineMath math="n(S) = 6 \times 6 = 36" /></>,
    s3step1: "ステップ1 — P(合計 = 12)を求める：",
    s3step1sub: "合計が12になるのは(6,6)のみ → 1通り",
    s3step2: "ステップ2 — 余事象を使う：",
    s3step3: "ステップ3 — 360回中、合計が12ではない期待度数：",
    s3kunci: "⚠️ 求める事象が余事象より要素数が多い場合、余事象戦略は非常に効果的 — 先に余事象を計算する方がはるかに速い！",
  },
  "ms-MY": {
    s1q: <>Kebarangkalian seorang murid lulus peperiksaan ialah <InlineMath math="\frac{3}{4}" />. Cari kebarangkalian murid itu <strong>tidak lulus</strong> peperiksaan tersebut!</>,
    s1diketahui: "Given:",
    s1p: <>• <InlineMath math={"P(\\text{lulus}) = \\frac{3}{4}"} /></>,
    s1ditanya: <>• Cari: <InlineMath math={"P(\\text{tidak lulus}) = P(\\text{lulus}')"} /></>,
    s1gunakan: "Gunakan rumus pelengkap:",
    s1kunci: <>🔑 Kebarangkalian murid itu tidak lulus ialah <InlineMath math="\frac{1}{4}" />.</>,
    s2q: <>Sebuah kotak mengandungi 4 biji bola merah, 5 biji bola putih, dan 3 biji bola hitam. Sebiji bola diambil secara rawak. Cari kebarangkalian mengambil:<br />a. Bola yang bukan merah<br />b. Bola yang bukan hitam</>,
    s2diketahui: "Given:",
    s2total: <>• <InlineMath math="n(S) = 4 + 5 + 3 = 12" /></>,
    s2jumlah: "• Merah: 4, Putih: 5, Hitam: 3",
    s2a: "a. P(bukan merah) = P(merah'):",
    s2aCara1: "Kaedah 1 (langsung): bukan merah = putih + hitam = 5 + 3 = 8",
    s2aCara2: "Kaedah 2 (pelengkap): P(merah) = 4/12 = 1/3, kemudian:",
    s2b: "b. P(bukan hitam) = P(hitam'):",
    s2kunci: "💡 Kedua-dua kaedah (langsung dan pelengkap) memberikan keputusan yang sama. Pilih yang lebih mudah untuk soalan itu!",
    s3q: <>Dua biji dadu digolek serentak. Gunakan konsep pelengkap untuk mencari kebarangkalian bahawa hasil tambah kedua-dua dadu itu <strong>bukan 12</strong>. Kemudian, jika dadu digolek 360 kali, berapa kali hasil tambah selain 12 dijangka muncul?</>,
    s3total: <>• Dua biji dadu: <InlineMath math="n(S) = 6 \times 6 = 36" /></>,
    s3step1: "Langkah 1 — Cari P(hasil tambah = 12):",
    s3step1sub: "Hasil tambah 12 hanya datang daripada (6,6) → 1 pasangan",
    s3step2: "Langkah 2 — Gunakan pelengkap:",
    s3step3: "Langkah 3 — Kekerapan jangkaan hasil tambah selain 12 dalam 360 golekan:",
    s3kunci: "⚠️ Strategi pelengkap sangat berkesan apabila peristiwa yang diminta mempunyai lebih banyak ahli daripada pelengkapnya — mengira pelengkap dahulu jauh lebih cepat!",
  },
  "zh-CN": {
    s1q: <>一名学生通过考试的概率是 <InlineMath math="\frac{3}{4}" />。求这名学生 <strong>没有通过</strong> 考试的概率!</>,
    s1diketahui: "Given:",
    s1p: <>• <InlineMath math={"P(\\text{通过}) = \\frac{3}{4}"} /></>,
    s1ditanya: <>• 求: <InlineMath math={"P(\\text{没通过}) = P(\\text{通过}')"} /></>,
    s1gunakan: "使用对立事件公式:",
    s1kunci: <>🔑 这名学生没有通过的概率是 <InlineMath math="\frac{1}{4}" />.</>,
    s2q: <>一个盒子里有4个红球、5个白球和3个黑球。随机取出一个球。求取到下列球的概率:<br />a. 不是红球<br />b. 不是黑球</>,
    s2diketahui: "Given:",
    s2total: <>• <InlineMath math="n(S) = 4 + 5 + 3 = 12" /></>,
    s2jumlah: "• 红球:4,白球:5,黑球:3",
    s2a: "a. P(不是红球) = P(红球'):",
    s2aCara1: "方法一(直接法):不是红球 = 白球 + 黑球 = 5 + 3 = 8",
    s2aCara2: "方法二(对立事件法):P(红球) = 4/12 = 1/3,则:",
    s2b: "b. P(不是黑球) = P(黑球'):",
    s2kunci: "💡 两种方法(直接法和对立事件法)得到相同的结果。选择对题目更容易的一种即可!",
    s3q: <>同时掷两枚骰子。运用对立事件的概念,求两枚骰子点数之和 <strong>不是 12</strong>的概率。然后,如果掷360次,预期有多少次点数之和不是12?</>,
    s3total: <>• 两枚骰子: <InlineMath math="n(S) = 6 \times 6 = 36" /></>,
    s3step1: "步骤 1 — 求 P(点数和 = 12):",
    s3step1sub: "点数和为12只来自 (6,6) → 1 对",
    s3step2: "步骤 2 — 使用对立事件:",
    s3step3: "步骤 3 — 掷360次中点数和不是12的期望频数:",
    s3kunci: "⚠️ 当所求事件包含的元素比它的对立事件多时,对立事件策略非常有效——先计算对立事件会快得多!",
  },
  "ru": {
    s1q: <>Вероятность того, что ученик сдаст экзамен, равна <InlineMath math="\frac{3}{4}" />. Найдите вероятность того, что ученик <strong>не сдаст</strong> экзамен!</>,
    s1diketahui: "Given:",
    s1p: <>• <InlineMath math={"P(\\text{сдаст}) = \\frac{3}{4}"} /></>,
    s1ditanya: <>• Найти: <InlineMath math={"P(\\text{не сдаст}) = P(\\text{сдаст}')"} /></>,
    s1gunakan: "Используем формулу противоположного события:",
    s1kunci: <>🔑 Вероятность того, что ученик не сдаст экзамен, равна <InlineMath math="\frac{1}{4}" />.</>,
    s2q: <>В коробке 4 красных шара, 5 белых шаров и 3 чёрных шара. Шар вынимают наудачу. Найдите вероятность того, что вынут:<br />а. Не красный шар<br />б. Не чёрный шар</>,
    s2diketahui: "Given:",
    s2total: <>• <InlineMath math="n(S) = 4 + 5 + 3 = 12" /></>,
    s2jumlah: "• Красных: 4, белых: 5, чёрных: 3",
    s2a: "а. P(не красный) = P(красный'):",
    s2aCara1: "Способ 1 (напрямую): не красный = белый + чёрный = 5 + 3 = 8",
    s2aCara2: "Способ 2 (через противоположное событие): P(красный) = 4/12 = 1/3, тогда:",
    s2b: "б. P(не чёрный) = P(чёрный'):",
    s2kunci: "💡 Оба способа (напрямую и через противоположное событие) дают один и тот же результат. Выбирайте тот, который проще для задачи!",
    s3q: <>Два кубика бросают одновременно. Используйте понятие противоположного события, чтобы найти вероятность того, что сумма очков на двух кубиках <strong>не равна 12</strong>. Затем, если кубики бросить 360 раз, сколько раз ожидается сумма, отличная от 12?</>,
    s3total: <>• Два кубика: <InlineMath math="n(S) = 6 \times 6 = 36" /></>,
    s3step1: "Шаг 1 — Найдём P(сумма = 12):",
    s3step1sub: "Сумма 12 получается только из (6,6) → 1 пара",
    s3step2: "Шаг 2 — Используем противоположное событие:",
    s3step3: "Шаг 3 — Ожидаемая частота суммы, отличной от 12, за 360 бросков:",
    s3kunci: "⚠️ Стратегия противоположного события очень эффективна, когда у нужного события больше элементов, чем у противоположного, — тогда сначала считать противоположное намного быстрее!",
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

const rangkumanSectionTrans = {
  id: {
    judul: "Rangkuman — Komplemen Kejadian",
    subjudul: "Jika bukan A, maka A' — dua sisi yang selalu melengkapi hingga sempurna!",
    ringkasan: [
      { emoji: "🔀", judul: "Apa Itu Komplemen?", isi: "Komplemen kejadian A (ditulis A' atau A-bar) adalah himpunan semua titik sampel dalam S yang BUKAN anggota A. A dan A' bersama-sama membentuk seluruh ruang sampel." },
      { emoji: "⚖️", judul: "Sifat Utama Komplemen", isi: "P(A) + P(A') = 1 selalu berlaku. Artinya: peluang A terjadi + peluang A tidak terjadi = 1 (pasti). Ini adalah hukum mutlak dalam peluang!" },
      { emoji: "🔢", judul: "Anggota Komplemen", isi: "n(A') = n(S) - n(A). Banyak anggota komplemen = total ruang sampel dikurangi banyak anggota kejadian A. Selalu cek: n(A) + n(A') = n(S)." },
      { emoji: "🛠️", judul: "Strategi Penggunaan", isi: "Jika menghitung P(A) langsung terasa rumit, coba hitung P(A') dulu lalu gunakan P(A) = 1 - P(A'). Sering kali jauh lebih mudah!" },
    ],
    rumus: [
      { label: "Sifat Komplemen (peluang)", rumus: "P(A) + P(A') = 1 \\quad \\Rightarrow \\quad P(A') = 1 - P(A)" },
      { label: "Sifat Komplemen (anggota)", rumus: "n(A') = n(S) - n(A)" },
    ],
    tips: [
      { emoji: "🚀", teks: "Trik komplemen: soal bertipe 'minimal satu...' atau 'paling sedikit satu...' selalu lebih mudah diselesaikan dengan komplemen. Hitung P(tidak satupun) lalu kurangi dari 1!" },
      { emoji: "✅", teks: "Cek wajib: P(A) + P(A') harus selalu = 1. Jika tidak, ada kesalahan dalam perhitungan. Gunakan ini sebagai verifikasi jawaban." },
      { emoji: "💡", teks: "Notasi: komplemen A bisa ditulis sebagai A', A-bar, atau Ac. Semua simbol tersebut bermakna sama: kejadian yang bukan A." },
      { emoji: "🎯", teks: "Jika P(A) = 0,3 maka P(A') = 0,7. Jika P(A) = 3/8 maka P(A') = 5/8. Selalu jumlahnya = 1. Ingat ini dan soal komplemen tidak akan pernah sulit!" },
    ],
    kesimpulan: "Komplemen adalah salah satu konsep paling elegan dalam matematika — setiap kejadian punya pasangan yang melengkapinya menjadi sempurna (total = 1). Dalam kehidupan nyata, komplemen digunakan di asuransi (P(klaim) = 1 - P(tidak klaim)), quality control, dan pemrograman logika AI!",
  },
  en: {
    judul: "Summary — Complement of an Event",
    subjudul: "If not A, then A' — two sides that always complement each other perfectly!",
    ringkasan: [
      { emoji: "🔀", judul: "What Is a Complement?", isi: "The complement of event A (written A' or A-bar) is the set of all sample points in S that are NOT members of A. A and A' together make up the entire sample space." },
      { emoji: "⚖️", judul: "The Main Property of a Complement", isi: "P(A) + P(A') = 1 always holds. This means: the probability A happens + the probability A doesn't happen = 1 (certain). This is an absolute law in probability!" },
      { emoji: "🔢", judul: "Members of the Complement", isi: "n(A') = n(S) - n(A). The number of members of the complement equals the total sample space minus the number of members of event A. Always check: n(A) + n(A') = n(S)." },
      { emoji: "🛠️", judul: "Strategy for Use", isi: "If finding P(A) directly feels complicated, try finding P(A') first, then use P(A) = 1 - P(A'). It's often much easier!" },
    ],
    rumus: [
      { label: "Complement Property (probability)", rumus: "P(A) + P(A') = 1 \\quad \\Rightarrow \\quad P(A') = 1 - P(A)" },
      { label: "Complement Property (count)", rumus: "n(A') = n(S) - n(A)" },
    ],
    tips: [
      { emoji: "🚀", teks: "Complement trick: problems like 'at least one...' are always easier to solve with the complement. Find P(none) then subtract from 1!" },
      { emoji: "✅", teks: "Mandatory check: P(A) + P(A') must always equal 1. If not, there's a calculation error. Use this to verify your answer." },
      { emoji: "💡", teks: "Notation: the complement of A can be written as A', A-bar, or Ac. All these symbols mean the same thing: the event that is not A." },
      { emoji: "🎯", teks: "If P(A) = 0.3, then P(A') = 0.7. If P(A) = 3/8, then P(A') = 5/8. The sum is always 1. Remember this and complement problems will never be hard again!" },
    ],
    kesimpulan: "The complement is one of the most elegant concepts in mathematics — every event has a partner that completes it perfectly (total = 1). In real life, the complement is used in insurance (P(claim) = 1 - P(no claim)), quality control, and AI logic programming!",
  },
  ja: {
    judul: "まとめ — 事象の余事象",
    subjudul: "Aでなければ、A' — 常に完璧に補い合う2つの側面！",
    ringkasan: [
      { emoji: "🔀", judul: "余事象とは？", isi: "事象Aの余事象（A'またはAバーと書く）は、SにおいてAに属さないすべての標本点の集合である。AとA'を合わせると標本空間全体になる。" },
      { emoji: "⚖️", judul: "余事象の主な性質", isi: "P(A) + P(A') = 1は常に成り立つ。つまり：Aが起こる確率 + Aが起こらない確率 = 1（確実）。これは確率における絶対的な法則である！" },
      { emoji: "🔢", judul: "余事象の要素数", isi: "n(A') = n(S) - n(A)。余事象の要素数 = 標本空間全体から事象Aの要素数を引いたもの。常に確認：n(A) + n(A') = n(S)。" },
      { emoji: "🛠️", judul: "活用の戦略", isi: "P(A)を直接求めるのが複雑に感じるなら、先にP(A')を求めてP(A) = 1 - P(A')を使うとよい。多くの場合、はるかに簡単になる！" },
    ],
    rumus: [
      { label: "余事象の性質（確率）", rumus: "P(A) + P(A') = 1 \\quad \\Rightarrow \\quad P(A') = 1 - P(A)" },
      { label: "余事象の性質（要素数）", rumus: "n(A') = n(S) - n(A)" },
    ],
    tips: [
      { emoji: "🚀", teks: "余事象のコツ：「少なくとも1つ…」というタイプの問題は、常に余事象を使う方が簡単。P(1つもない)を求めて1から引く！" },
      { emoji: "✅", teks: "必須の確認：P(A) + P(A')は常に1になるはず。そうでなければ計算に誤りがある。これを答えの検証に使おう。" },
      { emoji: "💡", teks: "記法：Aの余事象はA'、Aバー、またはAcと書かれる。これらの記号はすべて同じ意味 — Aではない事象を表す。" },
      { emoji: "🎯", teks: "P(A) = 0.3ならP(A') = 0.7。P(A) = 3/8ならP(A') = 5/8。合計は常に1。これを覚えれば余事象の問題は決して難しくない！" },
    ],
    kesimpulan: "余事象は数学の中でも最も美しい概念の一つ — すべての事象には、それを完璧に補うパートナー（合計=1）が存在する。実生活では、保険（P(請求) = 1 - P(請求なし)）、品質管理、AIの論理プログラミングなどで余事象が使われている！",
  },
  "ms-MY": {
    judul: "Rumusan — Pelengkap Sesuatu Peristiwa",
    subjudul: "Jika bukan A, maka A' — dua sisi yang sentiasa saling melengkapi dengan sempurna!",
    ringkasan: [
      { emoji: "🔀", judul: "Apakah Pelengkap?", isi: "Pelengkap peristiwa A (ditulis A' atau A-bar) ialah set semua titik sampel dalam S yang BUKAN ahli A. A dan A' bersama-sama membentuk seluruh ruang sampel." },
      { emoji: "⚖️", judul: "Sifat Utama Pelengkap", isi: "P(A) + P(A') = 1 sentiasa benar. Ini bermakna: kebarangkalian A berlaku + kebarangkalian A tidak berlaku = 1 (pasti). Ini hukum mutlak dalam kebarangkalian!" },
      { emoji: "🔢", judul: "Ahli Pelengkap", isi: "n(A') = n(S) - n(A). Bilangan ahli pelengkap sama dengan jumlah ruang sampel tolak bilangan ahli peristiwa A. Sentiasa semak: n(A) + n(A') = n(S)." },
      { emoji: "🛠️", judul: "Strategi Penggunaan", isi: "Jika mencari P(A) secara langsung terasa rumit, cuba cari P(A') dahulu, kemudian gunakan P(A) = 1 - P(A'). Selalunya jauh lebih mudah!" },
    ],
    rumus: [
      { label: "Sifat Pelengkap (kebarangkalian)", rumus: "P(A) + P(A') = 1 \\quad \\Rightarrow \\quad P(A') = 1 - P(A)" },
      { label: "Sifat Pelengkap (bilangan)", rumus: "n(A') = n(S) - n(A)" },
    ],
    tips: [
      { emoji: "🚀", teks: "Helah pelengkap: soalan seperti 'sekurang-kurangnya satu...' sentiasa lebih mudah diselesaikan dengan pelengkap. Cari P(tiada) kemudian tolak daripada 1!" },
      { emoji: "✅", teks: "Semakan wajib: P(A) + P(A') mestilah sentiasa sama dengan 1. Jika tidak, terdapat kesilapan pengiraan. Gunakan ini untuk mengesahkan jawapan anda." },
      { emoji: "💡", teks: "Tatatanda: pelengkap A boleh ditulis sebagai A', A-bar, atau Ac. Semua simbol ini bermaksud perkara yang sama: peristiwa yang bukan A." },
      { emoji: "🎯", teks: "Jika P(A) = 0.3, maka P(A') = 0.7. Jika P(A) = 3/8, maka P(A') = 5/8. Hasil tambahnya sentiasa 1. Ingat perkara ini dan soalan pelengkap tidak akan sukar lagi!" },
    ],
    kesimpulan: "Pelengkap ialah salah satu konsep paling elegan dalam matematik — setiap peristiwa mempunyai pasangan yang melengkapkannya dengan sempurna (jumlah = 1). Dalam kehidupan sebenar, pelengkap digunakan dalam insurans (P(tuntutan) = 1 - P(tiada tuntutan)), kawalan kualiti, dan pengaturcaraan logik AI!",
  },
  "zh-CN": {
    judul: "小结 — 事件的对立事件",
    subjudul: "如果不是 A,就是 A'——两个总是完美互补的方面!",
    ringkasan: [
      { emoji: "🔀", judul: "什么是对立事件?", isi: "事件 A 的对立事件(记作 A' 或 A 的上划线 A̅)是 S 中所有不属于 A 的样本点的集合。A 与 A' 合起来构成整个样本空间。" },
      { emoji: "⚖️", judul: "对立事件的主要性质", isi: "P(A) + P(A') = 1 恒成立。这表示:A 发生的概率 + A 不发生的概率 = 1(必然)。这是概率中的绝对法则!" },
      { emoji: "🔢", judul: "对立事件的元素", isi: "n(A') = n(S) - n(A)。对立事件的元素个数等于样本空间的总数减去事件 A 的元素个数。务必检查:n(A) + n(A') = n(S)。" },
      { emoji: "🛠️", judul: "对立事件的使用策略", isi: "如果直接求 P(A) 感觉复杂,可以先求 P(A'),再用 P(A) = 1 - P(A')。这往往容易得多!" },
    ],
    rumus: [
      { label: "对立事件性质(概率)", rumus: "P(A) + P(A') = 1 \\quad \\Rightarrow \\quad P(A') = 1 - P(A)" },
      { label: "对立事件性质(个数)", rumus: "n(A') = n(S) - n(A)" },
    ],
    tips: [
      { emoji: "🚀", teks: "对立事件技巧:像\"至少一个……\"这样的问题,用对立事件总是更容易解决。先求 P(一个也没有),再用 1 减去它!" },
      { emoji: "✅", teks: "必做检查:P(A) + P(A') 必须等于 1。如果不等于,说明计算有错误。可以用这个方法验证你的答案。" },
      { emoji: "💡", teks: "符号:A 的对立事件可以写作 A'、A 的上划线 A̅ 或 Ac。所有这些符号都表示同一件事:不是 A 的事件。" },
      { emoji: "🎯", teks: "如果 P(A) = 0.3,则 P(A') = 0.7。如果 P(A) = 3/8,则 P(A') = 5/8。两者之和总是 1。记住这一点,对立事件的题目就再也不难了!" },
    ],
    kesimpulan: "对立事件是数学中最优雅的概念之一——每个事件都有一个能让它完美圆满的伙伴(总和 = 1)。在现实生活中,对立事件应用于保险(P(理赔) = 1 - P(不理赔))、质量控制和人工智能的逻辑编程!",
  },
  "ru": {
    judul: "Итоги — противоположное событие",
    subjudul: "Если не A, то A' — две стороны, которые всегда идеально дополняют друг друга!",
    ringkasan: [
      { emoji: "🔀", judul: "Что такое противоположное событие?", isi: "Противоположное событие к A (обозначается A' или A с чертой) — это множество всех элементарных исходов в S, которые НЕ входят в A. Вместе A и A' составляют всё пространство элементарных исходов." },
      { emoji: "⚖️", judul: "Основное свойство противоположного события", isi: "Всегда выполняется P(A) + P(A') = 1. Это значит: вероятность того, что A произойдёт, + вероятность того, что A не произойдёт = 1 (достоверно). Это абсолютный закон теории вероятностей!" },
      { emoji: "🔢", judul: "Элементы противоположного события", isi: "n(A') = n(S) - n(A). Число элементов противоположного события равно общему числу исходов пространства минус число элементов события A. Всегда проверяйте: n(A) + n(A') = n(S)." },
      { emoji: "🛠️", judul: "Стратегия применения", isi: "Если найти P(A) напрямую сложно, сначала попробуйте найти P(A'), а затем используйте P(A) = 1 - P(A'). Часто это намного проще!" },
    ],
    rumus: [
      { label: "Свойство противоположного события (вероятность)", rumus: "P(A) + P(A') = 1 \\quad \\Rightarrow \\quad P(A') = 1 - P(A)" },
      { label: "Свойство противоположного события (количество)", rumus: "n(A') = n(S) - n(A)" },
    ],
    tips: [
      { emoji: "🚀", teks: "Приём с противоположным событием: задачи вида «хотя бы один...» всегда проще решать через противоположное событие. Найдите P(ни одного) и вычтите из 1!" },
      { emoji: "✅", teks: "Обязательная проверка: P(A) + P(A') всегда должно равняться 1. Если нет — в вычислениях ошибка. Используйте это, чтобы проверить свой ответ." },
      { emoji: "💡", teks: "Обозначение: противоположное событие к A можно записать как A', A с чертой или Ac. Все эти символы означают одно и то же: событие «не A»." },
      { emoji: "🎯", teks: "Если P(A) = 0,3, то P(A') = 0,7. Если P(A) = 3/8, то P(A') = 5/8. Сумма всегда равна 1. Запомните это, и задачи на противоположное событие больше не будут трудными!" },
    ],
    kesimpulan: "Противоположное событие — одно из самых изящных понятий математики: у каждого события есть партнёр, который идеально его дополняет (в сумме 1). В жизни противоположное событие применяют в страховании (P(выплата) = 1 - P(нет выплаты)), контроле качества и логике программирования ИИ!",
  },
} as const;

const KomplementPage = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const pt = pickLang(pageTrans, language);
  const st = pickLang(sectionTitles, language);
  const it = pickLang(introTrans, language);
  const kt = pickLang(konsepTrans, language);
  const sq = pickLang(soalTrans, language);
  const rt = pickLang(rangkumanPoinTrans, language);
  const rst = pickLang(rangkumanSectionTrans, language);

  const [expandedSections, setExpandedSections] = useState<string[]>([
    "intro", "konsep1", "contoh1", "rangkuman",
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

  const Badge = ({ label, color }: { label: string; color: string }) => (
    <span className={`inline-block px-2 py-0.5 rounded text-xs font-bold font-body ${color}`}>{label}</span>
  );

  return (
    <div className="relative min-h-screen flex flex-col items-center gradient-space overflow-x-hidden overflow-y-auto">
      <Starfield />
      <PageNavigation />
      <div className="relative z-10 max-w-3xl w-full px-4 pt-20 pb-12">
        <BookOpen className="w-10 h-10 text-primary mx-auto mb-3" />
        <h1 className="font-display text-xl md:text-2xl font-bold text-primary text-glow-cyan mb-2 text-center">
          {pt.h1}
        </h1>
        <p className="font-display text-sm font-semibold text-cyan-400 text-center mb-1">
          {pt.h2}
        </p>
        <p className="text-white/50 text-xs text-center mb-6 font-body">
          {pt.ctx}
        </p>

        <div className="flex flex-col gap-4 animate-slide-up">

          {/* ── PENGANTAR ── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="intro" icon={<Lightbulb className="w-5 h-5" />} iconColor="text-yellow-400" title={st.intro} />
            {true && (
              <div className="px-5 pb-5 space-y-4">
                <p className="font-body text-sm text-white/80 leading-relaxed">
                  {it.p1}
                </p>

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

          {/* ── CONTOH SOAL ── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="contoh1" icon={<Target className="w-5 h-5" />} iconColor="text-yellow-400" title={st.contoh1} />
            {true && (
              <div className="px-5 pb-5 space-y-6">

                {/* SOAL 1 — MUDAH */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge label={levelLabel("MUDAH", language)} color="bg-green-700/60 text-green-200" />
                    <p className="font-body text-sm font-semibold text-white">{pt.soal} 1</p>
                  </div>
                  <div className="bg-green-900/30 border border-green-500/30 rounded-lg p-4">
                    <p className="font-body text-sm text-white/90">
                      {sq.s1q}
                    </p>
                  </div>
                  <div className="bg-slate-900/60 border border-green-500/20 rounded-lg p-4 space-y-3">
                    <p className="font-body text-xs font-bold text-green-300 uppercase">{pt.pembahasan}</p>
                    <p className="font-body text-sm text-white/80">{sq.s1diketahui}</p>
                    <div className="bg-slate-800/50 rounded-lg px-4 py-2 text-sm font-body text-white/80">
                      <p>{sq.s1p}</p>
                      <p>{sq.s1ditanya}</p>
                    </div>
                    <p className="font-body text-sm text-white/80">{sq.s1gunakan}</p>
                    <BlockMath math={`P(${language === "ms-MY" ? "\\text{tidak lulus}" : language === "zh-CN" ? "\\text{不及格}" : language === "ru" ? "\\text{не прошёл}" : language === "id" ? "\\text{tidak lulus}" : language === "en" ? "\\text{not pass}" : "\\text{不合格}"}) = 1 - P(${language === "ms-MY" ? "\\text{lulus}" : language === "zh-CN" ? "\\text{及格}" : language === "ru" ? "\\text{прошёл}" : language === "id" ? "\\text{lulus}" : language === "en" ? "\\text{pass}" : "\\text{合格}"}) = 1 - \\frac{3}{4} = \\frac{1}{4}`} />
                    <div className="bg-green-900/20 border border-green-500/20 rounded p-2">
                      <p className="font-body text-xs text-green-300">{sq.s1kunci}</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/10" />

                {/* SOAL 2 — SEDANG */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge label={levelLabel("SEDANG", language)} color="bg-yellow-700/60 text-yellow-200" />
                    <p className="font-body text-sm font-semibold text-white">{pt.soal} 2</p>
                  </div>
                  <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-4">
                    <p className="font-body text-sm text-white/90">
                      {sq.s2q}
                    </p>
                  </div>
                  <div className="bg-slate-900/60 border border-yellow-500/20 rounded-lg p-4 space-y-3">
                    <p className="font-body text-xs font-bold text-yellow-300 uppercase">{pt.pembahasan}</p>
                    <p className="font-body text-sm text-white/80">{sq.s2diketahui}</p>
                    <div className="bg-slate-800/50 rounded-lg px-4 py-2 text-sm font-body text-white/80 space-y-1">
                      <p>{sq.s2total}</p>
                      <p>{sq.s2jumlah}</p>
                    </div>
                    <div>
                      <p className="font-body text-sm text-white/80 mb-1">{sq.s2a}</p>
                      <p className="font-body text-xs text-white/60 mb-1">{sq.s2aCara1}</p>
                      <BlockMath math={`P(${language === "ms-MY" ? "\\text{bukan merah}" : language === "zh-CN" ? "\\text{非红色}" : language === "ru" ? "\\text{не красный}" : language === "id" ? "\\text{bukan merah}" : language === "en" ? "\\text{not red}" : "\\text{赤ではない}"}) = \\frac{8}{12} = \\frac{2}{3}`} />
                      <p className="font-body text-xs text-white/60 mb-1">{sq.s2aCara2}</p>
                      <BlockMath math={`P(${language === "ms-MY" ? "\\text{bukan merah}" : language === "zh-CN" ? "\\text{非红色}" : language === "ru" ? "\\text{не красный}" : language === "id" ? "\\text{bukan merah}" : language === "en" ? "\\text{not red}" : "\\text{赤ではない}"}) = 1 - \\frac{1}{3} = \\frac{2}{3} \\checkmark`} />
                    </div>
                    <div>
                      <p className="font-body text-sm text-white/80 mb-1">{sq.s2b}</p>
                      <BlockMath math={`P(${language === "ms-MY" ? "\\text{hitam}" : language === "zh-CN" ? "\\text{黑色}" : language === "ru" ? "\\text{чёрный}" : language === "id" ? "\\text{hitam}" : language === "en" ? "\\text{black}" : "\\text{黒}"}) = \\frac{3}{12} = \\frac{1}{4}`} />
                      <BlockMath math={`P(${language === "ms-MY" ? "\\text{bukan hitam}" : language === "zh-CN" ? "\\text{非黑色}" : language === "ru" ? "\\text{не чёрный}" : language === "id" ? "\\text{bukan hitam}" : language === "en" ? "\\text{not black}" : "\\text{黒ではない}"}) = 1 - \\frac{1}{4} = \\frac{3}{4}`} />
                    </div>
                    <div className="bg-yellow-900/20 border border-yellow-500/20 rounded p-2">
                      <p className="font-body text-xs text-yellow-300">{sq.s2kunci}</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/10" />

                {/* SOAL 3 — SULIT */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge label={levelLabel("SULIT", language)} color="bg-red-700/60 text-red-200" />
                    <p className="font-body text-sm font-semibold text-white">{pt.soal} 3</p>
                  </div>
                  <div className="bg-red-900/30 border border-red-500/30 rounded-lg p-4">
                    <p className="font-body text-sm text-white/90">
                      {sq.s3q}
                    </p>
                  </div>
                  <div className="bg-slate-900/60 border border-red-500/20 rounded-lg p-4 space-y-3">
                    <p className="font-body text-xs font-bold text-red-300 uppercase">{pt.pembahasan}</p>
                    <div className="bg-slate-800/50 rounded-lg px-4 py-2 text-sm font-body text-white/80 space-y-1">
                      <p>{sq.s3total}</p>
                    </div>
                    <div>
                      <p className="font-body text-sm text-white/80 mb-1">{sq.s3step1}</p>
                      <p className="font-body text-xs text-white/60 mb-1">{sq.s3step1sub}</p>
                      <BlockMath math={`P(${language === "ms-MY" ? "\\text{hasil tambah} = 12" : language === "zh-CN" ? "\\text{和} = 12" : language === "ru" ? "\\text{сумма} = 12" : language === "id" ? "\\text{jumlah} = 12" : language === "en" ? "\\text{sum} = 12" : "\\text{和} = 12"}) = \\frac{1}{36}`} />
                    </div>
                    <div>
                      <p className="font-body text-sm text-white/80 mb-1">{sq.s3step2}</p>
                      <BlockMath math={`P(${language === "ms-MY" ? "\\text{bukan 12}" : language === "zh-CN" ? "\\text{非12}" : language === "ru" ? "\\text{не 12}" : language === "id" ? "\\text{bukan 12}" : language === "en" ? "\\text{not 12}" : "\\text{12以外}"}) = 1 - P(${language === "ms-MY" ? "\\text{hasil tambah} = 12" : language === "zh-CN" ? "\\text{和} = 12" : language === "ru" ? "\\text{сумма} = 12" : language === "id" ? "\\text{jumlah} = 12" : language === "en" ? "\\text{sum} = 12" : "\\text{和} = 12"}) = 1 - \\frac{1}{36} = \\frac{35}{36}`} />
                    </div>
                    <div>
                      <p className="font-body text-sm text-white/80 mb-1">{sq.s3step3}</p>
                      <BlockMath math={`F_h(${language === "ms-MY" ? "\\text{bukan 12}" : language === "zh-CN" ? "\\text{非12}" : language === "ru" ? "\\text{не 12}" : language === "id" ? "\\text{bukan 12}" : language === "en" ? "\\text{not 12}" : "\\text{12以外}"}) = \\frac{35}{36} \\times 360 = 35 \\times 10 = 350 ${pickLang(kali, language)}`} />
                    </div>
                    <div className="bg-red-900/20 border border-red-500/20 rounded p-2">
                      <p className="font-body text-xs text-red-300">{sq.s3kunci}</p>
                    </div>
                  </div>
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

          <RangkumanSection
            gradientFrom="from-purple-900"
            gradientVia="via-violet-900"
            gradientTo="to-fuchsia-900"
            borderColor="border-purple-500/40"
            accentColor="text-purple-300"
            headerIcon="🔄"
            judul={rst.judul}
            subjudul={rst.subjudul}
            ringkasan={rst.ringkasan.map((r, i) => ({
              ...r,
              bg: ["bg-purple-900/50", "bg-violet-900/50", "bg-fuchsia-900/50", "bg-pink-900/50"][i],
              border: ["border-purple-500/40", "border-violet-500/40", "border-fuchsia-500/40", "border-pink-500/40"][i],
              textColor: ["text-purple-200", "text-violet-200", "text-fuchsia-200", "text-pink-200"][i],
            }))}
            rumus={rst.rumus.map((r, i) => ({
              ...r,
              bg: ["bg-purple-900/60", "bg-violet-900/60"][i],
              border: ["border-purple-400/40", "border-violet-400/40"][i],
              labelColor: ["text-purple-300", "text-violet-300"][i],
            }))}
            tips={rst.tips}
            kesimpulan={rst.kesimpulan}
            kesimpulanBg="bg-gradient-to-r from-purple-900/80 to-violet-900/80"
            kesimpulanBorder="border-purple-400/50"
            kesimpulanTextColor="text-purple-100"
          />

          <div className="mt-4 text-center">
            <button
              onClick={() => { playPopSound(); navigate("/buku-animasi-matematika/peluang"); }}
              className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer font-body"
            >
              {pt.back}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KomplementPage;
