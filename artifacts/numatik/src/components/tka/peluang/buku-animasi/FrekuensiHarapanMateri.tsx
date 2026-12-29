import { pickLang } from "@/lib/pickLang";
import React, { useState } from "react";
import { BookOpen, ChevronDown, ChevronUp, Lightbulb, TrendingUp } from "lucide-react";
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
    intro: "🌟 Apa Itu Frekuensi Harapan?",
    konsep1: "📘 Rumus & Konsep Frekuensi Harapan",
  },
  en: {
    intro: "🌟 What Is Expected Frequency?",
    konsep1: "📘 Formula & Concept of Expected Frequency",
  },
  ja: {
    intro: "🌟 期待度数とは？",
    konsep1: "📘 期待度数の公式と概念",
  },
  "ms-MY": {
    intro: "🌟 Apakah Kekerapan Jangkaan?",
    konsep1: "📘 Rumus & Konsep Kekerapan Jangkaan",
  },
  "zh-CN": {
    intro: "🌟 什么是期望频数?",
    konsep1: "📘 期望频数的公式与概念",
  },
  "ru": {
    intro: "🌟 Что такое ожидаемая частота?",
    konsep1: "📘 Формула и понятие ожидаемой частоты",
  },
} as const;

const introTrans = {
  id: {
    p1: <>&quot;Kalau dadu dilempar 120 kali, kira-kira berapa kali muncul angka 6?&quot; Pertanyaan seperti ini dijawab oleh konsep <strong className="text-cyan-300">Frekuensi Harapan</strong>. Ini adalah prediksi matematis tentang <em>berapa kali sebuah kejadian diperkirakan muncul</em> dalam sejumlah percobaan. Jadi frekuensi harapan adalah jembatan antara peluang (yang nilainya 0–1) dengan kenyataan di dunia nyata (berapa kali terjadi).</>,
    cards: [
      { term: "Frekuensi Harapan (Fh)", icon: "🎯", desc: "Perkiraan berapa kali suatu kejadian akan terjadi jika percobaan dilakukan sebanyak n kali.", color: "bg-cyan-900/40 border-cyan-500/40 text-cyan-300" },
      { term: "Banyak Percobaan (n)", icon: "🔢", desc: "Total berapa kali percobaan akan dilakukan. Semakin besar n, perkiraan semakin dapat diandalkan.", color: "bg-green-900/40 border-green-500/40 text-green-300" },
      { term: "Peluang P(A)", icon: "📊", desc: "Peluang kejadian A yang sudah diketahui — bisa dari peluang empirik atau peluang teoretik.", color: "bg-violet-900/40 border-violet-500/40 text-violet-300" },
      { term: "Harapan ≠ Kepastian", icon: "⚠️", desc: "Frekuensi harapan adalah perkiraan, bukan kepastian. Hasil nyata bisa berbeda dari nilai yang dihitung.", color: "bg-orange-900/40 border-orange-500/40 text-orange-300" },
    ],
    kegunaanTitle: "Kegunaan Nyata:",
    kegunaanText: "Frekuensi harapan dipakai dalam berbagai bidang — mulai dari perkiraan penjualan produk, prediksi cuaca, hingga menghitung risiko dalam asuransi!",
  },
  en: {
    p1: <>&quot;If a die is rolled 120 times, roughly how many times will a 6 come up?&quot; Questions like this are answered by the concept of <strong className="text-cyan-300">Expected Frequency</strong>. It is a mathematical prediction of <em>how many times an event is expected to occur</em> over a number of trials. Expected frequency is the bridge between probability (a value between 0–1) and reality (how many times something actually happens).</>,
    cards: [
      { term: "Expected Frequency (Fh)", icon: "🎯", desc: "An estimate of how many times an event will occur if a trial is repeated n times.", color: "bg-cyan-900/40 border-cyan-500/40 text-cyan-300" },
      { term: "Number of Trials (n)", icon: "🔢", desc: "The total number of times the trial will be carried out. The larger n is, the more reliable the estimate.", color: "bg-green-900/40 border-green-500/40 text-green-300" },
      { term: "Probability P(A)", icon: "📊", desc: "The already-known probability of event A — it can come from empirical or theoretical probability.", color: "bg-violet-900/40 border-violet-500/40 text-violet-300" },
      { term: "Expected ≠ Certain", icon: "⚠️", desc: "Expected frequency is an estimate, not a certainty. Actual results can differ from the calculated value.", color: "bg-orange-900/40 border-orange-500/40 text-orange-300" },
    ],
    kegunaanTitle: "Real-World Use:",
    kegunaanText: "Expected frequency is used in many fields — from estimating product sales and predicting weather, to calculating risk in insurance!",
  },
  ja: {
    p1: <>「サイコロを120回投げたら、6の目はおよそ何回出るか？」このような問いに答えるのが<strong className="text-cyan-300">期待度数</strong>という考え方です。これは、<em>ある試行を何回か行ったとき、ある事象が何回起こると予想されるか</em>を数学的に予測するものです。つまり期待度数は、確率（0〜1の値）と現実（実際に何回起こるか）をつなぐ橋渡しです。</>,
    cards: [
      { term: "期待度数（Fh）", icon: "🎯", desc: "ある試行をn回行ったとき、ある事象が起こると予想される回数。", color: "bg-cyan-900/40 border-cyan-500/40 text-cyan-300" },
      { term: "試行回数（n）", icon: "🔢", desc: "試行を行う回数の合計。nが大きいほど、予測の信頼性が高くなる。", color: "bg-green-900/40 border-green-500/40 text-green-300" },
      { term: "確率 P(A)", icon: "📊", desc: "すでにわかっている事象Aの確率 — 経験的確率または理論的確率から求められる。", color: "bg-violet-900/40 border-violet-500/40 text-violet-300" },
      { term: "期待 ≠ 確実", icon: "⚠️", desc: "期待度数はあくまで予測であり、確実な結果ではない。実際の結果は計算値と異なることがある。", color: "bg-orange-900/40 border-orange-500/40 text-orange-300" },
    ],
    kegunaanTitle: "実際の活用例：",
    kegunaanText: "期待度数はさまざまな分野で使われる — 商品の売上予測、天気予報、保険のリスク計算など！",
  },
  "ms-MY": {
    p1: <>&quot;Jika sebiji dadu digolek 120 kali, kira-kira berapa kali nombor 6 akan muncul?&quot; Soalan seperti ini dijawab dengan konsep <strong className="text-cyan-300">Kekerapan Jangkaan</strong>. Ia ialah ramalan matematik tentang <em>berapa kali suatu peristiwa dijangka berlaku</em> dalam sejumlah percubaan. Kekerapan jangkaan ialah jambatan antara kebarangkalian (nilai antara 0–1) dengan realiti (berapa kali sesuatu benar-benar berlaku).</>,
    cards: [
      { term: "Kekerapan Jangkaan (Fh)", icon: "🎯", desc: "Anggaran berapa kali suatu peristiwa akan berlaku jika percubaan diulang n kali.", color: "bg-cyan-900/40 border-cyan-500/40 text-cyan-300" },
      { term: "Bilangan Percubaan (n)", icon: "🔢", desc: "Jumlah bilangan kali percubaan itu akan dijalankan. Semakin besar n, semakin dipercayai anggaran itu.", color: "bg-green-900/40 border-green-500/40 text-green-300" },
      { term: "Kebarangkalian P(A)", icon: "📊", desc: "Kebarangkalian peristiwa A yang sudah diketahui — ia boleh datang daripada kebarangkalian empirik atau teori.", color: "bg-violet-900/40 border-violet-500/40 text-violet-300" },
      { term: "Jangkaan ≠ Pasti", icon: "⚠️", desc: "Kekerapan jangkaan ialah anggaran, bukan kepastian. Keputusan sebenar boleh berbeza daripada nilai yang dikira.", color: "bg-orange-900/40 border-orange-500/40 text-orange-300" },
    ],
    kegunaanTitle: "Kegunaan Dunia Sebenar:",
    kegunaanText: "Kekerapan jangkaan digunakan dalam banyak bidang — daripada menganggar jualan produk dan meramal cuaca, hinggalah mengira risiko dalam insurans!",
  },
  "zh-CN": {
    p1: <>&quot;如果掷一枚骰子120次,大约会出现几次6点?&quot;这类问题可以用 <strong className="text-cyan-300">期望频数</strong>的概念来回答。它是对 <em>一个事件预期会发生多少次</em> 的数学预测(在若干次试验中)。期望频数是概率(0–1之间的数值)与现实(事情实际发生的次数)之间的桥梁。</>,
    cards: [
      { term: "期望频数 (Fh)", icon: "🎯", desc: "当试验重复 n 次时,对事件发生次数的估计值。", color: "bg-cyan-900/40 border-cyan-500/40 text-cyan-300" },
      { term: "试验次数 (n)", icon: "🔢", desc: "试验进行的总次数。n 越大,估计越可靠。", color: "bg-green-900/40 border-green-500/40 text-green-300" },
      { term: "概率 P(A)", icon: "📊", desc: "事件 A 已知的概率——可以来自经验概率或理论概率。", color: "bg-violet-900/40 border-violet-500/40 text-violet-300" },
      { term: "期望 ≠ 一定", icon: "⚠️", desc: "期望频数只是估计值,并非必然。实际结果可能与计算值不同。", color: "bg-orange-900/40 border-orange-500/40 text-orange-300" },
    ],
    kegunaanTitle: "现实应用:",
    kegunaanText: "期望频数应用于许多领域——从估算产品销量、预测天气,到计算保险风险!",
  },
  "ru": {
    p1: <>&quot;Если бросить кубик 120 раз, примерно сколько раз выпадет шестёрка?&quot; На такие вопросы отвечает понятие <strong className="text-cyan-300">ожидаемой частоты</strong>. Это математический прогноз того, <em>сколько раз ожидается наступление события</em> за некоторое число испытаний. Ожидаемая частота — мост между вероятностью (числом от 0 до 1) и реальностью (тем, сколько раз что-то происходит на самом деле).</>,
    cards: [
      { term: "Ожидаемая частота (Fh)", icon: "🎯", desc: "Оценка того, сколько раз произойдёт событие, если испытание повторить n раз.", color: "bg-cyan-900/40 border-cyan-500/40 text-cyan-300" },
      { term: "Число испытаний (n)", icon: "🔢", desc: "Общее количество раз, сколько будет проведено испытание. Чем больше n, тем надёжнее оценка.", color: "bg-green-900/40 border-green-500/40 text-green-300" },
      { term: "Вероятность P(A)", icon: "📊", desc: "Уже известная вероятность события A — она может быть эмпирической или теоретической.", color: "bg-violet-900/40 border-violet-500/40 text-violet-300" },
      { term: "Ожидаемое ≠ Обязательное", icon: "⚠️", desc: "Ожидаемая частота — это оценка, а не гарантия. Реальные результаты могут отличаться от вычисленного значения.", color: "bg-orange-900/40 border-orange-500/40 text-orange-300" },
    ],
    kegunaanTitle: "Применение в жизни:",
    kegunaanText: "Ожидаемую частоту используют во многих областях — от оценки продаж товаров и прогноза погоды до расчёта риска в страховании!",
  },
} as const;

const konsepTrans = {
  id: {
    ringkasanText: <>Frekuensi harapan dihitung dengan mengalikan peluang suatu kejadian dengan banyaknya percobaan yang akan dilakukan. Hasilnya adalah <em>perkiraan</em> berapa kali kejadian tersebut akan muncul.</>,
    rumusLabel: "📐 Rumus Frekuensi Harapan",
    fhLabel: "Frekuensi harapan",
    paLabel: "Peluang kejadian A",
    nLabel: "Banyak percobaan",
    ilustrasi: "🎲 Ilustrasi: Dadu Dilempar 60 Kali",
    thMataDadu: "Mata Dadu",
    mata: "Mata",
    penjelasanIlustrasi: "Artinya, diharapkan setiap angka muncul sekitar 10 kali dari 60 lemparan.",
    perhatikan: "💡 Perhatikan:",
    perhatikanText: <>Total frekuensi harapan untuk semua kejadian yang saling lepas harus sama dengan <InlineMath math="n" />. Pada contoh di atas:</>,
  },
  en: {
    ringkasanText: <>Expected frequency is calculated by multiplying the probability of an event by the number of trials to be carried out. The result is an <em>estimate</em> of how many times that event will occur.</>,
    rumusLabel: "📐 Expected Frequency Formula",
    fhLabel: "Expected frequency",
    paLabel: "Probability of event A",
    nLabel: "Number of trials",
    ilustrasi: "🎲 Illustration: A Die Rolled 60 Times",
    thMataDadu: "Die Face",
    mata: "Face",
    penjelasanIlustrasi: "This means each number is expected to come up about 10 times out of 60 rolls.",
    perhatikan: "💡 Note:",
    perhatikanText: <>The total expected frequency for all mutually exclusive events must equal <InlineMath math="n" />. In the example above:</>,
  },
  ja: {
    ringkasanText: <>期待度数は、ある事象の確率に行う試行の回数を掛けて求める。結果は、その事象が何回起こるかの<em>予測値</em>である。</>,
    rumusLabel: "📐 期待度数の公式",
    fhLabel: "期待度数",
    paLabel: "事象Aの確率",
    nLabel: "試行回数",
    ilustrasi: "🎲 例：サイコロを60回投げる",
    thMataDadu: "サイコロの目",
    mata: "目",
    penjelasanIlustrasi: "つまり、60回の中でそれぞれの目がおよそ10回出ると予想される。",
    perhatikan: "💡 注意：",
    perhatikanText: <>互いに排反なすべての事象の期待度数の合計は<InlineMath math="n" />に等しくなければならない。上の例では：</>,
  },
  "ms-MY": {
    ringkasanText: <>Kekerapan jangkaan dikira dengan mendarabkan kebarangkalian suatu peristiwa dengan bilangan percubaan yang akan dijalankan. Hasilnya ialah <em>anggaran</em> berapa kali peristiwa itu akan berlaku.</>,
    rumusLabel: "📐 Rumus Kekerapan Jangkaan",
    fhLabel: "Kekerapan jangkaan",
    paLabel: "Kebarangkalian peristiwa A",
    nLabel: "Bilangan percubaan",
    ilustrasi: "🎲 Ilustrasi: Sebiji Dadu Digolek 60 Kali",
    thMataDadu: "Muka Dadu",
    mata: "Muka",
    penjelasanIlustrasi: "Ini bermakna setiap nombor dijangka muncul kira-kira 10 kali daripada 60 golekan.",
    perhatikan: "💡 Perhatian:",
    perhatikanText: <>Jumlah kekerapan jangkaan bagi semua peristiwa saling eksklusif mestilah sama dengan <InlineMath math="n" />. Dalam contoh di atas:</>,
  },
  "zh-CN": {
    ringkasanText: <>期望频数等于事件的概率乘以试验次数。所得结果是该事件会发生多少次的 <em>估计值</em> 。</>,
    rumusLabel: "📐 期望频数公式",
    fhLabel: "期望频数",
    paLabel: "事件 A 的概率",
    nLabel: "试验次数",
    ilustrasi: "🎲 示意:掷骰子60次",
    thMataDadu: "骰子点数",
    mata: "点",
    penjelasanIlustrasi: "这表示掷60次中,每个点数预期各出现约10次。",
    perhatikan: "💡 注意:",
    perhatikanText: <>所有互斥事件的期望频数之和必须等于 <InlineMath math="n" />。在上面的例子中:</>,
  },
  "ru": {
    ringkasanText: <>Ожидаемая частота вычисляется умножением вероятности события на число проводимых испытаний. Результат — это <em>оценка</em> того, сколько раз это событие произойдёт.</>,
    rumusLabel: "📐 Формула ожидаемой частоты",
    fhLabel: "Ожидаемая частота",
    paLabel: "Вероятность события A",
    nLabel: "Число испытаний",
    ilustrasi: "🎲 Иллюстрация: кубик бросают 60 раз",
    thMataDadu: "Грань кубика",
    mata: "Грань",
    penjelasanIlustrasi: "Это значит, что каждое число ожидаемо выпадет примерно 10 раз из 60 бросков.",
    perhatikan: "💡 Заметьте:",
    perhatikanText: <>Сумма ожидаемых частот всех несовместных событий, образующих полную группу, должна равняться <InlineMath math="n" />. В примере выше:</>,
  },
} as const;




const FrekuensiHarapanPage = () => {
  const { language } = useLanguage();
  const st = pickLang(sectionTitles, language);
  const it = pickLang(introTrans, language);
  const kt = pickLang(konsepTrans, language);

  const [expandedSections, setExpandedSections] = useState<string[]>([
    "intro", "konsep1",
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
                    <strong>{it.kegunaanTitle}</strong> {it.kegunaanText}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* ── KONSEP & RUMUS ── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="konsep1" icon={<TrendingUp className="w-5 h-5" />} iconColor="text-orange-400" title={st.konsep1} />
            {true && (
              <div className="px-5 pb-5 space-y-5">

                <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4">
                  <p className="font-body text-sm text-white/80 leading-relaxed">
                    {kt.ringkasanText}
                  </p>
                </div>

                {/* Rumus Utama */}
                <div className="bg-slate-800/60 border border-orange-500/30 rounded-xl p-4 space-y-3">
                  <p className="font-body text-xs font-bold text-orange-300 uppercase tracking-wide">{kt.rumusLabel}</p>
                  <BlockMath math="F_h = P(A) \times n" />
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-body">
                    <div className="bg-orange-900/30 border border-orange-500/20 rounded-lg p-2 text-center">
                      <p className="text-orange-300 font-bold"><InlineMath math="F_h" /></p>
                      <p className="text-white/60 mt-1">{kt.fhLabel}</p>
                    </div>
                    <div className="bg-cyan-900/30 border border-cyan-500/20 rounded-lg p-2 text-center">
                      <p className="text-cyan-300 font-bold"><InlineMath math="P(A)" /></p>
                      <p className="text-white/60 mt-1">{kt.paLabel}</p>
                    </div>
                    <div className="bg-green-900/30 border border-green-500/20 rounded-lg p-2 text-center">
                      <p className="text-green-300 font-bold"><InlineMath math="n" /></p>
                      <p className="text-white/60 mt-1">{kt.nLabel}</p>
                    </div>
                  </div>
                </div>

                {/* Ilustrasi Visual */}
                <div className="space-y-3">
                  <p className="font-body text-sm font-bold text-white">{kt.ilustrasi}</p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs font-body border-collapse">
                      <thead>
                        <tr className="bg-orange-900/50">
                          <th className="border border-orange-500/30 px-3 py-2 text-orange-200 text-left">{kt.thMataDadu}</th>
                          <th className="border border-orange-500/30 px-3 py-2 text-orange-200 text-center"><InlineMath math="P(A)" /></th>
                          <th className="border border-orange-500/30 px-3 py-2 text-orange-200 text-center"><InlineMath math="n" /></th>
                          <th className="border border-orange-500/30 px-3 py-2 text-orange-200 text-center"><InlineMath math="F_h" /></th>
                        </tr>
                      </thead>
                      <tbody>
                        {[1, 2, 3, 4, 5, 6].map((mata, i) => (
                          <tr key={mata} className={i % 2 === 0 ? "bg-white/5" : ""}>
                            <td className="border border-white/10 px-3 py-2 text-white font-bold">{kt.mata} {mata}</td>
                            <td className="border border-white/10 px-3 py-2 text-center text-cyan-300">1/6</td>
                            <td className="border border-white/10 px-3 py-2 text-center text-green-300">60</td>
                            <td className="border border-white/10 px-3 py-2 text-center text-orange-300">10</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="bg-slate-800/40 border border-orange-500/20 rounded-lg p-3">
                    <BlockMath math={`F_h = \\frac{1}{6} \\times 60 = 10 ${pickLang(kali, language)}`} />
                    <p className="font-body text-xs text-orange-200 text-center mt-1">{kt.penjelasanIlustrasi}</p>
                  </div>
                </div>

                <div className="bg-slate-800/40 border border-yellow-500/20 rounded-lg p-3">
                  <p className="font-body text-xs text-yellow-200">
                    {kt.perhatikan} {kt.perhatikanText} <InlineMath math="6 \times 10 = 60 = n" /> ✓
                  </p>
                </div>

              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default FrekuensiHarapanPage;
