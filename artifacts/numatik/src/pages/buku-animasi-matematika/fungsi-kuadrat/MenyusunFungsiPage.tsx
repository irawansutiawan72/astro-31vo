import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { BookOpen, ChevronDown, ChevronUp, Lightbulb, Calculator, Target, Star } from "lucide-react";
import { playPopSound } from "@/hooks/useAudio";
import "katex/dist/katex.min.css";
import { InlineMath, BlockMath } from "react-katex";

const MenyusunFungsiPage = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const allSections = ["intro", "teori", "contoh"];
  const [expandedSections, setExpandedSections] = useState<string[]>(allSections);

  const toggleSection = (section: string) => {
    playPopSound();
    setExpandedSections((prev) =>
      prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]
    );
  };

  const t = {
    title:
      language === "ms-MY" ? "MEMBENTUK FUNGSI KUADRATIK" : language === "zh-CN" ? "求二次函数的解析式" : language === "ru" ? "СОСТАВЛЕНИЕ ФОРМУЛЫ КВАДРАТИЧНОЙ ФУНКЦИИ" : language === "en" ? "FORMING QUADRATIC FUNCTIONS" :
      language === "ja" ? "二次関数の作成" :
      "MENYUSUN FUNGSI KUADRAT",
    subtitle:
      language === "ms-MY" ? "Gred 9 · Fungsi Kuadratik · Buku Animasi Matematik" : language === "zh-CN" ? "九年级 · 二次函数 · 数学动画书" : language === "ru" ? "9 класс · Квадратичная функция · Анимированная книга по математике" : language === "en" ? "Grade 9 · Quadratic Functions · Math Animation Book" :
      language === "ja" ? "中学3年 · 二次関数 · 数学アニメーション" :
      "Kelas 9 · Fungsi Kuadrat · Materi Matematika",
    introTitle:
      language === "ms-MY" ? "🔧 Rekalah Parabola Anda Sendiri!" : language === "zh-CN" ? "🔧 设计你自己的抛物线！" : language === "ru" ? "🔧 Создай свою параболу!" : language === "en" ? "🔧 Design Your Own Parabola!" :
      language === "ja" ? "🔧 自分で放物線を設計しよう！" :
      "🔧 Merancang Parabola Sendiri!",
    teoriTitle:
      language === "ms-MY" ? "📘 Tiga Kaedah Membentuk Fungsi Kuadratik" : language === "zh-CN" ? "📘 求二次函数的三种方法" : language === "ru" ? "📘 Три способа составить квадратичную функцию" : language === "en" ? "📘 Three Methods for Forming Quadratic Functions" :
      language === "ja" ? "📘 二次関数を作成する3つの方法" :
      "📘 Tiga Cara Menyusun Fungsi Kuadrat",
    contohTitle:
      language === "ms-MY" ? "📝 Contoh — Membentuk Fungsi Kuadratik" : language === "zh-CN" ? "📝 例题——求二次函数" : language === "ru" ? "📝 Примеры — составление квадратичной функции" : language === "en" ? "📝 Examples — Forming Quadratic Functions" :
      language === "ja" ? "📝 例題 — 二次関数の作成" :
      "📝 Contoh Soal — Menyusun Fungsi Kuadrat",
    keySum:
      language === "ms-MY" ? "Ringkasan Utama" : language === "zh-CN" ? "要点总结" : language === "ru" ? "Главное" : language === "en" ? "Key Summary" :
      language === "ja" ? "要点まとめ" :
      "Ringkasan Intisari",
    m1Label:
      language === "ms-MY" ? "📌 Kaedah 1 — Diberi Punca (x₁ dan x₂)" : language === "zh-CN" ? "📌 方法一——已知两个根（x₁ 和 x₂）" : language === "ru" ? "📌 Способ 1 — известны корни (x₁ и x₂)" : language === "en" ? "📌 Method 1 — Given the Roots (x₁ and x₂)" :
      language === "ja" ? "📌 方法1 — 根（x₁ と x₂）が与えられた場合" :
      "📌 Cara 1 — Diketahui Akar-Akar (x₁ dan x₂)",
    m1Note:
      language === "ms-MY" ? "Nilai a ditentukan dengan menggunakan satu titik tambahan pada graf." : language === "zh-CN" ? "a 的值由图像上的另一个点来确定。" : language === "ru" ? "Значение a находится по ещё одной точке графика." : language === "en" ? "The value of a is determined using one additional point on the graph." :
      language === "ja" ? "a の値はグラフ上の別の1点を用いて決める。" :
      "Nilai a ditentukan menggunakan satu titik lain yang dilalui grafik.",
    m2Label:
      language === "ms-MY" ? "📌 Kaedah 2 — Diberi Verteks (h, k)" : language === "zh-CN" ? "📌 方法二——已知顶点 (h, k)" : language === "ru" ? "📌 Способ 2 — известна вершина (h, k)" : language === "en" ? "📌 Method 2 — Given the Vertex (h, k)" :
      language === "ja" ? "📌 方法2 — 頂点（h, k）が与えられた場合" :
      "📌 Cara 2 — Diketahui Titik Puncak (h, k)",
    m2Note:
      language === "ms-MY" ? "Nilai a ditentukan dengan menggunakan satu titik tambahan pada graf." : language === "zh-CN" ? "a 的值由图像上的另一个点来确定。" : language === "ru" ? "Значение a находится по ещё одной точке графика." : language === "en" ? "The value of a is determined using one additional point on the graph." :
      language === "ja" ? "a の値はグラフ上の別の1点を用いて決める。" :
      "Nilai a ditentukan menggunakan satu titik lain yang dilalui grafik.",
    m3Label:
      language === "ms-MY" ? "📌 Kaedah 3 — Diberi Tiga Titik Sebarang" : language === "zh-CN" ? "📌 方法三——已知任意三个点" : language === "ru" ? "📌 Способ 3 — известны три произвольные точки" : language === "en" ? "📌 Method 3 — Given Three Arbitrary Points" :
      language === "ja" ? "📌 方法3 — 任意の3点が与えられた場合" :
      "📌 Cara 3 — Diketahui Tiga Titik Sembarang",
    m3Note:
      language === "ms-MY" ? "Gantikan ketiga-tiga titik → sistem 3 persamaan linear untuk mencari a, b, c." : language === "zh-CN" ? "代入三个点 → 得到含 a、b、c 的三元一次方程组。" : language === "ru" ? "Подставьте три точки → получите систему из 3 линейных уравнений для нахождения a, b, c." : language === "en" ? "Substitute the three points → a system of 3 linear equations to find a, b, c." :
      language === "ja" ? "3点を代入 → a, b, c を求める連立3元1次方程式を解く。" :
      "Substitusikan ketiga titik → sistem persamaan linear 3 variabel untuk mencari a, b, c.",
    tableHead1:
      language === "ms-MY" ? "Maklumat Diberi" : language === "zh-CN" ? "已知条件" : language === "ru" ? "Что дано" : language === "en" ? "Given Information" :
      language === "ja" ? "与えられた情報" :
      "Informasi yang Diketahui",
    tableHead2:
      language === "ms-MY" ? "Kaedah yang Digunakan" : language === "zh-CN" ? "使用方法" : language === "ru" ? "Какой способ использовать" : language === "en" ? "Use Method" :
      language === "ja" ? "使用する方法" :
      "Gunakan Cara",
    row1:
      language === "ms-MY" ? "Dua punca + satu titik" : language === "zh-CN" ? "两个根 + 一个点" : language === "ru" ? "Два корня + одна точка" : language === "en" ? "Two roots + one point" :
      language === "ja" ? "2つの根 + 1点" :
      "Dua akar + satu titik",
    row2:
      language === "ms-MY" ? "Verteks + satu titik" : language === "zh-CN" ? "顶点 + 一个点" : language === "ru" ? "Вершина + одна точка" : language === "en" ? "Vertex + one point" :
      language === "ja" ? "頂点 + 1点" :
      "Titik puncak + satu titik",
    row3:
      language === "ms-MY" ? "Paksi simetri + dua titik" : language === "zh-CN" ? "对称轴 + 两个点" : language === "ru" ? "Ось симметрии + две точки" : language === "en" ? "Axis of symmetry + two points" :
      language === "ja" ? "対称軸 + 2点" :
      "Sumbu simetri + dua titik",
    row4:
      language === "ms-MY" ? "Tiga titik sebarang" : language === "zh-CN" ? "任意三个点" : language === "ru" ? "Три произвольные точки" : language === "en" ? "Three arbitrary points" :
      language === "ja" ? "任意の3点" :
      "Tiga titik sembarang",
    method:
      language === "ms-MY" ? "Kaedah" : language === "zh-CN" ? "方法" : language === "ru" ? "Способ" : language === "en" ? "Method" :
      language === "ja" ? "方法" :
      "Cara",
    exampleWord:
      language === "ms-MY" ? "Contoh" : language === "zh-CN" ? "例题" : language === "ru" ? "Пример" : language === "en" ? "Example" :
      language === "ja" ? "例題" :
      "Contoh",
    solutionLabel:
      language === "ms-MY" ? "📋 PENYELESAIAN:" : language === "zh-CN" ? "📋 解：" : language === "ru" ? "📋 РЕШЕНИЕ:" : language === "en" ? "📋 SOLUTION:" :
      language === "ja" ? "📋 解説：" :
      "📋 PEMBAHASAN:",
    backLabel:
      language === "ms-MY" ? "Kembali ke Fungsi Kuadratik" : language === "zh-CN" ? "返回二次函数" : language === "ru" ? "Назад к теме «Квадратичная функция»" : language === "en" ? "Back to Quadratic Functions" :
      language === "ja" ? "二次関数に戻る" :
      "Kembali ke Fungsi Kuadrat",
    levelLabel: (level: "MUDAH" | "SEDANG" | "SULIT") =>
      level === "MUDAH" ? (language === "ms-MY" ? "MUDAH" : language === "zh-CN" ? "简单" : language === "ru" ? "ЛЕГКО" : language === "en" ? "EASY" : language === "ja" ? "基本" : "MUDAH") :
      level === "SEDANG" ? (language === "ms-MY" ? "SEDERHANA" : language === "zh-CN" ? "中等" : language === "ru" ? "СРЕДНЕ" : language === "en" ? "MEDIUM" : language === "ja" ? "標準" : "SEDANG") :
      (language === "ms-MY" ? "SUKAR" : language === "zh-CN" ? "困难" : language === "ru" ? "СЛОЖНО" : language === "en" ? "HARD" : language === "ja" ? "発展" : "SULIT"),
  };

  const SectionHeader = ({ id, icon, iconColor, title }: {
    id: string; icon: React.ReactNode; iconColor: string; title: React.ReactNode;
  }) => (
    <button onClick={() => toggleSection(id)} className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer">
      <div className="flex items-center gap-3">
        <span className={iconColor}>{icon}</span>
        <span className="font-body font-semibold text-white">{title}</span>
      </div>
      {expandedSections.includes(id)
        ? <ChevronUp className="w-5 h-5 text-primary" />
        : <ChevronDown className="w-5 h-5 text-primary" />}
    </button>
  );

  const DiffBadge = ({ level }: { level: "MUDAH" | "SEDANG" | "SULIT" }) => {
    const map = {
      MUDAH: "bg-green-500/20 text-green-400 border border-green-500",
      SEDANG: "bg-yellow-500/20 text-yellow-400 border border-yellow-500",
      SULIT: "bg-red-500/20 text-red-400 border border-red-500",
    };
    const bar = { MUDAH: "border-green-500", SEDANG: "border-yellow-500", SULIT: "border-red-500" };
    return { badge: map[level], bar: bar[level] };
  };

  const ExampleBlock = ({ level, no, soal, pembahasan }: {
    level: "MUDAH" | "SEDANG" | "SULIT"; no: number;
    soal: React.ReactNode; pembahasan: React.ReactNode;
  }) => {
    const { badge, bar } = DiffBadge({ level });
    const bg = level === "MUDAH" ? "rgba(34,197,94,0.04)" : level === "SEDANG" ? "rgba(234,179,8,0.04)" : "rgba(239,68,68,0.04)";
    const pColor = level === "MUDAH" ? "text-green-400" : level === "SEDANG" ? "text-yellow-400" : "text-red-400";
    return (
      <div className={`border-l-4 ${bar} pl-4 space-y-3`}>
        <div className="flex items-center gap-2">
          <span className={`text-xs font-bold px-2 py-1 rounded ${badge}`}>{t.levelLabel(level)}</span>
          <span className="font-body font-semibold text-white">{t.exampleWord} {no}</span>
        </div>
        <div className="bg-slate-800/50 rounded-lg p-4 font-body text-sm text-white/90">{soal}</div>
        <div className="rounded-lg p-4" style={{ background: bg, border: `1px solid ${level === "MUDAH" ? "rgba(34,197,94,0.2)" : level === "SEDANG" ? "rgba(234,179,8,0.2)" : "rgba(239,68,68,0.2)"}` }}>
          <p className={`font-body text-xs font-semibold mb-3 ${pColor}`}>{t.solutionLabel}</p>
          <div className="space-y-2 font-body text-sm text-white/80">{pembahasan}</div>
        </div>
      </div>
    );
  };

  const Box = ({ color, children }: { color: string; children: React.ReactNode }) => {
    const map: Record<string, string> = {
      cyan: "bg-cyan-500/10 border-cyan-500/30 text-cyan-100",
      green: "bg-green-500/10 border-green-500/30 text-green-100",
      yellow: "bg-yellow-500/10 border-yellow-500/30 text-yellow-100",
      purple: "bg-purple-500/10 border-purple-500/30 text-purple-100",
      orange: "bg-orange-500/10 border-orange-500/30 text-orange-500/30 text-orange-100",
      blue: "bg-blue-500/10 border-blue-500/30 text-blue-100",
      pink: "bg-pink-500/10 border-pink-500/30 text-pink-100",
      red: "bg-red-500/10 border-red-500/30 text-red-100",
      slate: "bg-slate-900/60 border-slate-700/40 text-white/80",
    };
    return <div className={`border rounded-xl p-4 ${map[color] || map.slate}`}>{children}</div>;
  };

  const Dark = ({ children }: { children: React.ReactNode }) => (
    <div className="bg-slate-900/70 rounded-lg p-3 my-2">{children}</div>
  );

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

          {/* INTRO */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="intro" icon={<Lightbulb className="w-5 h-5" />} iconColor="text-yellow-400"
              title={t.introTitle} />
            {expandedSections.includes("intro") && (
              <div className="px-5 pb-5 space-y-4">
                <Box color="cyan">
                  <p className="font-body text-sm leading-relaxed">
                    {language === "ms-MY" ? <>Membentuk fungsi kuadratik ialah <strong>songsangan</strong> bagi menganalisis graf — kita diberi <strong>maklumat tentang graf</strong> dan menentukan <strong>rumus fungsi</strong> itu. Ini seperti seorang arkitek yang mereka jambatan berdasarkan spesifikasi yang diberikan 🌉.</> : language === "zh-CN" ? <>求二次函数的解析式，是<strong>逆向</strong>分析图像的过程——已知<strong>图像的信息</strong>，来确定<strong>函数的解析式</strong>。这就像建筑师根据给定的要求设计一座桥梁 🌉。</> : language === "ru" ? <>Составление квадратичной функции — это <strong>обратная задача</strong> к исследованию графика: нам даны <strong>сведения о графике</strong>, а нужно найти <strong>формулу функции</strong>. Это как если бы архитектор проектировал мост по заданным параметрам 🌉.</> : language === "en"
                      ? <>Forming a quadratic function is the <strong>reverse</strong> of analyzing a graph — we are given <strong>information about the graph</strong> and determine <strong>the function's formula</strong>. It is like an architect designing a bridge from given specifications 🌉.</>
                      : language === "ja"
                      ? <>二次関数を作成することは、グラフを分析することの<strong>逆</strong>です — <strong>グラフに関する情報</strong>が与えられ、<strong>関数の式</strong>を決定します。まるで建築家が仕様書から橋を設計するようなものです 🌉。</>
                      : <>Menyusun fungsi kuadrat adalah kebalikan dari menganalisis grafik — kita punya <strong>informasi tentang grafik</strong>, lalu kita tentukan <strong>rumus fungsinya</strong>. Ibarat seorang arsitek yang merancang jembatan dari spesifikasi yang diberikan 🌉.</>}
                  </p>
                </Box>
                <p className="font-body text-sm text-white/80 leading-relaxed">
                  {language === "ms-MY" ? <>Terdapat tiga kaedah utama bergantung pada maklumat yang diberi: berdasarkan <strong>pintasan-x (punca)</strong>, berdasarkan <strong>verteks</strong>, atau berdasarkan <strong>tiga titik sebarang</strong> yang dilalui graf.</> : language === "zh-CN" ? <>根据已知信息的不同，主要有三种方法：根据<strong>与x轴的交点（根）</strong>、根据<strong>顶点</strong>，或者根据<strong>图像经过的任意三个点</strong>。</> : language === "ru" ? <>Есть три основных способа, в зависимости от того, что дано: по <strong>точкам пересечения с осью x (корням)</strong>, по <strong>вершине</strong> или по <strong>трём произвольным точкам</strong>, через которые проходит график.</> : language === "en"
                    ? <>There are three main methods depending on what information is given: based on the <strong>x-intercepts (roots)</strong>, based on the <strong>vertex</strong>, or based on <strong>three arbitrary points</strong> the graph passes through.</>
                    : language === "ja"
                    ? <>与えられた情報に応じて3つの主な方法があります：<strong>x切片（根）</strong>に基づく方法、<strong>頂点</strong>に基づく方法、またはグラフが通る<strong>任意の3点</strong>に基づく方法です。</>
                    : <>Ada tiga cara utama menyusun fungsi kuadrat, tergantung informasi yang diberikan: berdasarkan <strong>titik potong sumbu-x</strong>, berdasarkan <strong>titik puncak</strong>, atau berdasarkan <strong>tiga titik sembarang</strong> yang dilalui grafik.</>}
                </p>
                <Box color="yellow">
                  <p className="font-body text-sm">
                    {language === "ms-MY" ? <><strong>💡 Pandangan Utama:</strong> Sentiasa ada satu pemalar bebas (biasanya dilambangkan <InlineMath math="a" />) yang ditentukan dengan menggantikan satu titik tambahan yang diketahui!</> : language === "zh-CN" ? <><strong>💡 关键提示：</strong> 总有一个待定常数（通常记作 <InlineMath math="a" />），它可以通过代入另一个已知点来确定！</> : language === "ru" ? <><strong>💡 Важное замечание:</strong> Всегда остаётся одна неизвестная постоянная (обычно её обозначают <InlineMath math="a" />) — она находится подстановкой ещё одной известной точки!</> : language === "en"
                      ? <><strong>💡 Key Insight:</strong> There is always a free constant (usually denoted <InlineMath math="a" />) that is determined by substituting an additional known point!</>
                      : language === "ja"
                      ? <><strong>💡 重要ポイント：</strong>常に自由定数（通常 <InlineMath math="a" /> と表す）があり、追加の既知点を代入して決定します！</>
                      : <><strong>💡 Kunci:</strong> Selalu ada konstanta bebas (biasanya dilambangkan <InlineMath math="a" />) yang ditentukan menggunakan titik tambahan yang diketahui!</>}
                  </p>
                </Box>
              </div>
            )}
          </div>

          {/* TEORI */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="teori" icon={<Target className="w-5 h-5" />} iconColor="text-cyan-400"
              title={t.teoriTitle} />
            {expandedSections.includes("teori") && (
              <div className="px-5 pb-5 space-y-4">
                <Box color="purple">
                  <p className="font-body text-sm font-semibold text-purple-300 mb-3">🎯 {t.keySum}</p>
                  <div className="space-y-4">
                    <div>
                      <p className="font-body text-xs font-bold text-green-300 mb-1">{t.m1Label}</p>
                      <Dark><BlockMath math="f(x) = a(x - x_1)(x - x_2)" /></Dark>
                      <p className="font-body text-xs text-white/60">{t.m1Note}</p>
                    </div>
                    <div>
                      <p className="font-body text-xs font-bold text-cyan-300 mb-1">{t.m2Label}</p>
                      <Dark><BlockMath math="f(x) = a(x - h)^2 + k" /></Dark>
                      <p className="font-body text-xs text-white/60">{t.m2Note}</p>
                    </div>
                    <div>
                      <p className="font-body text-xs font-bold text-orange-300 mb-1">{t.m3Label}</p>
                      <Dark><BlockMath math="f(x) = ax^2 + bx + c" /></Dark>
                      <p className="font-body text-xs text-white/60">{t.m3Note}</p>
                    </div>
                  </div>
                </Box>

                <Box color="slate">
                  <p className="font-body text-xs font-semibold text-slate-300 mb-2">📊 {language === "ms-MY" ? "MEMILIH KAEDAH:" : language === "zh-CN" ? "如何选择方法：" : language === "ru" ? "КАК ВЫБРАТЬ СПОСОБ:" : language === "en" ? "CHOOSING A METHOD:" : language === "ja" ? "方法の選択ガイド：" : "PANDUAN MEMILIH CARA:"}</p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs font-body border-collapse">
                      <thead>
                        <tr className="border-b border-slate-600">
                          <th className="text-left py-2 pr-3 text-cyan-300">{t.tableHead1}</th>
                          <th className="text-left py-2 text-yellow-300">{t.tableHead2}</th>
                        </tr>
                      </thead>
                      <tbody className="text-white/70">
                        <tr className="border-b border-slate-700/50"><td className="py-2 pr-3">{t.row1}</td><td className="py-2 text-green-300 font-bold">{t.method} 1</td></tr>
                        <tr className="border-b border-slate-700/50"><td className="py-2 pr-3">{t.row2}</td><td className="py-2 text-cyan-300 font-bold">{t.method} 2</td></tr>
                        <tr className="border-b border-slate-700/50"><td className="py-2 pr-3">{t.row3}</td><td className="py-2 text-cyan-300 font-bold">{t.method} 2</td></tr>
                        <tr><td className="py-2 pr-3">{t.row4}</td><td className="py-2 text-orange-300 font-bold">{t.method} 3</td></tr>
                      </tbody>
                    </table>
                  </div>
                </Box>
              </div>
            )}
          </div>

          {/* CONTOH SOAL */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="contoh" icon={<Calculator className="w-5 h-5" />} iconColor="text-blue-400"
              title={t.contohTitle} />
            {expandedSections.includes("contoh") && (
              <div className="px-5 pb-5 space-y-7">

                <ExampleBlock level="MUDAH" no={1}
                  soal={
                    language === "ms-MY" ? <>Cari fungsi kuadratik yang mempunyai punca <InlineMath math="x_1 = 1" /> dan <InlineMath math="x_2 = 5" /> dan melalui <InlineMath math="(0, 5)" />.</> : language === "zh-CN" ? <>求二次函数，已知它的根为 <InlineMath math="x_1 = 1" /> 和 <InlineMath math="x_2 = 5" />，且图像经过 <InlineMath math="(0, 5)" />。</> : language === "ru" ? <>Найдите квадратичную функцию с корнями <InlineMath math="x_1 = 1" /> и <InlineMath math="x_2 = 5" />, график которой проходит через точку <InlineMath math="(0, 5)" />.</> : language === "en"
                      ? <>Find the quadratic function with roots <InlineMath math="x_1 = 1" /> and <InlineMath math="x_2 = 5" /> that passes through <InlineMath math="(0, 5)" />.</>
                      : language === "ja"
                      ? <><InlineMath math="x_1 = 1" />、<InlineMath math="x_2 = 5" /> を根に持ち、<InlineMath math="(0, 5)" /> を通る二次関数を求めよ。</>
                      : <>Tentukan fungsi kuadrat yang memiliki akar-akar <InlineMath math="x_1 = 1" /> dan <InlineMath math="x_2 = 5" />, dan melalui titik <InlineMath math="(0, 5)" />.</>
                  }
                  pembahasan={<>
                    <p><strong>{language === "ms-MY" ? "Langkah 1:" : language === "zh-CN" ? "步骤1：" : language === "ru" ? "Шаг 1:" : language === "en" ? "Step 1:" : language === "ja" ? "手順1：" : "Langkah 1:"}</strong> {language === "ms-MY" ? "Gunakan bentuk punca:" : language === "zh-CN" ? "使用两根式（交点式）：" : language === "ru" ? "Используем формулу через корни:" : language === "en" ? "Use the root form:" : language === "ja" ? "根の形を使う：" : "Gunakan bentuk dari akar-akar:"}</p>
                    <Dark><BlockMath math="f(x) = a(x - 1)(x - 5)" /></Dark>
                    <p><strong>{language === "ms-MY" ? "Langkah 2:" : language === "zh-CN" ? "步骤2：" : language === "ru" ? "Шаг 2:" : language === "en" ? "Step 2:" : language === "ja" ? "手順2：" : "Langkah 2:"}</strong> {language === "ms-MY" ? "Gantikan titik" : language === "zh-CN" ? "代入点 " : language === "ru" ? "Подставляем точку" : language === "en" ? "Substitute point" : language === "ja" ? "点" : "Substitusi titik"} <InlineMath math="(0, 5)" />{language === "ms-MY" ? ":" : language === "zh-CN" ? "：" : language === "ru" ? ":" : language === "ja" ? "を代入：" : ":"}:</p>
                    <Dark><BlockMath math="5 = a(0-1)(0-5) = a(-1)(-5) = 5a \implies a = 1" /></Dark>
                    <p><strong>{language === "ms-MY" ? "Langkah 3:" : language === "zh-CN" ? "步骤3：" : language === "ru" ? "Шаг 3:" : language === "en" ? "Step 3:" : language === "ja" ? "手順3：" : "Langkah 3:"}</strong> {language === "ms-MY" ? "Kembangkan:" : language === "zh-CN" ? "展开：" : language === "ru" ? "Раскрываем скобки:" : language === "en" ? "Expand:" : language === "ja" ? "展開：" : "Ekspansikan:"}</p>
                    <Dark><BlockMath math="f(x) = (x-1)(x-5) = x^2 - 6x + 5" /></Dark>
                    <p>✅ <InlineMath math="f(x) = x^2 - 6x + 5" /></p>
                  </>}
                />

                <ExampleBlock level="MUDAH" no={2}
                  soal={
                    language === "ms-MY" ? <>Cari fungsi kuadratik yang mempunyai verteks <InlineMath math="(3, -4)" /> dan melalui <InlineMath math="(5, 0)" />.</> : language === "zh-CN" ? <>求顶点为 <InlineMath math="(3, -4)" /> 且经过 <InlineMath math="(5, 0)" /> 的二次函数。</> : language === "ru" ? <>Найдите квадратичную функцию с вершиной <InlineMath math="(3, -4)" />, график которой проходит через точку <InlineMath math="(5, 0)" />.</> : language === "en"
                      ? <>Find the quadratic function with vertex <InlineMath math="(3, -4)" /> that passes through <InlineMath math="(5, 0)" />.</>
                      : language === "ja"
                      ? <>頂点が <InlineMath math="(3, -4)" /> で <InlineMath math="(5, 0)" /> を通る二次関数を求めよ。</>
                      : <>Susun fungsi kuadrat yang titik puncaknya <InlineMath math="(3, -4)" /> dan melalui titik <InlineMath math="(5, 0)" />.</>
                  }
                  pembahasan={<>
                    <p><strong>{language === "ms-MY" ? "Langkah 1:" : language === "zh-CN" ? "步骤1：" : language === "ru" ? "Шаг 1:" : language === "en" ? "Step 1:" : language === "ja" ? "手順1：" : "Langkah 1:"}</strong> {language === "ms-MY" ? "Gunakan bentuk verteks dengan" : language === "zh-CN" ? "使用顶点式，其中" : language === "ru" ? "Используем вершинную форму, где" : language === "en" ? "Use vertex form with" : language === "ja" ? "頂点形式を使う（" : "Gunakan bentuk vertex dengan"} <InlineMath math="h = 3,\; k = -4" />{language === "ms-MY" ? ":" : language === "zh-CN" ? "：" : language === "ru" ? ":" : language === "ja" ? "）：" : ":"}:</p>
                    <Dark><BlockMath math="f(x) = a(x - 3)^2 - 4" /></Dark>
                    <p><strong>{language === "ms-MY" ? "Langkah 2:" : language === "zh-CN" ? "步骤2：" : language === "ru" ? "Шаг 2:" : language === "en" ? "Step 2:" : language === "ja" ? "手順2：" : "Langkah 2:"}</strong> {language === "ms-MY" ? "Gantikan titik" : language === "zh-CN" ? "代入点 " : language === "ru" ? "Подставляем точку" : language === "en" ? "Substitute point" : language === "ja" ? "点" : "Substitusi titik"} <InlineMath math="(5, 0)" />{language === "ms-MY" ? ":" : language === "zh-CN" ? "：" : language === "ru" ? ":" : language === "ja" ? "を代入：" : ":"}:</p>
                    <Dark><BlockMath math="0 = a(5-3)^2 - 4 = 4a - 4 \implies a = 1" /></Dark>
                    <p><strong>{language === "ms-MY" ? "Langkah 3:" : language === "zh-CN" ? "步骤3：" : language === "ru" ? "Шаг 3:" : language === "en" ? "Step 3:" : language === "ja" ? "手順3：" : "Langkah 3:"}</strong> {language === "ms-MY" ? "Kembangkan:" : language === "zh-CN" ? "展开：" : language === "ru" ? "Раскрываем скобки:" : language === "en" ? "Expand:" : language === "ja" ? "展開：" : "Ekspansikan:"}</p>
                    <Dark><BlockMath math="f(x) = (x-3)^2 - 4 = x^2 - 6x + 9 - 4 = x^2 - 6x + 5" /></Dark>
                    <p>✅ <InlineMath math="f(x) = x^2 - 6x + 5" /></p>
                  </>}
                />

                <ExampleBlock level="SEDANG" no={3}
                  soal={
                    language === "ms-MY" ? <>Satu fungsi kuadratik melalui <InlineMath math="(0, 2)" />, <InlineMath math="(1, 0)" />, dan <InlineMath math="(-2, 0)" />. Cari fungsi itu.</> : language === "zh-CN" ? <>一个二次函数的图像经过 <InlineMath math="(0, 2)" />、<InlineMath math="(1, 0)" /> 和 <InlineMath math="(-2, 0)" />。求这个函数。</> : language === "ru" ? <>График квадратичной функции проходит через точки <InlineMath math="(0, 2)" />, <InlineMath math="(1, 0)" />и <InlineMath math="(-2, 0)" />. Найдите эту функцию.</> : language === "en"
                      ? <>A quadratic function passes through <InlineMath math="(0, 2)" />, <InlineMath math="(1, 0)" />, and <InlineMath math="(-2, 0)" />. Find the function.</>
                      : language === "ja"
                      ? <>二次関数が <InlineMath math="(0, 2)" />、<InlineMath math="(1, 0)" />、<InlineMath math="(-2, 0)" /> を通るとき、その関数を求めよ。</>
                      : <>Grafik fungsi kuadrat melalui titik <InlineMath math="(0, 2)" />, <InlineMath math="(1, 0)" />, dan <InlineMath math="(-2, 0)" />. Susunlah fungsi kuadrat tersebut.</>
                  }
                  pembahasan={<>
                    <p>{language === "ms-MY" ? <>Daripada <InlineMath math="(1,0)" /> dan <InlineMath math="(-2,0)" /> → puncanya ialah <InlineMath math="x_1 = 1" /> dan <InlineMath math="x_2 = -2" /></> : language === "zh-CN" ? <>由 <InlineMath math="(1,0)" /> 和 <InlineMath math="(-2,0)" /> 可知，根为 <InlineMath math="x_1 = 1" /> 和 <InlineMath math="x_2 = -2" /></> : language === "ru" ? <>Из точек <InlineMath math="(1,0)" /> и <InlineMath math="(-2,0)" />получаем: корни <InlineMath math="x_1 = 1" /> и <InlineMath math="x_2 = -2" /></> : language === "en"
                      ? <>From <InlineMath math="(1,0)" /> and <InlineMath math="(-2,0)" /> → roots are <InlineMath math="x_1 = 1" /> and <InlineMath math="x_2 = -2" /></>
                      : language === "ja"
                      ? <><InlineMath math="(1,0)" /> と <InlineMath math="(-2,0)" /> から → 根は <InlineMath math="x_1 = 1" />、<InlineMath math="x_2 = -2" /></>
                      : <>Dari titik <InlineMath math="(1,0)" /> dan <InlineMath math="(-2,0)" /> → akar-akar adalah <InlineMath math="x_1 = 1" /> dan <InlineMath math="x_2 = -2" /></>}</p>
                    <Dark><BlockMath math="f(x) = a(x-1)(x+2)" /></Dark>
                    <p>{language === "ms-MY" ? "Gantikan titik" : language === "zh-CN" ? "代入点 " : language === "ru" ? "Подставляем точку" : language === "en" ? "Substitute point" : language === "ja" ? "点" : "Substitusi titik"} <InlineMath math="(0,2)" />{language === "ms-MY" ? ":" : language === "zh-CN" ? "：" : language === "ru" ? ":" : language === "ja" ? "を代入：" : ":"}:</p>
                    <Dark><BlockMath math="2 = a(0-1)(0+2) = -2a \implies a = -1" /></Dark>
                    <Dark><BlockMath math="f(x) = -(x-1)(x+2) = -(x^2 + x - 2) = -x^2 - x + 2" /></Dark>
                    <p>✅ <InlineMath math="f(x) = -x^2 - x + 2" /></p>
                  </>}
                />

                <ExampleBlock level="SEDANG" no={4}
                  soal={
                    language === "ms-MY" ? <>Cari fungsi kuadratik yang mempunyai paksi simetri <InlineMath math="x = 2" />, nilai optimum <InlineMath math="3" />, dan melalui <InlineMath math="(4, -5)" />.</> : language === "zh-CN" ? <>求二次函数，已知对称轴为 <InlineMath math="x = 2" />，最值为 <InlineMath math="3" />，且图像经过 <InlineMath math="(4, -5)" />。</> : language === "ru" ? <>Найдите квадратичную функцию с осью симметрии <InlineMath math="x = 2" />, экстремальным значением <InlineMath math="3" />, график которой проходит через точку <InlineMath math="(4, -5)" />.</> : language === "en"
                      ? <>Find the quadratic function with axis of symmetry <InlineMath math="x = 2" />, optimum value <InlineMath math="3" />, that passes through <InlineMath math="(4, -5)" />.</>
                      : language === "ja"
                      ? <>対称軸 <InlineMath math="x = 2" />、最適値 <InlineMath math="3" /> を持ち、<InlineMath math="(4, -5)" /> を通る二次関数を求めよ。</>
                      : <>Susun fungsi kuadrat yang memiliki sumbu simetri <InlineMath math="x = 2" />, nilai optimum <InlineMath math="3" />, dan melalui titik <InlineMath math="(4, -5)" />.</>
                  }
                  pembahasan={<>
                    <p>{language === "ms-MY" ? <>Paksi simetri <InlineMath math="x = 2" /> dan nilai optimum <InlineMath math="3" /> → verteks <InlineMath math="(2, 3)" /></> : language === "zh-CN" ? <>对称轴 <InlineMath math="x = 2" /> 且最值 <InlineMath math="3" /> → 顶点 <InlineMath math="(2, 3)" /></> : language === "ru" ? <>Ось симметрии <InlineMath math="x = 2" /> и экстремальное значение <InlineMath math="3" />→ вершина <InlineMath math="(2, 3)" /></> : language === "en"
                      ? <>Axis of symmetry <InlineMath math="x = 2" /> and optimum value <InlineMath math="3" /> → vertex <InlineMath math="(2, 3)" /></>
                      : language === "ja"
                      ? <>対称軸 <InlineMath math="x = 2" /> と最適値 <InlineMath math="3" /> → 頂点 <InlineMath math="(2, 3)" /></>
                      : <>Sumbu simetri <InlineMath math="x = 2" /> dan nilai optimum <InlineMath math="3" /> → titik puncak <InlineMath math="(2, 3)" /></>}</p>
                    <Dark><BlockMath math="f(x) = a(x-2)^2 + 3" /></Dark>
                    <p>{language === "ms-MY" ? "Gantikan titik" : language === "zh-CN" ? "代入点 " : language === "ru" ? "Подставляем точку" : language === "en" ? "Substitute point" : language === "ja" ? "点" : "Substitusi titik"} <InlineMath math="(4, -5)" />{language === "ms-MY" ? ":" : language === "zh-CN" ? "：" : language === "ru" ? ":" : language === "ja" ? "を代入：" : ":"}:</p>
                    <Dark><BlockMath math="-5 = a(4-2)^2 + 3 = 4a + 3 \implies 4a = -8 \implies a = -2" /></Dark>
                    <Dark><BlockMath math="f(x) = -2(x-2)^2 + 3 = -2x^2 + 8x - 8 + 3 = -2x^2 + 8x - 5" /></Dark>
                    <p>✅ <InlineMath math="f(x) = -2x^2 + 8x - 5" /></p>
                  </>}
                />

                <ExampleBlock level="SULIT" no={5}
                  soal={
                    language === "ms-MY" ? <>Cari fungsi kuadratik yang melalui tiga titik: <InlineMath math="A(-1, 6)" />, <InlineMath math="B(1, 2)" />, <InlineMath math="C(3, 6)" />.</> : language === "zh-CN" ? <>求经过以下三个点的二次函数：<InlineMath math="A(-1, 6)" />，<InlineMath math="B(1, 2)" />，<InlineMath math="C(3, 6)" />。</> : language === "ru" ? <>Найдите квадратичную функцию, график которой проходит через три точки: <InlineMath math="A(-1, 6)" />, <InlineMath math="B(1, 2)" />, <InlineMath math="C(3, 6)" />.</> : language === "en"
                      ? <>Find the quadratic function passing through three points: <InlineMath math="A(-1, 6)" />, <InlineMath math="B(1, 2)" />, <InlineMath math="C(3, 6)" />.</>
                      : language === "ja"
                      ? <>3点 <InlineMath math="A(-1, 6)" />、<InlineMath math="B(1, 2)" />、<InlineMath math="C(3, 6)" /> を通る二次関数を求めよ。</>
                      : <>Susun fungsi kuadrat yang melalui tiga titik: <InlineMath math="A(-1, 6)" />, <InlineMath math="B(1, 2)" />, <InlineMath math="C(3, 6)" />.</>
                  }
                  pembahasan={<>
                    <p>{language === "ms-MY" ? "Gunakan" : language === "zh-CN" ? "使用" : language === "ru" ? "Используем" : language === "en" ? "Use" : language === "ja" ? "" : "Gunakan"} <InlineMath math="f(x) = ax^2 + bx + c" />{language === "ms-MY" ? ". Gantikan ketiga-tiga titik:" : language === "zh-CN" ? "。代入全部三个点：" : language === "ru" ? ". Подставляем все три точки:" : language === "en" ? ". Substitute all three points:" : language === "ja" ? "を使う。3点を代入：" : ". Substitusi ketiga titik:"}</p>
                    <Dark>
                      <p className="text-sm">{language === "ms-MY" ? "Daripada" : language === "zh-CN" ? "由" : language === "ru" ? "Из" : language === "en" ? "From" : language === "ja" ? "" : "Dari"} A(-1,6){language === "ms-MY" ? ":" : language === "zh-CN" ? "：" : language === "ru" ? ":" : language === "ja" ? "から：" : ":"} <InlineMath math="a - b + c = 6 \quad \cdots (1)" /></p>
                      <p className="text-sm mt-1">{language === "ms-MY" ? "Daripada" : language === "zh-CN" ? "由" : language === "ru" ? "Из" : language === "en" ? "From" : language === "ja" ? "" : "Dari"} B(1,2){language === "ms-MY" ? ":" : language === "zh-CN" ? "：" : language === "ru" ? ":" : language === "ja" ? "から：" : ":"} <InlineMath math="a + b + c = 2 \quad \cdots (2)" /></p>
                      <p className="text-sm mt-1">{language === "ms-MY" ? "Daripada" : language === "zh-CN" ? "由" : language === "ru" ? "Из" : language === "en" ? "From" : language === "ja" ? "" : "Dari"} C(3,6){language === "ms-MY" ? ":" : language === "zh-CN" ? "：" : language === "ru" ? ":" : language === "ja" ? "から：" : ":"} <InlineMath math="9a + 3b + c = 6 \quad \cdots (3)" /></p>
                    </Dark>
                    <p><strong>(2) - (1):</strong> <InlineMath math="2b = -4 \implies b = -2" /></p>
                    <p><strong>(2) + (1):</strong> <InlineMath math="2a + 2c = 8 \implies a + c = 4 \quad \cdots (4)" /></p>
                    <p><strong>{language === "ms-MY" ? "Gantikan b=−2 ke dalam (3):" : language === "zh-CN" ? "将 b=−2 代入 (3)：" : language === "ru" ? "Подставляем b=−2 в (3):" : language === "en" ? "Sub b=−2 into (3):" : language === "ja" ? "b=−2 を(3)に代入：" : "Substitusi b=−2 ke (3):"}</strong> <InlineMath math="9a - 6 + c = 6 \implies 9a + c = 12 \quad \cdots (5)" /></p>
                    <p><strong>(5) - (4):</strong> <InlineMath math="8a = 8 \implies a = 1,\; c = 3" /></p>
                    <p>✅ <InlineMath math="f(x) = x^2 - 2x + 3" /></p>
                  </>}
                />

                <ExampleBlock level="SULIT" no={6}
                  soal={
                    language === "ms-MY" ? <>Fungsi kuadratik <InlineMath math="f" /> mempunyai verteks <InlineMath math="(p, q)" /> dan punca <InlineMath math="x_1" />, <InlineMath math="x_2" />. Buktikan bahawa <InlineMath math="p = \dfrac{x_1 + x_2}{2}" />.</> : language === "zh-CN" ? <>已知二次函数 <InlineMath math="f" /> 的顶点为 <InlineMath math="(p, q)" />，两个根为 <InlineMath math="x_1" />、<InlineMath math="x_2" />。证明 <InlineMath math="p = \dfrac{x_1 + x_2}{2}" />。</> : language === "ru" ? <>У квадратичной функции <InlineMath math="f" /> вершина <InlineMath math="(p, q)" />и корни <InlineMath math="x_1" />, <InlineMath math="x_2" />Докажите, что <InlineMath math="p = \dfrac{x_1 + x_2}{2}" />.</> : language === "en"
                      ? <>A quadratic function <InlineMath math="f" /> has vertex <InlineMath math="(p, q)" /> and roots <InlineMath math="x_1" />, <InlineMath math="x_2" />. Prove that <InlineMath math="p = \dfrac{x_1 + x_2}{2}" />.</>
                      : language === "ja"
                      ? <>二次関数 <InlineMath math="f" /> が頂点 <InlineMath math="(p, q)" /> と根 <InlineMath math="x_1" />、<InlineMath math="x_2" /> を持つとき、<InlineMath math="p = \dfrac{x_1 + x_2}{2}" /> を証明せよ。</>
                      : <>Fungsi kuadrat <InlineMath math="f" /> memiliki titik puncak di <InlineMath math="(p, q)" /> dan akar-akar <InlineMath math="x_1" />, <InlineMath math="x_2" />. Buktikan bahwa <InlineMath math="p = \dfrac{x_1 + x_2}{2}" />.</>
                  }
                  pembahasan={<>
                    <p>{language === "ms-MY" ? "Daripada bentuk pemfaktoran:" : language === "zh-CN" ? "由因式分解式：" : language === "ru" ? "Из разложения на множители:" : language === "en" ? "From the factored form:" : language === "ja" ? "因数形から：" : "Dari bentuk faktor:"} <InlineMath math="f(x) = a(x - x_1)(x - x_2)" /></p>
                    <p>{language === "ms-MY" ? "Kembangkan:" : language === "zh-CN" ? "展开：" : language === "ru" ? "Раскрываем скобки:" : language === "en" ? "Expand:" : language === "ja" ? "展開：" : "Ekspansikan:"} <InlineMath math="f(x) = a[x^2 - (x_1+x_2)x + x_1 x_2]" /></p>
                    <p>{language === "ms-MY" ? "Bandingkan dengan" : language === "zh-CN" ? "与以下式子比较" : language === "ru" ? "Сравним с" : language === "en" ? "Compare with" : language === "ja" ? "" : "Bandingkan dengan"} <InlineMath math="ax^2 + bx + c" />{language === "ms-MY" ? ":" : language === "zh-CN" ? "：" : language === "ru" ? ":" : language === "ja" ? "と比較：" : ":"} <InlineMath math="b = -a(x_1 + x_2)" /></p>
                    <p>{language === "ms-MY" ? "Paksi simetri (koordinat-x verteks):" : language === "zh-CN" ? "对称轴（顶点的横坐标）：" : language === "ru" ? "Ось симметрии (абсцисса вершины):" : language === "en" ? "Axis of symmetry (x-coordinate of vertex):" : language === "ja" ? "対称軸（頂点のx座標）：" : "Sumbu simetri (koordinat-x puncak):"}</p>
                    <Dark><BlockMath math="p = -\frac{b}{2a} = -\frac{-a(x_1+x_2)}{2a} = \frac{x_1 + x_2}{2}" /></Dark>
                    <p>✅ {language === "ms-MY" ? <>Terbukti: verteks terletak tepat di <strong>titik tengah</strong> antara kedua-dua punca! (Sifat simetri parabola)</> : language === "zh-CN" ? <>得证：顶点恰好位于两根的<strong>中点</strong>！（抛物线的对称性质）</> : language === "ru" ? <>Доказано: вершина лежит ровно в <strong>середине</strong> между двумя корнями! (Свойство симметрии параболы)</> : language === "en"
                      ? <>Proved: the vertex lies exactly at the <strong>midpoint</strong> between the two roots! (Symmetry property of the parabola)</>
                      : language === "ja"
                      ? <>証明完了：頂点は2つの根の<strong>中点</strong>に位置する！（放物線の対称性）</>
                      : <>Terbukti: titik puncak berada tepat di <strong>tengah-tengah</strong> antara kedua akar! (Sifat simetri parabola)</>}</p>
                  </>}
                />

              </div>
            )}
          </div>

          <div className="mt-4 text-center">
            <button onClick={() => { playPopSound(); navigate("/buku-animasi-matematika/fungsi-kuadrat"); }}
              className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer font-body flex items-center gap-2 mx-auto">
              <Star className="w-4 h-4" /> {t.backLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenyusunFungsiPage;
