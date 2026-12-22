import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { 
  FileText, 
  Calculator, 
  Sigma, 
  Variable, 
  Equal, 
  Percent, 
  Coins, 
  Ruler, 
  Triangle, 
  CircleDot, 
  Hash, 
  Grid3X3, 
  ArrowLeftRight, 
  GitBranch, 
  LineChart, 
  Circle,
  Box,
  Zap,
  Shapes,
  RotateCcw,
  Cylinder,
  BarChart3,
  Dices,
  X,
  TrendingUp
} from "lucide-react";
import { Navigate, useNavigate } from "react-router-dom";
import { playPopSound } from "@/hooks/useAudio";
import { useTranslation } from "react-i18next";
import { useJenjang } from "@/hooks/useJenjang";

const bankSoalTopics = [
  {
    key: "integers",
    icon: Calculator,
    path: "/bank-soal/bilangan-bulat",
    ready: true,
  },
  { key: "rationalNumbers", icon: Sigma, path: "/bank-soal/bilangan-rasional", ready: true },
  { key: "algebra", icon: Variable, path: "/bank-soal/aljabar", ready: true },
  { key: "linearEquationsInequalities", icon: Equal, path: "/bank-soal/plsv", ready: true },
  { key: "ratio", icon: Percent, path: "/bank-soal/perbandingan", ready: true },
  { key: "socialArithmetic", icon: Coins, path: "/bank-soal/aritmetika-sosial", ready: true },
  { key: "linesAngles", icon: Ruler, path: "/bank-soal/garis-sudut", ready: true },
  { key: "trianglesQuadrilaterals", icon: Triangle, path: "/bank-soal/segitiga-dan-segiempat", ready: true },
  { key: "sets", icon: CircleDot, path: "/bank-soal/himpunan", ready: true },
  { key: "numberPatterns", icon: Hash, path: "/bank-soal/pola-bilangan", ready: true },
  { key: "cartesianCoordinates", icon: Grid3X3, path: "/bank-soal/koordinat-cartesius", ready: true },
  { key: "relationsFunctions", icon: ArrowLeftRight, path: "/bank-soal/relasi-fungsi", ready: true },
  { key: "linearSystemsTwoVariables", icon: GitBranch, path: "/bank-soal/spldv", ready: true },
  { key: "straightLineEquations", icon: LineChart, path: "/bank-soal/persamaan-garis-lurus", ready: true },
  { key: "pythagoreanTheorem", icon: Triangle, path: "/bank-soal/teorema-pythagoras", ready: true },
  { key: "circle", icon: Circle, path: "/bank-soal/lingkaran", ready: true },
  { key: "circleTangents", icon: Circle, path: "/bank-soal/garis-singgung-lingkaran", ready: true },
  { key: "polyhedra", icon: Box, path: "/bank-soal/bangun-ruang-sisi-datar", ready: true },
  { key: "exponents", icon: Zap, path: "/bank-soal/bilangan-berpangkat", ready: true },
  { key: "similarityCongruence", icon: Shapes, path: "/bank-soal/kesebangunan-kekongruenan", ready: true },
  { key: "geometricTransformations", icon: RotateCcw, path: "/bank-soal/transformasi-geometri", ready: true },
  { key: "curvedSurfaceSolids", icon: Cylinder, path: "/bank-soal/bangun-ruang-sisi-lengkung", ready: true },
  { key: "statistics", icon: BarChart3, path: "/bank-soal/statistika", ready: true },
  { key: "probability", icon: Dices, path: "/bank-soal/peluang", ready: true },
  { key: "quadraticEquations", icon: X, path: "/bank-soal/persamaan-kuadrat", ready: true },
  { key: "quadraticFunctions", icon: TrendingUp, path: "/bank-soal/fungsi-kuadrat", ready: true },
] as const;

const BankSoalPage = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [jenjang] = useJenjang();

  if (jenjang === "sd") return <Navigate to="/sd/bank-soal" replace />;

  const handleClick = (path: string) => {
    playPopSound();
    navigate(path);
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center gradient-space overflow-hidden py-8">
      <Starfield />
      <PageNavigation prevPath="/menu" />
      <div className="relative z-10 max-w-4xl w-full px-4 text-center mt-16">
        <FileText className="w-12 h-12 text-primary mx-auto mb-4" />
        <h1 className="font-display text-2xl md:text-3xl font-bold text-primary text-glow-cyan mb-2">
          {t("bankSoalPage.title")}
        </h1>
        <p className="text-white/70 text-sm font-body mb-8">
          {t("bankSoalPage.subtitle")}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 desktop:grid-cols-4 phone-land:grid-cols-3 gap-3 md:gap-4">
          {bankSoalTopics.map((topic, i) => (
            <button
              key={topic.key}
              onClick={() => handleClick(topic.path)}
              className="group relative bg-card/80 backdrop-blur border border-border rounded-xl p-4 md:p-5
                hover:border-primary/60 hover:box-glow-cyan transition-all duration-300 
                cursor-pointer text-left animate-slide-up"
              style={{ animationDelay: `${i * 0.03}s` }}
            >
              <topic.icon className="w-6 h-6 md:w-7 md:h-7 text-primary mb-2 group-hover:scale-110 transition-transform" />
              <h3 className="font-display text-[10px] sm:text-xs font-bold text-foreground leading-tight">
                {t(`bankSoalPage.topics.${topic.key}.label`)}
              </h3>
              {topic.key === "integers" && (
                <>
                  <p className="mt-1.5 text-[9px] sm:text-[10px] leading-snug text-primary/80">
                    {t("bankSoalPage.topics.integers.headline")}
                  </p>
                  <p className="mt-1 text-[8px] sm:text-[9px] leading-snug text-muted-foreground">
                    {t("bankSoalPage.topics.integers.subheadline")}
                  </p>
                </>
              )}
            </button>
          ))}
        </div>

        <button
          onClick={() => { playPopSound(); navigate("/menu"); }}
          className="mt-8 text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer font-body"
        >
          {t("bankSoalPage.backToMenu")}
        </button>
      </div>
    </div>
  );
};

export default BankSoalPage;
