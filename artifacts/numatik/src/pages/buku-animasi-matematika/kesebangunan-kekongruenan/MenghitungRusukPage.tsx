import { useNavigate } from "react-router-dom";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { Lightbulb, Target } from "lucide-react";
import { playPopSound } from "@/hooks/useAudio";
import "katex/dist/katex.min.css";
import { InlineMath, BlockMath } from "react-katex";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";

const id = {
  introHeader: "📐 Cara Menghitung Rusuk yang Belum Diketahui",
  introParagraph:
    "Kalau dua bangun sudah terbukti sebangun, kita bisa memanfaatkan sifat rusuk-rusuk sebanding untuk mencari panjang rusuk yang belum diketahui. Caranya sangat sistematis!",
  generalSteps: "Langkah Umum:",
  identifyPairs: "Identifikasi pasangan rusuk yang bersesuaian",
  writeRatios: "Bentuk persamaan perbandingan:",
  crossMultiply: "Gunakan perkalian silang untuk mencari rusuk yang belum diketahui",
  conceptHeader: "📘 Konsep: Rumus Perbandingan Rusuk",
  keyIdea: "🎯 Ringkasan Intisari",
  diagramTrapeziumAlt: "Dua trapesium sebangun dengan faktor skala k",
  diagramScale: "dengan faktor skala k",
  similarityStatement: "Jika",
  similarityThen: ", maka berlaku:",
  threeKnown:
    "Dari persamaan tersebut, jika 3 nilai diketahui, nilai ke-4 dapat dicari dengan perkalian silang:",
  backLabel: "← Kembali ke Kesebangunan dan Kekongruenan",
};
type T = typeof id;

const en: T = {
  introHeader: "📐 Finding an Unknown Side Length",
  introParagraph:
    "Once two figures are known to be similar, we can use the proportionality of corresponding sides to find an unknown side length. The method is systematic.",
  generalSteps: "General method:",
  identifyPairs: "Identify pairs of corresponding sides.",
  writeRatios: "Set up the proportion:",
  crossMultiply: "Use cross multiplication to find the unknown side.",
  conceptHeader: "📘 Concept: Ratios of Corresponding Sides",
  keyIdea: "🎯 Key idea",
  diagramTrapeziumAlt: "Two similar trapezoids with scale factor k",
  diagramScale: "with scale factor k",
  similarityStatement: "If",
  similarityThen: ", then:",
  threeKnown:
    "If 3 values are known, the 4th can be found by cross multiplication:",
  backLabel: "← Back to Similarity and Congruence",
};

const msMY: T = {
  introHeader: "📐 Cara Mengira Sisi yang Belum Diketahui",
  introParagraph:
    "Apabila dua bentuk telah dibuktikan serupa, kita boleh menggunakan perkadaran sisi sepadan untuk mencari panjang sisi yang belum diketahui. Caranya sistematik.",
  generalSteps: "Langkah umum:",
  identifyPairs: "Kenal pasti pasangan sisi sepadan.",
  writeRatios: "Bentuk persamaan nisbah:",
  crossMultiply: "Gunakan pendaraban silang untuk mencari sisi yang belum diketahui.",
  conceptHeader: "📘 Konsep: Nisbah Sisi Sepadan",
  keyIdea: "🎯 Idea utama",
  diagramTrapeziumAlt: "Dua trapezium serupa dengan faktor skala k",
  diagramScale: "dengan faktor skala k",
  similarityStatement: "Jika",
  similarityThen: ", maka:",
  threeKnown:
    "Jika tiga nilai diketahui, nilai keempat boleh dicari dengan pendaraban silang:",
  backLabel: "← Kembali ke Keserupaan dan Kekongruenan",
};

const ja: T = {
  introHeader: "📐 未知の辺の長さを求める方法",
  introParagraph:
    "2つの図形が相似だと分かったら、対応する辺の比を使って未知の辺の長さを求められます。手順は体系的です。",
  generalSteps: "基本的な手順：",
  identifyPairs: "対応する辺の組を特定する。",
  writeRatios: "比例式を立てる：",
  crossMultiply: "外項と内項を掛けて未知の辺を求める。",
  conceptHeader: "📘 概念：対応する辺の比",
  keyIdea: "🎯 要点",
  diagramTrapeziumAlt: "相似な2つの台形と相似比 k",
  diagramScale: "相似比 k",
  similarityStatement: "相似な四角形",
  similarityThen: "では、対応する辺の比が等しい：",
  threeKnown:
    "3つの値が分かれば、交差に掛けることで4つ目の値を求められる：",
  backLabel: "← 相似と合同に戻る",
};

const zhCN: T = {
  introHeader: "📐 求未知边长的方法",
  introParagraph:
    "确认两个图形相似后，可以利用对应边成比例的性质求未知边长。解题步骤很有规律。",
  generalSteps: "一般步骤：",
  identifyPairs: "找出对应边。",
  writeRatios: "列出比例式：",
  crossMultiply: "利用交叉相乘求未知边。",
  conceptHeader: "📘 概念：对应边的比例",
  keyIdea: "🎯 核心要点",
  diagramTrapeziumAlt: "两个相似梯形及相似比 k",
  diagramScale: "相似比为 k",
  similarityStatement: "若",
  similarityThen: "，则有：",
  threeKnown: "已知三个数值时，可以通过交叉相乘求出第四个数值：",
  backLabel: "← 返回相似与全等",
};

const ru: T = {
  introHeader: "📐 Как найти неизвестную сторону",
  introParagraph:
    "Если доказано, что две фигуры подобны, можно использовать пропорциональность соответствующих сторон, чтобы найти неизвестную длину. Решение выполняется по понятным шагам.",
  generalSteps: "Общий алгоритм:",
  identifyPairs: "Определите пары соответствующих сторон.",
  writeRatios: "Составьте пропорцию:",
  crossMultiply: "Используйте перекрёстное умножение, чтобы найти неизвестную сторону.",
  conceptHeader: "📘 Понятие: отношения соответствующих сторон",
  keyIdea: "🎯 Главное",
  diagramTrapeziumAlt: "Две подобные трапеции с коэффициентом подобия k",
  diagramScale: "коэффициент подобия k",
  similarityStatement: "Если",
  similarityThen: ", то верно:",
  threeKnown:
    "Если известны три значения, четвёртое можно найти перекрёстным умножением:",
  backLabel: "← Назад к подобию и конгруэнтности",
};

const translations = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, T>;

const DiagramTrapesium = ({ t }: { t: T }) => (
  <svg
    viewBox="0 0 340 175"
    className="w-full max-w-sm mx-auto"
    role="img"
    aria-label={t.diagramTrapeziumAlt}
  >
    {/* Trapesium siku-siku ABCD (kiri, biru) */}
    {/* Siku-siku di A (bawah-kiri) dan D (atas-kiri) — sisi AD vertikal */}
    {/* A=bawah-kiri, B=bawah-kanan, C=atas-kanan, D=atas-kiri */}
    <polygon points="18,140 82,140 68,92 18,92" fill="#3b82f6" fillOpacity="0.3" stroke="#60a5fa" strokeWidth="2"/>
    {/* Tanda siku-siku di A */}
    <polyline points="18,132 26,132 26,140" fill="none" stroke="#93c5fd" strokeWidth="1.2"/>
    {/* Tanda siku-siku di D */}
    <polyline points="18,100 26,100 26,92" fill="none" stroke="#93c5fd" strokeWidth="1.2"/>
    {/* Label titik sudut */}
    <text x="7"  y="150" fontSize="9" fill="#93c5fd" fontWeight="bold">A</text>
    <text x="84" y="150" fontSize="9" fill="#93c5fd" fontWeight="bold">B</text>
    <text x="70" y="89"  fontSize="9" fill="#93c5fd" fontWeight="bold">C</text>
    <text x="5"  y="89"  fontSize="9" fill="#93c5fd" fontWeight="bold">D</text>
    {/* Nama */}
    <text x="50" y="122" textAnchor="middle" fontSize="9" fill="#93c5fd" fontWeight="bold">ABCD</text>

    {/* Simbol ~ */}
    <text x="122" y="122" fontSize="18" fill="#facc15" textAnchor="middle">~</text>

    {/* Trapesium siku-siku PQRS (kanan, hijau, lebih besar) */}
    {/* Siku-siku di P (bawah-kiri) dan S (atas-kiri) — sisi PS vertikal */}
    {/* P=bawah-kiri, Q=bawah-kanan, R=atas-kanan, S=atas-kiri */}
    <polygon points="155,144 263,144 241,82 155,82" fill="#22c55e" fillOpacity="0.25" stroke="#4ade80" strokeWidth="2"/>
    {/* Tanda siku-siku di P */}
    <polyline points="155,136 163,136 163,144" fill="none" stroke="#86efac" strokeWidth="1.2"/>
    {/* Tanda siku-siku di S */}
    <polyline points="155,90 163,90 163,82" fill="none" stroke="#86efac" strokeWidth="1.2"/>
    {/* Label titik sudut */}
    <text x="143" y="155" fontSize="9" fill="#86efac" fontWeight="bold">P</text>
    <text x="265" y="155" fontSize="9" fill="#86efac" fontWeight="bold">Q</text>
    <text x="243" y="79"  fontSize="9" fill="#86efac" fontWeight="bold">R</text>
    <text x="142" y="79"  fontSize="9" fill="#86efac" fontWeight="bold">S</text>
    {/* Nama */}
    <text x="209" y="122" textAnchor="middle" fontSize="9" fill="#86efac" fontWeight="bold">PQRS</text>

    {/* Info box */}
    <rect x="10" y="8" width="185" height="20" rx="4" fill="#1e293b" stroke="#334155"/>
    <text x="102" y="22" textAnchor="middle" fontSize="9" fill="#fde68a" fontWeight="bold">{t.diagramScale}</text>
  </svg>
);

const MenghitungRusukPage = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const Header = ({ id, icon, color, label }: { id: string; icon: React.ReactNode; color: string; label: string }) => (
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

          {/* INTRO */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <Header id="intro" icon={<Lightbulb className="w-5 h-5" />} color="#facc15" label={t.introHeader} />
              <div className="px-5 pb-5 space-y-4">
                <p className="font-body text-sm text-white/80 leading-relaxed">
                  {t.introParagraph}
                </p>
                <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
                  <p className="font-body text-sm text-cyan-200">
                    <strong>{t.generalSteps}</strong>
                  </p>
                  <ol className="font-body text-sm text-cyan-100 space-y-1 list-decimal list-inside mt-2">
                    <li>{t.identifyPairs}</li>
                    <li>{t.writeRatios} <InlineMath math="\frac{a}{p} = \frac{b}{q} = \frac{c}{r}" /></li>
                    <li>{t.crossMultiply}</li>
                  </ol>
                </div>
              </div>
          </div>

          {/* KONSEP */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <Header id="konsep1" icon={<Target className="w-5 h-5" />} color="#4ade80" label={t.conceptHeader} />
              <div className="px-5 pb-5 space-y-4">
                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 space-y-3">
                  <p className="font-body text-sm font-semibold text-green-300">{t.keyIdea}</p>
                  <div className="bg-slate-800/60 border border-slate-600/40 rounded-lg p-4">
                    <DiagramTrapesium t={t} />
                    <p className="font-body text-xs text-white/50 text-center mt-2">{t.diagramTrapeziumAlt}</p>
                  </div>
                  <p className="font-body text-sm text-white/80">{t.similarityStatement} <InlineMath math="ABCD \sim PQRS" />{t.similarityThen}</p>
                  <div className="bg-slate-900/60 rounded-lg p-4">
                    <BlockMath math="\frac{AB}{PQ} = \frac{BC}{QR} = \frac{CD}{RS} = \frac{DA}{SP} = k" />
                  </div>
                  <p className="font-body text-sm text-white/80">{t.threeKnown}</p>
                  <div className="bg-slate-900/60 rounded-lg p-4">
                    <BlockMath math="\frac{a}{p} = \frac{b}{q} \Rightarrow a \times q = b \times p" />
                  </div>
                </div>
              </div>
          </div>



        </div>
        <div className="mt-8 text-center">
          <button onClick={() => { playPopSound(); navigate("/buku-animasi-matematika/kesebangunan-kekongruenan"); }} className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer font-body">
            {t.backLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
export default MenghitungRusukPage;
