import { useNavigate } from "react-router-dom";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { Target } from "lucide-react";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import { playPopSound } from "@/hooks/useAudio";
import "katex/dist/katex.min.css";
import { InlineMath, BlockMath } from "react-katex";

const id = {
  altitudeFormula: "📘 (c) Rumus Garis Tinggi △ABC Siku-siku di A",
  sideRelation: "📘 (d) Hubungan Rusuk-rusuk dan Garis Tinggi",
  takeaway: "🎯 Ringkasan Intisari",
  noticeAltitude: "Perhatikan △ADB dan △ADC. Keduanya sebangun menghasilkan:",
  altitudeSquare: "Garis tinggi kuadrat = hasil kali dua proyeksi pada sisi miring",
  areaIntro: "Dari dua cara menghitung luas △ABC siku-siku di A:",
  areaWay1: "Cara 1 (alas-tinggi dengan AB dan AC):",
  areaWay2: "Cara 2 (alas-tinggi dengan BC dan AD):",
  equalAreas: "Karena luasnya sama, maka:",
  areaRelation: "alas × tegak = miring × garis tinggi",
  back: "← Kembali ke Kesebangunan dan Kekongruenan",
  to: "ke",
  andThen: "dan",
  sourceWater: "Sumber air",
  squared: "dikuadratkan",
  equalTo: "sama dengan",
  resultShooting: "Hasil semburan",
  twoWays: "dua arah",
  key: "💡 Kunci Hafal:",
  then: ", lalu",
  commaPeriod: ".",
  sprayVerb: "dikuadratkan",
  splashVerb: "dikalikan",
  waterfallStory2: "🌊 Bayangkan air mengalir dari",
  alongBase: "sepanjang alas, lalu di titik",
  flows: "air",
  waterTwoDirections: "menyembur dua arah",
  memorize: ". Itulah cara hafal rumus",
  flowingBase: "mengalir di alas (A→C)",
  splashCDCB: "menyembur dua arah (C→D) dan (C→B)",
  waterfallStory3: "🌊 Bayangkan air mengalir dari",
  alongAltitude: "sepanjang garis tinggi, lalu di titik",
  flowingAltitude: "mengalir di garis tinggi (A→D)",
  splashDBDC: "menyembur dua arah (D→B) dan (D→C)",
  diagramSource2: "A→C mengalir",
  diagramSplash2: "menyembur busur ① ke D  dan  busur ② ke B",
  diagramSource3: "A→D mengalir (garis tinggi)",
  diagramSplash3: "menyembur busur ① ke B  dan  busur ② ke C",
  diagramFormulaMeaning: "kuadrat sumber  =  semburan ① × semburan ②",
  altitudeCaption: "Garis Tinggi ke Sisi Miring:",
  relationCaption: "Hubungan Rusuk &amp; Tinggi:",
  waterfallB: "💧 Teknik Air Terjun (b) — AC² = CD × CB",
  waterfallC: "💧 Teknik Air Terjun (c) — AD² = DB × DC",
  waterfallStory1: "🌊 Bayangkan air menyemprot dari",
  throughVertical: "melewati sisi tegak, lalu di titik",
  waterFlows: "air langsung",
  twoDirections: "menyembur dua arah terpisah",
  directTo: "langsung ke",
  memoryFormula1: ". Itulah cara hafal rumus",
  diagramSource1: "A→B menyemprot",
  diagramSplash1: "menyembur busur ① ke D  dan  busur ② ke C",
  resultSplash: "Hasil muncrat",
  rememberWater: "Ingat arah air —",
  sprayUp: "menyemprot naik (A→B)",
  splashTwo: "muncrat dua arah (B→D) dan (B→C)",
  waterfallA: "💧 Teknik Air Terjun (a) — AB² = BD × BC",

};
type T = typeof id;
const en: T = { altitudeFormula: "📘 (c) Altitude Formula for Right Triangle △ABC at A", sideRelation: "📘 (d) Relationship Between the Sides and the Altitude",
  takeaway: "🎯 Key Idea", noticeAltitude: "△ADB and △ADC are similar, giving:", altitudeSquare: "Altitude squared = product of the two projections on the hypotenuse",
  areaIntro: "There are two ways to calculate the area of right triangle △ABC at A:", areaWay1: "Method 1 (base and height using AB and AC):", areaWay2: "Method 2 (base and height using BC and AD):", equalAreas: "Since the areas are equal:", areaRelation: "base × vertical leg = hypotenuse × altitude", back: "← Back to Similarity and Congruence", to: "to", andThen: "and", sourceWater: "Water source", squared: "squared", equalTo: "equals", resultShooting: "Water streams", twoWays: "two directions", key: "💡 Key idea:", then: ", then", commaPeriod: ".", sprayVerb: "is squared", splashVerb: "are multiplied", waterfallStory2: "🌊 Imagine water flowing from", alongBase: "along the base, then at point", flows: "the water", waterTwoDirections: "splits into two streams", memorize: ". This helps you remember the formula", flowingBase: "flows along the base (A→C)", splashCDCB: "splits toward D (C→D) and B (C→B)", waterfallStory3: "🌊 Imagine water flowing from", alongAltitude: "along the altitude, then at point", flowingAltitude: "flows along the altitude (A→D)", splashDBDC: "splits toward B (D→B) and C (D→C)", diagramSource2: "A→C flows", diagramSplash2: "splits along arc ① to D and arc ② to B", diagramSource3: "A→D flows (altitude)", diagramSplash3: "splits along arc ① to B and arc ② to C", diagramFormulaMeaning: "source squared = stream ① × stream ②", altitudeCaption: "Altitude to the hypotenuse:", relationCaption: "Relationship between sides &amp; altitude:", waterfallB: "💧 Waterfall Method (b) — AC² = CD × CB", waterfallC: "💧 Waterfall Method (c) — AD² = DB × DC",
  waterfallStory1: "🌊 Imagine water spraying from",
  throughVertical: "up the vertical leg, then at point",
  waterFlows: "the water immediately",
  twoDirections: "splits into two streams",
  directTo: "straight to",
  memoryFormula1: ". This helps you remember the formula",
  diagramSource1: "A→B sprays",
  diagramSplash1: "splits along arc ① to D and arc ② to C",
  resultSplash: "Water streams",
  rememberWater: "Remember the water's path —",
  sprayUp: "sprays upward (A→B)",
  splashTwo: "splits toward D (B→D) and C (B→C)",
  waterfallA: "💧 Waterfall Method (a) — AB² = BD × BC",

};
const msMY: T = { altitudeFormula: "📘 (c) Rumus Garis Tinggi △ABC Bersudut Tegak di A", sideRelation: "📘 (d) Hubungan Sisi dengan Garis Tinggi",
  takeaway: "🎯 Inti Pati", noticeAltitude: "△ADB dan △ADC serupa, maka:", altitudeSquare: "Kuasa dua garis tinggi = hasil darab dua unjuran pada hipotenus",
  areaIntro: "Luas △ABC bersudut tegak di A boleh dikira dengan dua cara:", areaWay1: "Cara 1 (tapak dan tinggi menggunakan AB dan AC):", areaWay2: "Cara 2 (tapak dan tinggi menggunakan BC dan AD):", equalAreas: "Oleh sebab luasnya sama:", areaRelation: "tapak × kaki tegak = hipotenus × garis tinggi", back: "← Kembali ke Keserupaan dan Kekongruenan", to: "ke", andThen: "dan", sourceWater: "Sumber air", squared: "dikuasa duakan", equalTo: "bersamaan", resultShooting: "Aliran air", twoWays: "dua arah", key: "💡 Kunci Ingatan:", then: ", kemudian", commaPeriod: ".", sprayVerb: "dikuasa duakan", splashVerb: "didarabkan", waterfallStory2: "🌊 Bayangkan air mengalir dari", alongBase: "sepanjang tapak, kemudian di titik", flows: "air", waterTwoDirections: "berpecah kepada dua aliran", memorize: ". Ini cara mengingati rumus", flowingBase: "mengalir di tapak (A→C)", splashCDCB: "berpecah ke D (C→D) dan B (C→B)", waterfallStory3: "🌊 Bayangkan air mengalir dari", alongAltitude: "sepanjang garis tinggi, kemudian di titik", flowingAltitude: "mengalir di garis tinggi (A→D)", splashDBDC: "berpecah ke B (D→B) dan C (D→C)", diagramSource2: "A→C mengalir", diagramSplash2: "mengalir pada lengkung ① ke D dan lengkung ② ke B", diagramSource3: "A→D mengalir (garis tinggi)", diagramSplash3: "mengalir pada lengkung ① ke B dan lengkung ② ke C", diagramFormulaMeaning: "kuasa dua sumber = aliran ① × aliran ②", altitudeCaption: "Garis tinggi ke hipotenus:", relationCaption: "Hubungan sisi &amp; garis tinggi:", waterfallB: "💧 Teknik Air Terjun (b) — AC² = CD × CB", waterfallC: "💧 Teknik Air Terjun (c) — AD² = DB × DC",
  waterfallStory1: "🌊 Bayangkan air memancut dari",
  throughVertical: "naik sepanjang kaki tegak, kemudian di titik",
  waterFlows: "air terus",
  twoDirections: "berpecah kepada dua aliran",
  directTo: "terus ke",
  memoryFormula1: ". Ini cara mengingati rumus",
  diagramSource1: "A→B memancut",
  diagramSplash1: "mengalir pada lengkung ① ke D dan lengkung ② ke C",
  resultSplash: "Aliran air",
  rememberWater: "Ingat laluan air —",
  sprayUp: "memancut ke atas (A→B)",
  splashTwo: "berpecah ke D (B→D) dan C (B→C)",
  waterfallA: "💧 Teknik Air Terjun (a) — AB² = BD × BC",

};
const ja: T = { altitudeFormula: "📘 (c) Aが直角の△ABCの高さの公式", sideRelation: "📘 (d) 辺と高さの関係", takeaway: "🎯 要点", noticeAltitude: "△ADBと△ADCは相似なので：", altitudeSquare: "高さの2乗 = 斜辺上の2つの射影の積",
  areaIntro: "Aが直角の△ABCの面積は、次の2通りで求められます：", areaWay1: "方法1（ABとACを底辺と高さとして使う）：", areaWay2: "方法2（BCとADを底辺と高さとして使う）：", equalAreas: "面積は等しいので：", areaRelation: "底辺 × 垂直な脚 = 斜辺 × 高さ", back: "← 相似と合同に戻る", to: "へ", andThen: "そして", sourceWater: "水の出発点", squared: "2乗", equalTo: "等しい", resultShooting: "水の流れ", twoWays: "2方向", key: "💡 覚え方：", then: "、続いて", commaPeriod: "。", sprayVerb: "2乗する", splashVerb: "掛け合わせる", waterfallStory2: "🌊 水が", alongBase: "底辺を流れ、点", flows: "水は", waterTwoDirections: "2方向に分かれる", memorize: "と想像しましょう。公式を覚えるイメージです：", flowingBase: "底辺を流れる (A→C)", splashCDCB: "D (C→D) と B (C→B) に分かれる", waterfallStory3: "🌊 水が", alongAltitude: "高さに沿って流れ、点", flowingAltitude: "高さに沿って流れる (A→D)", splashDBDC: "B (D→B) と C (D→C) に分かれる", diagramSource2: "A→Cに流れる", diagramSplash2: "弧①はDへ、弧②はBへ流れる", diagramSource3: "A→Dに流れる（高さ）", diagramSplash3: "弧①はBへ、弧②はCへ流れる", diagramFormulaMeaning: "出発点の2乗 = 流れ① × 流れ②", altitudeCaption: "斜辺への高さ：", relationCaption: "辺と高さの関係：", waterfallB: "💧 滝のイメージ (b) — AC² = CD × CB", waterfallC: "💧 滝のイメージ (c) — AD² = DB × DC",
  waterfallStory1: "🌊 水が",
  throughVertical: "垂直な辺を通って上がり、点",
  waterFlows: "ですぐに",
  twoDirections: "2方向に分かれる",
  directTo: "そのまま",
  memoryFormula1: "と想像しましょう。公式を覚えるイメージです：",
  diagramSource1: "A→Bから噴き出す",
  diagramSplash1: "弧①はDへ、弧②はCへ流れる",
  resultSplash: "水の流れ",
  rememberWater: "水の流れを思い出そう —",
  sprayUp: "上に噴き出す (A→B)",
  splashTwo: "D (B→D) と C (B→C) に分かれる",
  waterfallA: "💧 滝のイメージ (a) — AB² = BD × BC",

};
const zhCN: T = { altitudeFormula: "📘 (c) △ABC在A处为直角时的高线公式", sideRelation: "📘 (d) 边与高线的关系", takeaway: "🎯 核心要点", noticeAltitude: "△ADB和△ADC相似，因此：", altitudeSquare: "高的平方 = 斜边上两个射影的乘积",
  areaIntro: "△ABC在A处为直角，其面积有两种计算方法：", areaWay1: "方法1（以AB和AC作为底和高）：", areaWay2: "方法2（以BC和AD作为底和高）：", equalAreas: "两种方法的面积相等，因此：", areaRelation: "底边 × 竖直直角边 = 斜边 × 高", back: "← 返回相似与全等", to: "流向", andThen: "以及", sourceWater: "水源", squared: "平方", equalTo: "等于", resultShooting: "水流", twoWays: "两个方向", key: "💡 记忆要点：", then: "，接着", commaPeriod: "。", sprayVerb: "平方", splashVerb: "相乘", waterfallStory2: "🌊 想象水从", alongBase: "沿底边流动，到达点", flows: "水", waterTwoDirections: "分成两股", memorize: "。用这个画面记住公式：", flowingBase: "沿底边流动 (A→C)", splashCDCB: "分向D (C→D) 和B (C→B)", waterfallStory3: "🌊 想象水从", alongAltitude: "沿高线流动，到达点", flowingAltitude: "沿高线流动 (A→D)", splashDBDC: "分向B (D→B) 和C (D→C)", diagramSource2: "A→C流动", diagramSplash2: "弧线①流向D，弧线②流向B", diagramSource3: "A→D流动（高线）", diagramSplash3: "弧线①流向B，弧线②流向C", diagramFormulaMeaning: "水源的平方 = 水流① × 水流②", altitudeCaption: "斜边上的高：", relationCaption: "边与高的关系：", waterfallB: "💧 瀑布记忆法 (b) — AC² = CD × CB", waterfallC: "💧 瀑布记忆法 (c) — AD² = DB × DC",
  waterfallStory1: "🌊 想象水从",
  throughVertical: "沿竖直边向上喷，到达点",
  waterFlows: "后，水立刻",
  twoDirections: "分成两股",
  directTo: "直接流向",
  memoryFormula1: "。用这个画面记住公式：",
  diagramSource1: "A→B喷水",
  diagramSplash1: "弧线①流向D，弧线②流向C",
  resultSplash: "水流",
  rememberWater: "记住水流方向——",
  sprayUp: "向上喷出 (A→B)",
  splashTwo: "分向D (B→D) 和C (B→C)",
  waterfallA: "💧 瀑布记忆法 (a) — AB² = BD × BC",

};
const ru: T = { altitudeFormula: "📘 (c) Формула высоты △ABC с прямым углом A", sideRelation: "📘 (d) Связь сторон и высоты", takeaway: "🎯 Главное", noticeAltitude: "△ADB и △ADC подобны, откуда:", altitudeSquare: "Квадрат высоты = произведение двух проекций на гипотенузу",
  areaIntro: "Площадь △ABC с прямым углом A можно найти двумя способами:", areaWay1: "Способ 1 (основание и высота AB и AC):", areaWay2: "Способ 2 (основание и высота BC и AD):", equalAreas: "Площади равны, значит:", areaRelation: "основание × вертикальный катет = гипотенуза × высота", back: "← Назад к подобию и конгруэнтности", to: "к", andThen: "и", sourceWater: "Источник воды", squared: "в квадрате", equalTo: "равно", resultShooting: "Потоки воды", twoWays: "в двух направлениях", key: "💡 Как запомнить:", then: ", затем", commaPeriod: ".", sprayVerb: "возводится в квадрат", splashVerb: "перемножаются", waterfallStory2: "🌊 Представьте, что вода течёт от", alongBase: "по основанию и в точке", flows: "вода", waterTwoDirections: "разделяется на два потока", memorize: ". Так проще запомнить формулу:", flowingBase: "течёт по основанию (A→C)", splashCDCB: "разделяется к D (C→D) и B (C→B)", waterfallStory3: "🌊 Представьте, что вода течёт от", alongAltitude: "по высоте и в точке", flowingAltitude: "течёт по высоте (A→D)", splashDBDC: "разделяется к B (D→B) и C (D→C)", diagramSource2: "Вода течёт A→C", diagramSplash2: "поток ① по дуге к D, поток ② по дуге к B", diagramSource3: "Вода течёт A→D (высота)", diagramSplash3: "поток ① по дуге к B, поток ② по дуге к C", diagramFormulaMeaning: "квадрат источника = поток ① × поток ②", altitudeCaption: "Высота к гипотенузе:", relationCaption: "Связь сторон и высоты:", waterfallB: "💧 Метод водопада (b) — AC² = CD × CB", waterfallC: "💧 Метод водопада (c) — AD² = DB × DC",
  waterfallStory1: "🌊 Представьте, что вода бьёт из",
  throughVertical: "вверх по вертикальному катету и в точке",
  waterFlows: "вода сразу",
  twoDirections: "разделяется на два потока",
  directTo: "прямо к",
  memoryFormula1: ". Так проще запомнить формулу:",
  diagramSource1: "Вода бьёт A→B",
  diagramSplash1: "поток ① по дуге к D, поток ② по дуге к C",
  resultSplash: "Потоки воды",
  rememberWater: "Проследите путь воды —",
  sprayUp: "бьёт вверх (A→B)",
  splashTwo: "разделяется к D (B→D) и C (B→C)",
  waterfallA: "💧 Метод водопада (a) — AB² = BD × BC",

};
const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, T>;
/* ── DIAGRAMS ──
   △ABC siku-siku di A, AB VERTIKAL, AC HORIZONTAL.
   B = kiri atas, A = kiri bawah (AB vertikal), C = kanan bawah (AC horizontal).
   BC = sisi miring (hipotenusa, diagonal). AD ⊥ BC, D pada BC.
   Koordinat: B=(55,22), A=(55,182), C=(175,182)
   AB=160 (vertikal), AC=120 (horizontal), BC=200, AD=96, BD=128, DC=72  (3-4-5 × 40)
   BC_unit = (C-B)/|BC| = (120,160)/200 = (0.6,0.8)
   t = (A-B)·BC_unit = (0,160)·(0.6,0.8) = 128
   D = B + 128*(0.6,0.8) = (55+76.8, 22+102.4) = (131.8,124.4) ≈ (132,124)
──────────────────────────────────────────── */

/* Sudut siku-siku di A=(55,182): AB ke atas (0,-1), AC ke kanan (1,0) → kotak axis-aligned */
const RightAngleA = () => (
  <path d="M 55,173 L 64,173 L 64,182" fill="none" stroke="#f97316" strokeWidth="1.5"/>
);

/* Sudut siku-siku di D=(132,124): AD⊥BC
   DA_unit (D→A) = (55-132,182-124)/96 = (-76.8,57.6)/96 = (-0.8,0.6)
   BC_unit = (0.6,0.8), s=8 */
const RightAngleD = () => {
  const s = 8;
  const p1 = { x: 132 + s*(-0.8), y: 124 + s*(0.6)  };  // toward A
  const p2 = { x: 132 + s*(0.6),  y: 124 + s*(0.8)  };  // along BC
  const corner = { x: p1.x + s*(0.6), y: p1.y + s*(0.8) };
  return <path d={`M ${p1.x.toFixed(1)},${p1.y.toFixed(1)} L ${corner.x.toFixed(1)},${corner.y.toFixed(1)} L ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`} fill="none" stroke="#facc15" strokeWidth="1.5"/>;
};

const DiagramGarisTinggi = ({ t }: { t: T }) => (
  <svg viewBox="0 0 260 242" className="w-full max-w-sm mx-auto">
    <polygon points="55,182 55,22 132,124"  fill="#facc15" fillOpacity="0.10" stroke="none"/>
    <polygon points="55,182 175,182 132,124" fill="#facc15" fillOpacity="0.10" stroke="none"/>
    <polygon points="55,22 55,182 175,182" fill="none" stroke="#22c55e" strokeWidth="2"/>
    <line x1="55" y1="182" x2="132" y2="124" stroke="#facc15" strokeWidth="2" strokeDasharray="5,3"/>
    <RightAngleA />
    <RightAngleD />
    <text x="36"  y="20"  fontSize="12" fill="#86efac" fontWeight="bold">B</text>
    <text x="36"  y="197" fontSize="12" fill="#86efac" fontWeight="bold">A</text>
    <text x="178" y="197" fontSize="12" fill="#86efac" fontWeight="bold">C</text>
    <text x="136" y="120" fontSize="11" fill="#fde68a" fontWeight="bold">D</text>
    <rect x="3" y="208" width="254" height="30" rx="4" fill="#0f172a" stroke="#22c55e" strokeWidth="1"/>
    <text x="130" y="220" textAnchor="middle" fontSize="12" fill="#fde68a" fontWeight="bold">{t.altitudeCaption}</text>
    <text x="130" y="235" textAnchor="middle" fontSize="12" fill="#22c55e" fontWeight="bold">AD² = BD × DC</text>
  </svg>
);

const DiagramHubunganRusuk = ({ t }: { t: T }) => (
  <svg viewBox="0 0 260 242" className="w-full max-w-sm mx-auto">
    {/* Shading seluruh segitiga */}
    <polygon points="55,22 55,182 175,182" fill="#f97316" fillOpacity="0.12" stroke="none"/>
    {/* Sisi AB (tegak) — kuning */}
    <line x1="55" y1="22" x2="55" y2="182" stroke="#facc15" strokeWidth="3"/>
    {/* Sisi AC (alas) — hijau */}
    <line x1="55" y1="182" x2="175" y2="182" stroke="#4ade80" strokeWidth="3"/>
    {/* Sisi BC (miring) — biru */}
    <line x1="55" y1="22" x2="175" y2="182" stroke="#60a5fa" strokeWidth="3"/>
    {/* Garis tinggi AD — oranye putus-putus */}
    <line x1="55" y1="182" x2="132" y2="124" stroke="#f97316" strokeWidth="2.5" strokeDasharray="5,3"/>
    <RightAngleA />
    <RightAngleD />
    {/* Label sisi */}
    <text x="38"  y="108" fontSize="11" fill="#facc15" fontWeight="bold" textAnchor="middle">AB</text>
    <text x="115" y="197" fontSize="11" fill="#4ade80" fontWeight="bold" textAnchor="middle">AC</text>
    <text x="122" y="95"  fontSize="11" fill="#60a5fa" fontWeight="bold" textAnchor="middle">BC</text>
    <text x="82"  y="160" fontSize="11" fill="#fb923c" fontWeight="bold" textAnchor="middle">AD</text>
    {/* Vertex labels */}
    <text x="36"  y="20"  fontSize="12" fill="#fed7aa" fontWeight="bold">B</text>
    <text x="36"  y="197" fontSize="12" fill="#fed7aa" fontWeight="bold">A</text>
    <text x="178" y="197" fontSize="12" fill="#fed7aa" fontWeight="bold">C</text>
    <text x="136" y="120" fontSize="11" fill="#fde68a" fontWeight="bold">D</text>
    {/* Legend */}
    <rect x="3" y="208" width="254" height="30" rx="4" fill="#0f172a" stroke="#f97316" strokeWidth="1"/>
    <text x="130" y="220" textAnchor="middle" fontSize="12" fill="#fde68a" fontWeight="bold">{t.relationCaption}</text>
    <text x="130" y="235" textAnchor="middle" fontSize="12" fill="#f97316" fontWeight="bold">AB × AC = BC × AD</text>
  </svg>
);

/* ── WATERFALL ANIMATION ──────────────────────────────────────────────────
   Segitiga: B=(55,22) kiri atas, A=(55,182) kiri bawah, C=(175,182) kanan bawah
   D=(132,124) pada BC (kaki tinggi dari A).
   Air menyemprot A→B (vertikal ke atas), lalu muncrat dari B ke D dan B ke C.
   AB² = BD × BC
──────────────────────────────────────────────────────────────────────────── */
const WaterfallAnimasiAlas = ({ t }: { t: T }) => {
  /*
    Koordinat segitiga:
      B = (55, 22)   — kiri atas (sudut lancip)
      A = (55, 182)  — kiri bawah (sudut siku-siku)
      C = (175, 182) — kanan bawah
      D = (132, 124) — pada BC, kaki garis tinggi dari A

    viewBox hanya 10px ekstra ke atas: "0 -10 260 278"
    busur sangat kecil, puncak hanya 5-6px di atas titik B.

    Stream 1 — B→D — busur SANGAT KECIL (Q 130,-5):
      puncak ≈ y≈17, hanya 5px di atas B

    Stream 2 — B→C — busur KECIL (Q 190,-15):
      puncak ≈ y≈16, hanya 6px di atas B, busur lebih lebar
  */
  const pathAB  = "M 55,182 L 55,22";
  const pathBD  = "M 55,22 Q 130,-5 132,124";   // busur kecil B→D
  const pathBC  = "M 55,22 Q 190,-15 175,182";  // busur kecil B→C (lebih lebar)

  /* Aliran air realistis: tiga lapisan stroke-dashoffset yang mengalir */
  const flowStream = (path: string, color: string, highlight: string, dur: number, width: number) => (
    <>
      {/* lapisan cahaya luar (glow) */}
      <path d={path} fill="none" stroke={color} strokeWidth={width + 5}
        strokeOpacity="0.10" strokeLinecap="round" filter="url(#wfGlow)"/>
      {/* aliran utama — ruas besar */}
      <path d={path} fill="none" stroke={color} strokeWidth={width}
        strokeDasharray="13 8" strokeLinecap="round" strokeOpacity="0.70">
        <animate attributeName="stroke-dashoffset" from="21" to="0"
          dur={`${dur}s`} repeatCount="indefinite"/>
      </path>
      {/* lapisan kedua — ruas kecil, lebih cepat */}
      <path d={path} fill="none" stroke={color} strokeWidth={width - 0.8}
        strokeDasharray="6 15" strokeLinecap="round" strokeOpacity="0.45">
        <animate attributeName="stroke-dashoffset" from="21" to="0"
          dur={`${(dur * 0.62).toFixed(2)}s`} repeatCount="indefinite"/>
      </path>
      {/* utas kilap tipis di atas */}
      <path d={path} fill="none" stroke={highlight} strokeWidth={0.9}
        strokeDasharray="4 17" strokeLinecap="round" strokeOpacity="0.90">
        <animate attributeName="stroke-dashoffset" from="21" to="0"
          dur={`${(dur * 0.42).toFixed(2)}s`} repeatCount="indefinite"/>
      </path>
    </>
  );

  return (
    <div className="space-y-4">
      {/* Keterangan teknik */}
      <div className="bg-blue-950/60 border border-blue-400/30 rounded-lg p-4">
        <p className="font-body text-xs text-blue-200 leading-relaxed">
          {t.waterfallStory1}{" "}
          <strong className="text-white">A → B</strong> {t.throughVertical}{" "}
          <strong className="text-white">B</strong> {t.waterFlows}{" "}
          <strong className="text-cyan-300">{t.twoDirections}</strong>:{" "}
          <span className="text-cyan-300 font-bold">① {t.to} D</span> {t.andThen}{" "}
          <span className="text-sky-200 font-bold">② {t.directTo} C</span>{t.memoryFormula1}{" "}
          <strong className="text-cyan-300">AB² = BD × BC!</strong>
        </p>
      </div>

      {/* Legenda warna */}
      <div className="flex gap-3 justify-center font-body text-xs">
        <div className="flex items-center gap-1.5">
          <span className="inline-block w-8 h-2 rounded-full" style={{background:"#06b6d4"}}/>
          <span className="text-cyan-300 font-semibold">① B → D</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-block w-8 h-2 rounded-full" style={{background:"#bae6fd"}}/>
          <span className="text-sky-200 font-semibold">② B → C</span>
        </div>
      </div>

      {/* SVG animasi */}
      <div className="bg-slate-950/90 border border-blue-500/25 rounded-xl p-3">
        {/*
          viewBox diperluas 52px ke atas (y mulai -52) supaya busur
          parabola yang naik melewati titik B masih terlihat dalam frame.
          Total tinggi koordinat: -52 → 268 = 320 unit.
        */}
        <svg viewBox="0 -10 260 304" className="w-full max-w-sm mx-auto">
          <defs>
            <filter id="wfGlow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="2.8" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>

          {/* Segitiga utama — tiap rusuk digambar terpisah */}
          {/* Rusuk AB (tegak) — biru air */}
          <line x1="55" y1="22" x2="55" y2="182" stroke="#38bdf8" strokeWidth="2.2"/>
          {/* Rusuk AC (alas) — kuning */}
          <line x1="55" y1="182" x2="175" y2="182" stroke="#facc15" strokeWidth="2.2"/>
          {/* Rusuk BC (miring) — kuning */}
          <line x1="55" y1="22" x2="175" y2="182" stroke="#facc15" strokeWidth="2.2"/>
          {/* Garis tinggi AD (kuning putus) */}
          <line x1="55" y1="182" x2="132" y2="124" stroke="#facc15" strokeWidth="1.8" strokeDasharray="5,3"/>
          {/* Sudut siku-siku di A */}
          <path d="M 55,173 L 64,173 L 64,182" fill="none" stroke="#f97316" strokeWidth="1.5"/>
          {/* Sudut siku-siku di D */}
          <path d="M 125.6,129.6 L 121.6,122.8 L 128.4,118.8" fill="none" stroke="#f97316" strokeWidth="1.5"/>

          {/* ── Aliran A→B (vertikal, biru air) ── */}
          {flowStream(pathAB, "#38bdf8", "#e0f2fe", 2.2, 3.0)}

          {/* ── Aliran B→D (busur kecil, cyan terang) ── */}
          {flowStream(pathBD, "#06b6d4", "#a5f3fc", 1.8, 2.8)}

          {/* ── Aliran B→C (busur lebar, biru muda) ── */}
          {flowStream(pathBC, "#bae6fd", "#f0f9ff", 2.6, 2.8)}

          {/* ── Ripple di B (titik percabangan) ── */}
          <circle cx="55" cy="22" r="5" fill="#38bdf8" opacity="0.9">
            <animate attributeName="r" values="4;18;4" dur="2s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.9;0;0.9" dur="2s" repeatCount="indefinite"/>
          </circle>
          <circle cx="55" cy="22" r="3" fill="#e0f2fe" opacity="0.7">
            <animate attributeName="r" values="3;11;3" dur="2s" begin="0.3s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.7;0;0.7" dur="2s" begin="0.3s" repeatCount="indefinite"/>
          </circle>

          {/* ── Splash di D (endpoint stream 1) ── */}
          <circle cx="132" cy="124" r="4" fill="#06b6d4" opacity="0">
            <animate attributeName="r" values="3;10;3" dur="1.9s" begin="0.05s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0;0.75;0" dur="1.9s" begin="0.05s" repeatCount="indefinite"/>
          </circle>

          {/* ── Splash di C (endpoint stream 2) ── */}
          <circle cx="175" cy="182" r="4" fill="#bae6fd" opacity="0">
            <animate attributeName="r" values="3;11;3" dur="2.8s" begin="0.1s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0;0.75;0" dur="2.8s" begin="0.1s" repeatCount="indefinite"/>
          </circle>


          {/* Label vertex — putih */}
          <text x="36" y="20"  fontSize="13" fill="#ffffff" fontWeight="bold">B</text>
          <text x="36" y="197" fontSize="13" fill="#ffffff" fontWeight="bold">A</text>
          <text x="178" y="197" fontSize="13" fill="#ffffff" fontWeight="bold">C</text>
          <text x="136" y="120" fontSize="13" fill="#ffffff" fontWeight="bold">D</text>

          {/* Label segmen — hijau cerah */}
          <text x="43" y="108" fontSize="11" fill="#4ade80" fontWeight="bold" textAnchor="middle">AB</text>
          {/* Label BD① — dekat puncak busur B→D (puncak ≈ x=113, y=17) */}
          <text x="113" y="14" fontSize="10" fill="#4ade80" fontWeight="bold" textAnchor="middle">BD ①</text>
          {/* Label BC② — di sisi kanan busur B→C, dekat jalur air (t=0.5 ≈ x=153, y=44) */}
          <text x="158" y="43" fontSize="10" fill="#4ade80" fontWeight="bold" textAnchor="start">BC ②</text>

          {/* Kotak rumus — jarak 20px dari alas segitiga (y=182), cukup lapang */}
          <rect x="8" y="210" width="244" height="82" rx="7" fill="#020d1a" stroke="#38bdf8" strokeWidth="1.8"/>
          <text x="130" y="226" textAnchor="middle" fontSize="8.5" fill="#7dd3fc" fontWeight="bold">
            {t.diagramSource1}
          </text>
          <text x="130" y="238" textAnchor="middle" fontSize="8.5" fill="#7dd3fc" fontWeight="bold">
            {t.diagramSplash1}
          </text>
          <line x1="20" y1="246" x2="240" y2="246" stroke="#38bdf8" strokeOpacity="0.25" strokeWidth="0.8"/>
          <text x="130" y="267" textAnchor="middle" fontSize="16" fill="#facc15" fontWeight="bold">AB² = BD × BC</text>
          <text x="130" y="282" textAnchor="middle" fontSize="7.5" fill="#bae6fd" opacity="0.7">
            {t.diagramFormulaMeaning}
          </text>
        </svg>
      </div>

      {/* Rangkuman cara hafal */}
      <div className="grid grid-cols-3 gap-2 text-center font-body text-xs">
        <div className="bg-blue-900/40 border border-blue-500/30 rounded-lg p-3 space-y-1">
          <p className="text-white/50">{t.sourceWater}</p>
          <p className="text-base">💧</p>
          <p className="text-cyan-300 font-bold">A → B</p>
          <p className="text-white/60">{t.squared}<br/><strong className="text-white">AB²</strong></p>
        </div>
        <div className="flex flex-col items-center justify-center gap-1">
          <p className="text-white/40 text-lg">=</p>
          <p className="text-white/30 text-[10px]">{t.equalTo}</p>
        </div>
        <div className="bg-blue-900/40 border border-blue-500/30 rounded-lg p-3 space-y-1">
          <p className="text-white/50">{t.resultSplash}</p>
          <p className="text-base">💦</p>
          <p className="text-cyan-300 font-bold">BD × BC</p>
          <p className="text-white/60">{t.twoWays}<br/><strong className="text-white">BD × BC</strong></p>
        </div>
      </div>

      <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-3 text-center">
        <p className="font-body text-sm font-bold text-white">{t.key}</p>
        <p className="font-body text-xs text-white/70 mt-1 leading-relaxed">
          {t.rememberWater} <span className="text-cyan-300">{t.sprayUp}</span>{t.then}{" "}
          <span className="text-cyan-300">{t.splashTwo}</span>{t.commaPeriod}{" "}
          <span>{t.sourceWater}</span> <strong className="text-white">{t.sprayVerb}</strong>,
          {` `}{t.twoWays} <strong className="text-white">{t.splashVerb}</strong>!
        </p>
      </div>
    </div>
  );
};

/* ── WATERFALL (b) ────────────────────────────────────────────────────────
   Air mengalir A→C (alas), menyembur dari C ke D dan ke B.
   AC² = CD × CB
──────────────────────────────────────────────────────────────────────────── */
const WaterfallAnimasiTegak = ({ t }: { t: T }) => {
  // B=(55,22)  A=(55,182)  C=(175,182)  D=(132,124)
  const pathAC  = "M 55,182 L 175,182";
  // Busur C→D: bows sedikit ke kanan
  const pathCD  = "M 175,182 Q 185,148 132,124";
  // Busur C→B: diperbesar agar tidak berdempet dengan garis CB
  const pathCB  = "M 175,182 Q 155,70 55,22";

  const flowStream = (path: string, color: string, highlight: string, dur: number, width: number) => (
    <>
      <path d={path} fill="none" stroke={color} strokeWidth={width + 5}
        strokeOpacity="0.10" strokeLinecap="round" filter="url(#wfGlow2)"/>
      <path d={path} fill="none" stroke={color} strokeWidth={width}
        strokeDasharray="13 8" strokeLinecap="round" strokeOpacity="0.70">
        <animate attributeName="stroke-dashoffset" from="21" to="0"
          dur={`${dur}s`} repeatCount="indefinite"/>
      </path>
      <path d={path} fill="none" stroke={color} strokeWidth={width - 0.8}
        strokeDasharray="6 15" strokeLinecap="round" strokeOpacity="0.45">
        <animate attributeName="stroke-dashoffset" from="21" to="0"
          dur={`${(dur * 0.62).toFixed(2)}s`} repeatCount="indefinite"/>
      </path>
      <path d={path} fill="none" stroke={highlight} strokeWidth={0.9}
        strokeDasharray="4 17" strokeLinecap="round" strokeOpacity="0.90">
        <animate attributeName="stroke-dashoffset" from="21" to="0"
          dur={`${(dur * 0.42).toFixed(2)}s`} repeatCount="indefinite"/>
      </path>
    </>
  );

  return (
    <div className="space-y-4">
      <div className="bg-blue-950/60 border border-blue-400/30 rounded-lg p-4">
        <p className="font-body text-xs text-blue-200 leading-relaxed">
          {t.waterfallStory2}{" "}
          <strong className="text-white">A → C</strong> {t.alongBase}{" "}
          <strong className="text-white">C</strong> {t.flows}{" "}
          <strong className="text-cyan-300">{t.waterTwoDirections}</strong>:{" "}
          <span className="text-cyan-300 font-bold">① {t.to} D</span> {t.andThen}{" "}
          <span className="text-sky-200 font-bold">② {t.to} B</span>{t.memorize}{" "}
          <strong className="text-cyan-300">AC² = CD × CB!</strong>
        </p>
      </div>

      <div className="flex gap-3 justify-center font-body text-xs">
        <div className="flex items-center gap-1.5">
          <span className="inline-block w-8 h-2 rounded-full" style={{background:"#06b6d4"}}/>
          <span className="text-cyan-300 font-semibold">① C → D</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-block w-8 h-2 rounded-full" style={{background:"#bae6fd"}}/>
          <span className="text-sky-200 font-semibold">② C → B</span>
        </div>
      </div>

      <div className="bg-slate-950/90 border border-blue-500/25 rounded-xl p-3">
        <svg viewBox="0 0 260 290" className="w-full max-w-sm mx-auto">
          <defs>
            <filter id="wfGlow2" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="2.8" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>

          {/* Segitiga */}
          <line x1="55" y1="22" x2="55" y2="182" stroke="#facc15" strokeWidth="2.2"/>
          <line x1="55" y1="182" x2="175" y2="182" stroke="#38bdf8" strokeWidth="2.2"/>
          <line x1="55" y1="22" x2="175" y2="182" stroke="#facc15" strokeWidth="2.2"/>
          <line x1="55" y1="182" x2="132" y2="124" stroke="#facc15" strokeWidth="1.8" strokeDasharray="5,3"/>
          <path d="M 55,173 L 64,173 L 64,182" fill="none" stroke="#f97316" strokeWidth="1.5"/>
          <path d="M 125.6,129.6 L 121.6,122.8 L 128.4,118.8" fill="none" stroke="#f97316" strokeWidth="1.5"/>

          {/* Aliran A→C */}
          {flowStream(pathAC, "#38bdf8", "#e0f2fe", 2.0, 3.0)}
          {/* Busur C→D */}
          {flowStream(pathCD, "#06b6d4", "#a5f3fc", 1.7, 2.8)}
          {/* Busur C→B */}
          {flowStream(pathCB, "#bae6fd", "#f0f9ff", 2.5, 2.8)}

          {/* Ripple di C */}
          <circle cx="175" cy="182" r="5" fill="#38bdf8" opacity="0.9">
            <animate attributeName="r" values="4;18;4" dur="2s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.9;0;0.9" dur="2s" repeatCount="indefinite"/>
          </circle>
          <circle cx="175" cy="182" r="3" fill="#e0f2fe" opacity="0.7">
            <animate attributeName="r" values="3;11;3" dur="2s" begin="0.3s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.7;0;0.7" dur="2s" begin="0.3s" repeatCount="indefinite"/>
          </circle>

          {/* Splash di D */}
          <circle cx="132" cy="124" r="4" fill="#06b6d4" opacity="0">
            <animate attributeName="r" values="3;10;3" dur="1.7s" begin="0.05s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0;0.75;0" dur="1.7s" begin="0.05s" repeatCount="indefinite"/>
          </circle>
          {/* Splash di B */}
          <circle cx="55" cy="22" r="4" fill="#bae6fd" opacity="0">
            <animate attributeName="r" values="3;10;3" dur="2.5s" begin="0.1s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0;0.75;0" dur="2.5s" begin="0.1s" repeatCount="indefinite"/>
          </circle>

          {/* Label vertex */}
          <text x="36" y="20"  fontSize="13" fill="#ffffff" fontWeight="bold">B</text>
          <text x="36" y="197" fontSize="13" fill="#ffffff" fontWeight="bold">A</text>
          <text x="178" y="197" fontSize="13" fill="#ffffff" fontWeight="bold">C</text>
          <text x="136" y="120" fontSize="13" fill="#ffffff" fontWeight="bold">D</text>

          {/* Label segmen */}
          <text x="115" y="197" fontSize="11" fill="#4ade80" fontWeight="bold" textAnchor="middle">AC</text>
          {/* CD① — dekat titik tengah busur C→D (≈ x=169, y=151) */}
          <text x="190" y="152" fontSize="10" fill="#4ade80" fontWeight="bold" textAnchor="start">CD ①</text>
          {/* CB② — dekat titik tengah busur C→B (≈ x=125, y=96) */}
          <text x="128" y="88" fontSize="10" fill="#4ade80" fontWeight="bold" textAnchor="middle">CB ②</text>

          {/* Kotak rumus */}
          <rect x="8" y="200" width="244" height="82" rx="7" fill="#020d1a" stroke="#38bdf8" strokeWidth="1.8"/>
          <text x="130" y="216" textAnchor="middle" fontSize="8.5" fill="#7dd3fc" fontWeight="bold">
            {t.diagramSource2}
          </text>
          <text x="130" y="228" textAnchor="middle" fontSize="8.5" fill="#7dd3fc" fontWeight="bold">
            {t.diagramSplash2}
          </text>
          <line x1="20" y1="236" x2="240" y2="236" stroke="#38bdf8" strokeOpacity="0.25" strokeWidth="0.8"/>
          <text x="130" y="257" textAnchor="middle" fontSize="16" fill="#facc15" fontWeight="bold">AC² = CD × CB</text>
          <text x="130" y="272" textAnchor="middle" fontSize="7.5" fill="#bae6fd" opacity="0.7">
            {t.diagramFormulaMeaning}
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-2 font-body text-xs text-center">
        <div className="bg-blue-900/40 border border-blue-500/30 rounded-lg p-3 space-y-1">
          <p className="text-white/50">{t.sourceWater}</p>
          <p className="text-base">💧</p>
          <p className="text-cyan-300 font-bold">A → C</p>
          <p className="text-white/60">{t.squared}<br/><strong className="text-white">AC²</strong></p>
        </div>
        <div className="flex flex-col items-center justify-center gap-1">
          <p className="text-white/40 text-lg">=</p>
          <p className="text-white/30 text-[10px]">{t.equalTo}</p>
        </div>
        <div className="bg-blue-900/40 border border-blue-500/30 rounded-lg p-3 space-y-1">
          <p className="text-white/50">{t.resultShooting}</p>
          <p className="text-base">💦</p>
          <p className="text-cyan-300 font-bold">CD × CB</p>
          <p className="text-white/60">{t.twoWays}<br/><strong className="text-white">CD × CB</strong></p>
        </div>
      </div>

      <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-3 text-center">
        <p className="font-body text-sm font-bold text-white">{t.key}</p>
        <p className="font-body text-xs text-white/70 mt-1 leading-relaxed">
          {t.flows} <span className="text-cyan-300">{t.flowingBase}</span>{t.then}{" "}
          <span className="text-cyan-300">{t.splashCDCB}</span>{t.commaPeriod}{" "}
          <strong className="text-white">{t.sprayVerb}</strong>, {t.twoWays}{" "}
          <strong className="text-white">{t.splashVerb}</strong>!
        </p>
      </div>
    </div>
  );
};

/* ── WATERFALL (c) ────────────────────────────────────────────────────────
   Air mengalir A→D (garis tinggi), menyembur dari D ke B dan ke C.
   AD² = DB × DC
──────────────────────────────────────────────────────────────────────────── */
const WaterfallAnimasiTinggi = ({ t }: { t: T }) => {
  // B=(55,22)  A=(55,182)  C=(175,182)  D=(132,124)
  const pathAD  = "M 55,182 L 132,124";
  // Busur D→B: diperbesar, melengkung ke kanan-atas agar jelas terpisah dari garis DB
  const pathDB  = "M 132,124 Q 120,40 55,22";
  // Busur D→C: melengkung ke bawah-kanan (pendek)
  const pathDC  = "M 132,124 Q 168,143 175,182";

  const flowStream = (path: string, color: string, highlight: string, dur: number, width: number) => (
    <>
      <path d={path} fill="none" stroke={color} strokeWidth={width + 5}
        strokeOpacity="0.10" strokeLinecap="round" filter="url(#wfGlow3)"/>
      <path d={path} fill="none" stroke={color} strokeWidth={width}
        strokeDasharray="13 8" strokeLinecap="round" strokeOpacity="0.70">
        <animate attributeName="stroke-dashoffset" from="21" to="0"
          dur={`${dur}s`} repeatCount="indefinite"/>
      </path>
      <path d={path} fill="none" stroke={color} strokeWidth={width - 0.8}
        strokeDasharray="6 15" strokeLinecap="round" strokeOpacity="0.45">
        <animate attributeName="stroke-dashoffset" from="21" to="0"
          dur={`${(dur * 0.62).toFixed(2)}s`} repeatCount="indefinite"/>
      </path>
      <path d={path} fill="none" stroke={highlight} strokeWidth={0.9}
        strokeDasharray="4 17" strokeLinecap="round" strokeOpacity="0.90">
        <animate attributeName="stroke-dashoffset" from="21" to="0"
          dur={`${(dur * 0.42).toFixed(2)}s`} repeatCount="indefinite"/>
      </path>
    </>
  );

  return (
    <div className="space-y-4">
      <div className="bg-blue-950/60 border border-blue-400/30 rounded-lg p-4">
        <p className="font-body text-xs text-blue-200 leading-relaxed">
          {t.waterfallStory3}{" "}
          <strong className="text-white">A → D</strong> {t.alongAltitude}{" "}
          <strong className="text-white">D</strong> {t.flows}{" "}
          <strong className="text-cyan-300">{t.waterTwoDirections}</strong>:{" "}
          <span className="text-cyan-300 font-bold">① {t.to} B</span> {t.andThen}{" "}
          <span className="text-sky-200 font-bold">② {t.to} C</span>{t.memorize}{" "}
          <strong className="text-cyan-300">AD² = DB × DC!</strong>
        </p>
      </div>

      <div className="flex gap-3 justify-center font-body text-xs">
        <div className="flex items-center gap-1.5">
          <span className="inline-block w-8 h-2 rounded-full" style={{background:"#06b6d4"}}/>
          <span className="text-cyan-300 font-semibold">① D → B</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-block w-8 h-2 rounded-full" style={{background:"#bae6fd"}}/>
          <span className="text-sky-200 font-semibold">② D → C</span>
        </div>
      </div>

      <div className="bg-slate-950/90 border border-blue-500/25 rounded-xl p-3">
        <svg viewBox="0 0 260 290" className="w-full max-w-sm mx-auto">
          <defs>
            <filter id="wfGlow3" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="2.8" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>

          {/* Segitiga */}
          <line x1="55" y1="22" x2="55" y2="182" stroke="#facc15" strokeWidth="2.2"/>
          <line x1="55" y1="182" x2="175" y2="182" stroke="#facc15" strokeWidth="2.2"/>
          <line x1="55" y1="22" x2="175" y2="182" stroke="#facc15" strokeWidth="2.2"/>
          {/* Garis tinggi AD — biru air (sumber) */}
          <line x1="55" y1="182" x2="132" y2="124" stroke="#38bdf8" strokeWidth="2.2"/>
          <path d="M 55,173 L 64,173 L 64,182" fill="none" stroke="#f97316" strokeWidth="1.5"/>
          <path d="M 125.6,129.6 L 121.6,122.8 L 128.4,118.8" fill="none" stroke="#f97316" strokeWidth="1.5"/>

          {/* Aliran A→D */}
          {flowStream(pathAD, "#38bdf8", "#e0f2fe", 1.8, 3.0)}
          {/* Busur D→B */}
          {flowStream(pathDB, "#06b6d4", "#a5f3fc", 2.0, 2.8)}
          {/* Busur D→C */}
          {flowStream(pathDC, "#bae6fd", "#f0f9ff", 1.5, 2.8)}

          {/* Ripple di D */}
          <circle cx="132" cy="124" r="5" fill="#38bdf8" opacity="0.9">
            <animate attributeName="r" values="4;18;4" dur="2s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.9;0;0.9" dur="2s" repeatCount="indefinite"/>
          </circle>
          <circle cx="132" cy="124" r="3" fill="#e0f2fe" opacity="0.7">
            <animate attributeName="r" values="3;11;3" dur="2s" begin="0.3s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.7;0;0.7" dur="2s" begin="0.3s" repeatCount="indefinite"/>
          </circle>

          {/* Splash di B */}
          <circle cx="55" cy="22" r="4" fill="#06b6d4" opacity="0">
            <animate attributeName="r" values="3;10;3" dur="2.0s" begin="0.05s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0;0.75;0" dur="2.0s" begin="0.05s" repeatCount="indefinite"/>
          </circle>
          {/* Splash di C */}
          <circle cx="175" cy="182" r="4" fill="#bae6fd" opacity="0">
            <animate attributeName="r" values="3;10;3" dur="1.5s" begin="0.1s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0;0.75;0" dur="1.5s" begin="0.1s" repeatCount="indefinite"/>
          </circle>

          {/* Label vertex */}
          <text x="36" y="20"  fontSize="13" fill="#ffffff" fontWeight="bold">B</text>
          <text x="36" y="197" fontSize="13" fill="#ffffff" fontWeight="bold">A</text>
          <text x="178" y="197" fontSize="13" fill="#ffffff" fontWeight="bold">C</text>
          <text x="136" y="120" fontSize="13" fill="#ffffff" fontWeight="bold">D</text>

          {/* Label segmen */}
          {/* AD — tengah garis tinggi (≈ x=93,y=153) */}
          <text x="72" y="156" fontSize="11" fill="#4ade80" fontWeight="bold" textAnchor="middle">AD</text>
          {/* DB① — tengah busur D→B (busur baru ≈ x=107,y=57) */}
          <text x="122" y="50" fontSize="10" fill="#4ade80" fontWeight="bold" textAnchor="start">DB ①</text>
          {/* DC② — tengah busur D→C (≈ x=161,y=148) */}
          <text x="178" y="146" fontSize="10" fill="#4ade80" fontWeight="bold" textAnchor="start">DC ②</text>

          {/* Kotak rumus */}
          <rect x="8" y="200" width="244" height="82" rx="7" fill="#020d1a" stroke="#38bdf8" strokeWidth="1.8"/>
          <text x="130" y="216" textAnchor="middle" fontSize="8.5" fill="#7dd3fc" fontWeight="bold">
            {t.diagramSource3}
          </text>
          <text x="130" y="228" textAnchor="middle" fontSize="8.5" fill="#7dd3fc" fontWeight="bold">
            {t.diagramSplash3}
          </text>
          <line x1="20" y1="236" x2="240" y2="236" stroke="#38bdf8" strokeOpacity="0.25" strokeWidth="0.8"/>
          <text x="130" y="257" textAnchor="middle" fontSize="16" fill="#facc15" fontWeight="bold">AD² = DB × DC</text>
          <text x="130" y="272" textAnchor="middle" fontSize="7.5" fill="#bae6fd" opacity="0.7">
            {t.diagramFormulaMeaning}
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-2 font-body text-xs text-center">
        <div className="bg-blue-900/40 border border-blue-500/30 rounded-lg p-3 space-y-1">
          <p className="text-white/50">{t.sourceWater}</p>
          <p className="text-base">💧</p>
          <p className="text-cyan-300 font-bold">A → D</p>
          <p className="text-white/60">{t.squared}<br/><strong className="text-white">AD²</strong></p>
        </div>
        <div className="flex flex-col items-center justify-center gap-1">
          <p className="text-white/40 text-lg">=</p>
          <p className="text-white/30 text-[10px]">{t.equalTo}</p>
        </div>
        <div className="bg-blue-900/40 border border-blue-500/30 rounded-lg p-3 space-y-1">
          <p className="text-white/50">{t.resultShooting}</p>
          <p className="text-base">💦</p>
          <p className="text-cyan-300 font-bold">DB × DC</p>
          <p className="text-white/60">{t.twoWays}<br/><strong className="text-white">DB × DC</strong></p>
        </div>
      </div>

      <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-3 text-center">
        <p className="font-body text-sm font-bold text-white">{t.key}</p>
        <p className="font-body text-xs text-white/70 mt-1 leading-relaxed">
          {t.flows} <span className="text-cyan-300">{t.flowingAltitude}</span>{t.then}{" "}
          <span className="text-cyan-300">{t.splashDBDC}</span>{t.commaPeriod}{" "}
          <strong className="text-white">{t.sprayVerb}</strong>, {t.twoWays}{" "}
          <strong className="text-white">{t.splashVerb}</strong>!
        </p>
      </div>
    </div>
  );
};

const PerbandinganRusukSikuSikuPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const navigate = useNavigate();
  const expandedSections = { includes: (_: string) => true };
  const Header = ({ icon, color, label }: { id?: string; icon: React.ReactNode; color: string; label: string }) => (
    <div className="w-full flex items-center px-5 py-4">
      <div className="flex items-center gap-3"><span style={{ color }}>{icon}</span><span className="font-body font-semibold text-white">{label}</span></div>
    </div>
  );

  return (
    <div className="relative min-h-screen flex flex-col items-center gradient-space overflow-hidden kesebangunan-kekongruenan-route">
      <Starfield />
      <PageNavigation />
      <div className="relative z-10 max-w-3xl w-full px-4 py-10">
        <div className="flex flex-col gap-4 animate-slide-up">

          {/* WATERFALL (a) — AB² = BD × BC */}
          <div className="bg-card/80 backdrop-blur border border-blue-500/40 rounded-xl overflow-hidden">
            <Header id="waterfall" icon={<span className="text-base">💧</span>} color="#38bdf8" label={t.waterfallA} />
            {true && (
              <div className="px-5 pb-5 pt-2">
                <WaterfallAnimasiAlas t={t} />
              </div>
            )}
          </div>

          {/* WATERFALL (b) — AC² = CD × CB */}
          <div className="bg-card/80 backdrop-blur border border-blue-500/40 rounded-xl overflow-hidden">
            <Header id="waterfall2" icon={<span className="text-base">💧</span>} color="#38bdf8" label={t.waterfallB} />
            {true && (
              <div className="px-5 pb-5 pt-2">
                <WaterfallAnimasiTegak t={t} />
              </div>
            )}
          </div>

          {/* c: GARIS TINGGI */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <Header id="konsep3" icon={<Target className="w-5 h-5" />} color="#22c55e" label={t.altitudeFormula} />
            {true && (
              <div className="px-5 pb-5 space-y-4">
                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 space-y-3">
                  <p className="font-body text-sm font-semibold text-green-300">{t.takeaway}</p>
                  <p className="font-body text-sm text-white/80">{t.noticeAltitude}</p>
                  <div className="bg-slate-900/60 rounded-lg p-4 space-y-2">
                    <p className="font-body text-sm text-white/70"><InlineMath math="\frac{BD}{AD} = \frac{AD}{BD} = \frac{BD}{AC}" /></p>
                    <BlockMath math="\boxed{AD^2 = BD \times DC}" />
                    <p className="font-body text-xs text-white/60 text-center">{t.altitudeSquare}</p>
                  </div>
                </div>

                <div className="bg-slate-800/60 border border-slate-600/40 rounded-lg p-4">
                  <DiagramGarisTinggi t={t} />
                </div>
              </div>
            )}
          </div>

          {/* WATERFALL (c) — AD² = DB × DC */}
          <div className="bg-card/80 backdrop-blur border border-blue-500/40 rounded-xl overflow-hidden">
            <Header id="waterfall3" icon={<span className="text-base">💧</span>} color="#38bdf8" label={t.waterfallC} />
            {true && (
              <div className="px-5 pb-5 pt-2">
                <WaterfallAnimasiTinggi t={t} />
              </div>
            )}
          </div>

          {/* d: HUBUNGAN RUSUK */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <Header id="konsep4" icon={<Target className="w-5 h-5" />} color="#f97316" label={t.sideRelation} />
            {true && (
              <div className="px-5 pb-5 space-y-4">
                <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4 space-y-3">
                  <p className="font-body text-sm font-semibold text-orange-300">{t.takeaway}</p>
                  <p className="font-body text-sm text-white/80">{t.areaIntro}</p>
                  <div className="bg-slate-900/60 rounded-lg p-4 space-y-2">
                    <p className="font-body text-sm text-white/70">{t.areaWay1}</p>
                    <BlockMath math="L = \frac{AB \times AC}{2}" />
                    <p className="font-body text-sm text-white/70">{t.areaWay2}</p>
                    <BlockMath math="L = \frac{BC \times AD}{2}" />
                    <p className="font-body text-sm text-white/70">{t.equalAreas}</p>
                    <BlockMath math="\boxed{AB \times AC = BC \times AD}" />
                    <p className="font-body text-xs text-white/60 text-center">{t.areaRelation}</p>
                  </div>
                </div>

                <div className="bg-slate-800/60 border border-slate-600/40 rounded-lg p-4">
                  <DiagramHubunganRusuk t={t} />
                </div>


              </div>
            )}
          </div>



        </div>
        <div className="mt-8 text-center">
          <button onClick={() => { playPopSound(); navigate("/buku-animasi-matematika/kesebangunan-kekongruenan"); }} className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer font-body">
            {t.back}
          </button>
        </div>
      </div>
    </div>
  );
};
export default PerbandinganRusukSikuSikuPage;
