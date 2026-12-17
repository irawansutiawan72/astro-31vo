import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, BookOpen, CheckCircle2, Database, RotateCcw, Sparkles } from "lucide-react";
import { InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";
import { playPopSound } from "@/hooks/useAudio";
import { pickLang } from "@/lib/pickLang";
import {
  SD_PATTERNS_AND_DATA_TRANSLATIONS,
  type SimplePatternsDataLessonId,
} from "@/data/sdPolaDanDataSederhana";

type Props = { lessonId: SimplePatternsDataLessonId };
type Feedback = "correct" | "incorrect" | null;
type Example = (typeof SD_PATTERNS_AND_DATA_TRANSLATIONS)["id"]["lessons"][SimplePatternsDataLessonId]["examples"][number];
type Scene = Example["scene"];
type PatternScene = Extract<Scene, { type: "picture-pattern" }>;
type NumberScene = Extract<Scene, { type: "number-pattern" }>;
type DataScene = Extract<Scene, { type: "picture-data" }>;
type CommonText = (typeof SD_PATTERNS_AND_DATA_TRANSLATIONS)["id"]["common"];
type ShapeName = keyof CommonText["symbolNames"];
type ColorName = keyof CommonText["colorNames"];
type DataIconName = keyof CommonText["dataIconNames"];

const SHAPES: ShapeName[] = ["circle", "square", "triangle", "star", "heart", "diamond", "leaf", "moon"];
const COLORS: ColorName[] = ["red", "blue", "yellow", "green", "purple", "orange", "pink", "teal"];

const TOKEN_COLORS: Record<ColorName, string> = {
  red: "#f43f5e",
  blue: "#0ea5e9",
  yellow: "#facc15",
  green: "#22c55e",
  purple: "#8b5cf6",
  orange: "#f97316",
  pink: "#ec4899",
  teal: "#14b8a6",
};

const DATA_COLORS: Record<ColorName, string> = {
  red: "#fb7185",
  blue: "#38bdf8",
  yellow: "#fbbf24",
  green: "#4ade80",
  purple: "#a78bfa",
  orange: "#fb923c",
  pink: "#f472b6",
  teal: "#2dd4bf",
};

const renderMath = (text: string) =>
  text.split(/(\$[^$\n]+\$)/g).map((part, index) => {
    if (part.startsWith("$") && part.endsWith("$")) {
      return <InlineMath key={index} math={part.slice(1, -1)} />;
    }
    return <span key={index}>{part}</span>;
  });

const accessibleText = (text: string) => text.replace(/\$/g, "");

const parseToken = (token: string) => {
  const [shapeKey, colorKey] = token.split("-");
  const shape = SHAPES.find((item) => item === shapeKey) ?? "circle";
  const color = COLORS.find((item) => item === colorKey) ?? "blue";
  return { shape, color };
};

const tokenLabel = (token: string, common: CommonText) => {
  const { shape, color } = parseToken(token);
  return `${common.colorNames[color]} ${common.symbolNames[shape]}`;
};

const ShapeArt = ({
  token,
  x,
  y,
  size,
  common,
  animated = false,
  delay = 0,
}: {
  token: string;
  x: number;
  y: number;
  size: number;
  common: CommonText;
  animated?: boolean;
  delay?: number;
}) => {
  const { shape, color } = parseToken(token);
  const fill = TOKEN_COLORS[color];
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 100})`} aria-label={tokenLabel(token, common)}>
      <g className={animated ? "pattern-token-pop" : undefined} style={{ animationDelay: `${delay}ms` }}>
        {shape === "circle" && <circle cx="50" cy="50" r="34" fill={fill} stroke="#ffffff" strokeWidth="5" />}
        {shape === "square" && <rect x="17" y="17" width="66" height="66" rx="14" fill={fill} stroke="#ffffff" strokeWidth="5" />}
        {shape === "triangle" && <path d="M50 12 89 82H11z" fill={fill} stroke="#ffffff" strokeWidth="5" strokeLinejoin="round" />}
        {shape === "star" && <path d="m50 10 11 27 29 2-22 19 7 28-25-15-25 15 7-28-22-19 29-2z" fill={fill} stroke="#ffffff" strokeWidth="5" strokeLinejoin="round" />}
        {shape === "heart" && <path d="M50 83 18 53C-2 31 26 7 50 30 74 7 102 31 82 53z" fill={fill} stroke="#ffffff" strokeWidth="5" strokeLinejoin="round" />}
        {shape === "diamond" && <path d="M50 9 89 50 50 91 11 50z" fill={fill} stroke="#ffffff" strokeWidth="5" strokeLinejoin="round" />}
        {shape === "leaf" && <path d="M17 76C18 33 49 12 84 15c3 38-18 68-61 70 15-22 29-35 47-49" fill={fill} stroke="#ffffff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />}
        {shape === "moon" && <path d="M70 18a35 35 0 1 0 12 62A34 34 0 0 1 70 18z" fill={fill} stroke="#ffffff" strokeWidth="5" strokeLinejoin="round" />}
        <circle cx="39" cy="39" r="4" fill="#ffffff" fillOpacity=".85" />
      </g>
    </g>
  );
};

const ShapeChoice = ({ token, common }: { token: string; common: CommonText }) => (
  <svg viewBox="0 0 100 100" className="mx-auto h-12 w-12 sm:h-14 sm:w-14" role="img" aria-label={tokenLabel(token, common)}>
    <ShapeArt token={token} x={0} y={0} size={100} common={common} />
  </svg>
);

const PicturePatternVisual = ({
  scene,
  label,
  common,
  revealAnswer,
  animated = false,
}: {
  scene: PatternScene;
  label: string;
  common: CommonText;
  revealAnswer?: string;
  animated?: boolean;
}) => {
  const cellWidth = 88;
  const gap = 22;
  const slotCount = scene.tokens.length + 1;
  const totalWidth = slotCount * cellWidth + (slotCount - 1) * gap;
  const startX = (760 - totalWidth) / 2;
  const sequence = revealAnswer ? [...scene.tokens, revealAnswer] : scene.tokens;

  return (
    <figure className="mx-auto w-full max-w-3xl">
      <svg viewBox="0 0 760 194" role="img" aria-label={label} className="mx-auto w-full">
        <title>{label}</title>
        <rect x="3" y="3" width="754" height="188" rx="24" fill="#fff7ed" stroke="#fed7aa" strokeWidth="3" />
        {Array.from({ length: slotCount }, (_, index) => {
          const x = startX + index * (cellWidth + gap);
          const isMissing = index === scene.tokens.length;
          const token = sequence[index];
          return (
            <g key={`pattern-slot-${index}`}>
              <rect
                x={x}
                y="62"
                width={cellWidth}
                height="86"
                rx="20"
                fill={isMissing ? "#fef3c7" : ["#e0f2fe", "#f3e8ff", "#dcfce7"][index % 3]}
                stroke={isMissing ? "#f59e0b" : "#ffffff"}
                strokeWidth={isMissing ? "3" : "2"}
                strokeDasharray={isMissing ? "6 5" : undefined}
                className={animated && !isMissing ? "pattern-card-hop" : undefined}
                style={{ animationDelay: `${index * 115}ms` }}
              />
              {token ? (
                <ShapeArt token={token} x={x + 12} y={72} size={64} common={common} animated={animated} delay={index * 115} />
              ) : (
                <text x={x + cellWidth / 2} y="119" textAnchor="middle" fill="#b45309" fontSize="30" fontWeight="900">?</text>
              )}
              {index < slotCount - 1 && (
                <path
                  d={`M${x + cellWidth + 3} 105h${gap - 6}m${gap - 11} -5 5 5-5 5`}
                  fill="none"
                  stroke={animated ? "#f97316" : "#94a3b8"}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={animated ? "pattern-arrow-dash" : undefined}
                  style={{ animationDelay: `${index * 120}ms` }}
                />
              )}
            </g>
          );
        })}
        {animated && (
          <g className="pattern-orbit-spark" aria-hidden="true">
            <circle cx="45" cy="34" r="7" fill="#fbbf24" />
            <path d="m700 28 4 9 10 1-8 6 3 10-9-5-8 5 3-10-8-6 10-1z" fill="#fb7185" />
          </g>
        )}
      </svg>
    </figure>
  );
};

const NumberPatternVisual = ({
  scene,
  label,
  revealAnswer,
  animated = false,
}: {
  scene: NumberScene;
  label: string;
  revealAnswer?: string;
  animated?: boolean;
}) => {
  const values = [...scene.values];
  if (revealAnswer) values[scene.missingIndex] = Number(accessibleText(revealAnswer));
  const cardWidth = 92;
  const gap = 38;
  const startX = 64;

  return (
    <figure className="mx-auto w-full max-w-3xl">
      <svg viewBox="0 0 760 220" role="img" aria-label={label} className="mx-auto w-full">
        <title>{label}</title>
        <rect x="3" y="3" width="754" height="214" rx="24" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="3" />
        <path d="M54 174H706" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
        {values.map((value, index) => {
          const x = startX + index * (cardWidth + gap);
          const isMissing = index === scene.missingIndex && !revealAnswer;
          const isRevealedAnswer = index === scene.missingIndex && Boolean(revealAnswer);
          const text = isMissing ? "?" : String(value);
          return (
            <g key={`number-card-${index}`} className={animated ? "number-card-fly" : undefined} style={{ animationDelay: `${index * 110}ms` }}>
              <rect
                x={x}
                y="74"
                width={cardWidth}
                height="68"
                rx="18"
                fill={isMissing ? "#fef3c7" : isRevealedAnswer ? "#dcfce7" : ["#bae6fd", "#ddd6fe", "#bbf7d0"][index % 3]}
                stroke={isMissing ? "#f59e0b" : isRevealedAnswer ? "#22c55e" : "#38bdf8"}
                strokeWidth={isMissing || isRevealedAnswer ? "3" : "2"}
                strokeDasharray={isMissing ? "6 5" : undefined}
              />
              <text x={x + cardWidth / 2} y="120" textAnchor="middle" fill={isMissing ? "#b45309" : "#0c4a6e"} fontSize="27" fontWeight="900">{text}</text>
              <path d={`M${x + cardWidth / 2} 143v31`} stroke={isMissing ? "#f59e0b" : "#94a3b8"} strokeWidth="2" />
              <circle cx={x + cardWidth / 2} cy="174" r="6" fill={isMissing ? "#f59e0b" : "#8b5cf6"} className={animated ? "number-stop-pulse" : undefined} />
              {index < values.length - 1 && (
                <g>
                  <path
                    d={`M${x + cardWidth / 2 + 11} 59 Q${x + cardWidth + gap / 2} 28 ${x + cardWidth + gap + cardWidth / 2 - 11} 59`}
                    fill="none"
                    stroke="#8b5cf6"
                    strokeWidth="3"
                    strokeDasharray="5 6"
                    className={animated ? "number-hop-trail" : undefined}
                    style={{ animationDelay: `${index * 130}ms` }}
                  />
                  <text x={x + cardWidth + gap / 2} y="41" textAnchor="middle" fill="#6d28d9" fontSize="13" fontWeight="900">
                    {scene.jump > 0 ? "+" : "−"}{Math.abs(scene.jump)}
                  </text>
                </g>
              )}
            </g>
          );
        })}
        {animated && (
          <g className="number-rocket-wiggle" aria-hidden="true">
            <path d="M712 49c-12 0-22 9-24 22l13-3 9 9 3-13c12-2 21-12 21-24-9 1-17 4-22 9z" fill="#fb7185" stroke="#be123c" strokeWidth="2" />
            <circle cx="719" cy="48" r="3" fill="#ffffff" />
            <path d="M690 72l-8 9m16-6-4 12" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </figure>
  );
};

const PictureIcon = ({
  icon,
  color,
  x,
  y,
  scale = 1,
  animated = false,
  delay = 0,
}: {
  icon: DataIconName;
  color: ColorName;
  x: number;
  y: number;
  scale?: number;
  animated?: boolean;
  delay?: number;
}) => {
  const fill = DATA_COLORS[color];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} aria-hidden="true">
      <g className={animated ? "data-picture-pop" : undefined} style={{ animationDelay: `${delay}ms` }}>
        {icon === "apple" && (
          <>
            <path d="M50 31c-17-17-42-3-37 25 4 22 17 35 29 30 6-2 10-2 16 0 12 5 25-8 29-30 5-28-20-42-37-25z" fill={fill} stroke="#ffffff" strokeWidth="5" />
            <path d="M50 31q-3-16 7-24" fill="none" stroke="#854d0e" strokeWidth="6" strokeLinecap="round" />
            <path d="M55 15q18-12 25 2-14 8-25-2z" fill="#4ade80" stroke="#15803d" strokeWidth="3" />
          </>
        )}
        {icon === "banana" && <path d="M15 28q25 38 68 15-9 37-45 38-25-13-23-53z" fill={fill} stroke="#ffffff" strokeWidth="6" strokeLinejoin="round" />}
        {icon === "orange" && (
          <>
            <circle cx="50" cy="53" r="34" fill={fill} stroke="#ffffff" strokeWidth="5" />
            <path d="M50 20q4-14 15-12-2 13-15 12z" fill="#4ade80" stroke="#15803d" strokeWidth="3" />
            <circle cx="39" cy="41" r="5" fill="#ffffff" fillOpacity=".5" />
          </>
        )}
        {(icon === "cat" || icon === "dog") && (
          <>
            <path d={icon === "cat" ? "M17 30 14 10l21 13q15-8 30 0L86 10l-3 20q8 11 5 28-5 27-38 27T17 58q-3-17 0-28z" : "M18 29Q0 10 15 8l24 15q11-5 22 0L84 8q15 2-3 21 9 20 1 37-11 20-32 19-21 1-32-19-8-17 0-37z"} fill={fill} stroke="#ffffff" strokeWidth="5" strokeLinejoin="round" />
            <circle cx="39" cy="48" r="4" fill="#334155" /><circle cx="61" cy="48" r="4" fill="#334155" />
            <path d="M46 59q4 5 8 0m-4-3v5" fill="none" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
          </>
        )}
        {icon === "fish" && (
          <>
            <path d="M18 50q30-34 61 0-31 34-61 0zm61 0 17-17v34z" fill={fill} stroke="#ffffff" strokeWidth="5" strokeLinejoin="round" />
            <circle cx="39" cy="46" r="4" fill="#334155" /><path d="M50 36v28" stroke="#ffffff" strokeWidth="3" opacity=".8" />
          </>
        )}
        {icon === "ball" && (
          <>
            <circle cx="50" cy="50" r="36" fill={fill} stroke="#ffffff" strokeWidth="5" />
            <path d="M16 43q34 15 68 0M35 17q-7 32 0 66m30-66q7 34 0 66" fill="none" stroke="#ffffff" strokeWidth="4" opacity=".8" />
          </>
        )}
        {icon === "book" && (
          <>
            <path d="M14 23q20-10 36 2 16-12 36-2v55q-20-10-36 2-16-12-36-2z" fill={fill} stroke="#ffffff" strokeWidth="5" strokeLinejoin="round" />
            <path d="M50 26v54m-27-43q12-4 21 2m12 0q9-6 21-2" fill="none" stroke="#ffffff" strokeWidth="3" />
          </>
        )}
        {icon === "bike" && (
          <>
            <circle cx="26" cy="67" r="17" fill="none" stroke={fill} strokeWidth="7" />
            <circle cx="76" cy="67" r="17" fill="none" stroke={fill} strokeWidth="7" />
            <path d="m26 67 19-28 15 28H26l17-19h23l10 19m-39-29h-12" fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
        {icon === "bus" && (
          <>
            <rect x="13" y="23" width="74" height="51" rx="12" fill={fill} stroke="#ffffff" strokeWidth="5" />
            <path d="M23 31h20v19H23zm27 0h27v19H50z" fill="#e0f2fe" />
            <circle cx="30" cy="76" r="8" fill="#334155" /><circle cx="70" cy="76" r="8" fill="#334155" />
          </>
        )}
        {icon === "flower" && (
          <>
            {[0, 60, 120, 180, 240, 300].map((degrees) => <circle key={degrees} cx="50" cy="27" r="15" fill={fill} stroke="#ffffff" strokeWidth="3" transform={`rotate(${degrees} 50 50)`} />)}
            <circle cx="50" cy="50" r="15" fill="#facc15" stroke="#ffffff" strokeWidth="4" />
          </>
        )}
        {icon === "kite" && (
          <>
            <path d="m50 12 34 35-34 38-34-38z" fill={fill} stroke="#ffffff" strokeWidth="5" strokeLinejoin="round" />
            <path d="m50 12v73m-34-38h68M50 85q-13 9 0 15t0 15" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
          </>
        )}
        {icon === "star" && <path d="m50 10 11 27 29 2-22 19 7 28-25-15-25 15 7-28-22-19 29-2z" fill={fill} stroke="#ffffff" strokeWidth="5" strokeLinejoin="round" />}
        <circle cx="35" cy="34" r="4" fill="#ffffff" fillOpacity=".7" />
      </g>
    </g>
  );
};

const PictureDataVisual = ({
  scene,
  label,
  common,
  votesShown = scene.votes.length,
  animated = false,
}: {
  scene: DataScene;
  label: string;
  common: CommonText;
  votesShown?: number;
  animated?: boolean;
}) => {
  const visibleVotes = scene.votes.slice(0, votesShown);
  const counts = scene.categories.map((_, index) => visibleVotes.filter((vote) => vote === index).length);
  const height = 88 + scene.categories.length * 58;
  const chartDescription = scene.categories.map((category, index) => `${category.label}: ${counts[index]}`).join(", ");

  return (
    <figure className="mx-auto w-full max-w-3xl">
      <svg viewBox={`0 0 760 ${height}`} role="img" aria-label={`${label}: ${chartDescription}`} className="mx-auto w-full">
        <title>{label}</title>
        <rect x="3" y="3" width="754" height={height - 6} rx="24" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="3" />
        <text x="22" y="37" fill="#166534" fontSize="15" fontWeight="900">{common.voteProgress}</text>
        {scene.categories.map((category, categoryIndex) => {
          const y = 77 + categoryIndex * 58;
          const count = counts[categoryIndex];
          return (
            <g key={`data-category-${categoryIndex}`}>
              <rect x="14" y={y - 26} width="732" height="50" rx="16" fill={categoryIndex % 2 === 0 ? "#ffffff" : "#ecfdf5"} stroke="#d1fae5" strokeWidth="1.5" />
              <text x="27" y={y + 5} fill="#14532d" fontSize="14" fontWeight="800">{category.label}</text>
              {visibleVotes.map((vote, voteIndex) => vote === categoryIndex ? (
                <PictureIcon
                  key={`vote-${voteIndex}`}
                  icon={category.icon}
                  color={category.color}
                  x={215 + countsForBefore(visibleVotes, categoryIndex, voteIndex) * 40}
                  y={y}
                  scale={0.29}
                  animated={animated}
                  delay={voteIndex * 75}
                />
              ) : null)}
              <circle cx="702" cy={y} r="17" fill={DATA_COLORS[category.color]} />
              <text x="702" y={y + 6} textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="900">{count}</text>
            </g>
          );
        })}
        {animated && (
          <g className="data-chart-spark" aria-hidden="true">
            <path d="m716 25 3 7 7 1-6 4 2 7-6-4-6 4 2-7-6-4 7-1z" fill="#f59e0b" />
            <circle cx="678" cy="35" r="4" fill="#38bdf8" />
          </g>
        )}
      </svg>
    </figure>
  );
};

const countsForBefore = (votes: number[], categoryIndex: number, voteIndex: number) =>
  votes.slice(0, voteIndex).filter((vote) => vote === categoryIndex).length;

const SceneVisual = ({
  scene,
  label,
  common,
  revealAnswer,
  votesShown,
  animated = false,
}: {
  scene: Scene;
  label: string;
  common: CommonText;
  revealAnswer?: string;
  votesShown?: number;
  animated?: boolean;
}) => {
  if (scene.type === "picture-pattern") {
    return <PicturePatternVisual scene={scene} label={label} common={common} revealAnswer={revealAnswer} animated={animated} />;
  }
  if (scene.type === "number-pattern") {
    return <NumberPatternVisual scene={scene} label={label} revealAnswer={revealAnswer} animated={animated} />;
  }
  return <PictureDataVisual scene={scene} label={label} common={common} votesShown={votesShown} animated={animated} />;
};

const celebrate = (index: number) => (
  <svg viewBox="0 0 200 60" className="mx-auto h-12 w-40" aria-hidden="true">
    {[24, 62, 100, 138, 176].map((x, starIndex) => (
      <path
        key={x}
        className="pattern-win-star"
        style={{ animationDelay: `${starIndex * 90 + index * 10}ms` }}
        d={`m${x} 6 6 15 16 1-12 10 4 16-14-9-14 9 4-16-12-10 16-1z`}
        fill={["#fbbf24", "#fb7185", "#38bdf8", "#a78bfa", "#4ade80"][starIndex]}
      />
    ))}
  </svg>
);

const countDataAnswer = (scene: DataScene, answer: string) => {
  const counts = scene.categories.map((_, index) => scene.votes.filter((vote) => vote === index).length);
  if (scene.questionKind === "most") return scene.categories[counts.indexOf(Math.max(...counts))]?.label;
  if (scene.questionKind === "least") return scene.categories[counts.indexOf(Math.min(...counts))]?.label;
  if (scene.questionKind === "count") return `$${counts[scene.focusIndex ?? 0]}$`;
  if (scene.questionKind === "difference") return `$${Math.abs(counts[scene.firstIndex ?? 0] - counts[scene.secondIndex ?? 0])}$`;
  return answer;
};

const PatternsAndDataPage = ({ lessonId }: Props) => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { isDark, theme } = useTheme();
  const content = pickLang(SD_PATTERNS_AND_DATA_TRANSLATIONS, language);
  const lesson = content.lessons[lessonId];
  const [roundIndex, setRoundIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [completedRounds, setCompletedRounds] = useState(0);
  const [votesShown, setVotesShown] = useState(0);
  const [replayKey, setReplayKey] = useState(0);
  const challenge = lesson.examples[roundIndex % lesson.examples.length];
  const scene = challenge.scene;
  const isDataActivity = scene.type === "picture-data";
  const canAnswer = !isDataActivity || votesShown >= scene.votes.length;
  const correctAnswer = scene.type === "picture-data" ? countDataAnswer(scene, challenge.answer) : challenge.answer;
  const solvedToken = feedback === "correct" && scene.type === "picture-pattern" ? challenge.answer : undefined;
  const solvedNumber = feedback === "correct" && scene.type === "number-pattern" ? challenge.answer : undefined;

  const outerBg = isDark
    ? "gradient-space"
    : theme === "pastel"
      ? "bg-gradient-to-br from-purple-50 via-white to-pink-50"
      : theme === "forest"
        ? "bg-gradient-to-br from-green-50 via-white to-emerald-50"
        : theme === "sunset"
          ? "bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50"
          : "bg-gradient-to-br from-blue-50 via-white to-sky-50";
  const card = isDark
    ? "border-white/10 bg-slate-950/75 text-white"
    : "border-sky-200 bg-white/90 text-slate-800";
  const muted = isDark ? "text-white/65" : "text-slate-600";

  const resetActivity = () => {
    setSelectedAnswer(null);
    setFeedback(null);
    setVotesShown(0);
    setReplayKey((previous) => previous + 1);
  };
  const chooseAnswer = (answer: string) => {
    if (!canAnswer || feedback === "correct") return;
    playPopSound();
    setSelectedAnswer(answer);
    const isCorrect = answer === correctAnswer;
    setFeedback(isCorrect ? "correct" : "incorrect");
    if (isCorrect) setCompletedRounds((previous) => previous + 1);
  };
  const nextChallenge = () => {
    playPopSound();
    setRoundIndex((previous) => (previous + 1) % lesson.examples.length);
    resetActivity();
  };
  const retryChallenge = () => {
    playPopSound();
    resetActivity();
  };
  const replayAnimation = () => {
    playPopSound();
    setReplayKey((previous) => previous + 1);
  };
  const addVote = () => {
    if (scene.type !== "picture-data" || votesShown >= scene.votes.length) return;
    playPopSound();
    setVotesShown((previous) => Math.min(previous + 1, scene.votes.length));
  };

  return (
    <main className={`relative min-h-screen overflow-x-hidden ${outerBg}`}>
      {isDark && <Starfield />}
      <PageNavigation prevPath="/buku-animasi-matematika" />
      <style>{`
        @keyframes patternTokenPop {
          0% { opacity: 0; transform: translateY(20px) rotate(-35deg) scale(.35); }
          70% { opacity: 1; transform: translateY(-4px) rotate(8deg) scale(1.13); }
          100% { opacity: 1; transform: translateY(0) rotate(0) scale(1); }
        }
        @keyframes patternCardHop {
          0%, 100% { transform: translateY(0) rotate(0); }
          45% { transform: translateY(-9px) rotate(-2deg); }
          70% { transform: translateY(2px) rotate(2deg); }
        }
        @keyframes patternArrowDash {
          from { stroke-dasharray: 1 40; stroke-dashoffset: 40; opacity: .35; }
          to { stroke-dasharray: 40 0; stroke-dashoffset: 0; opacity: 1; }
        }
        @keyframes patternOrbit {
          0%, 100% { transform: rotate(0) scale(.8); opacity: .45; }
          50% { transform: rotate(18deg) scale(1.15); opacity: 1; }
        }
        @keyframes numberCardFly {
          0% { opacity: 0; transform: translateY(-20px) scale(.7) rotate(-6deg); }
          70% { opacity: 1; transform: translateY(4px) scale(1.08) rotate(2deg); }
          100% { opacity: 1; transform: translateY(0) scale(1) rotate(0); }
        }
        @keyframes numberStopPulse {
          0%, 100% { transform: scale(.8); opacity: .6; }
          50% { transform: scale(1.5); opacity: 1; }
        }
        @keyframes numberHopTrail {
          from { stroke-dashoffset: 60; opacity: .25; }
          to { stroke-dashoffset: 0; opacity: 1; }
        }
        @keyframes rocketWiggle {
          0%, 100% { transform: translateY(0) rotate(-5deg); }
          50% { transform: translateY(-8px) rotate(8deg); }
        }
        @keyframes dataPicturePop {
          0% { opacity: 0; transform: translateY(-24px) scale(.45) rotate(-15deg); }
          70% { opacity: 1; transform: translateY(4px) scale(1.13) rotate(5deg); }
          100% { opacity: 1; transform: translateY(0) scale(1) rotate(0); }
        }
        @keyframes dataChartSpark {
          0%, 100% { transform: rotate(0) scale(.7); opacity: .4; }
          50% { transform: rotate(35deg) scale(1.3); opacity: 1; }
        }
        @keyframes patternWinStar {
          0% { opacity: 0; transform: scale(.2) rotate(-90deg); }
          65% { opacity: 1; transform: scale(1.3) rotate(18deg); }
          100% { opacity: 1; transform: scale(1) rotate(0); }
        }
        @keyframes patternWrongNudge {
          0%, 100% { transform: translateX(0); }
          30% { transform: translateX(-5px); }
          60% { transform: translateX(5px); }
        }
        .pattern-token-pop, .data-picture-pop { transform-box: fill-box; transform-origin: center; animation: patternTokenPop .55s cubic-bezier(.2,.75,.3,1) both; }
        .pattern-card-hop { transform-box: fill-box; transform-origin: center; animation: patternCardHop 1.8s ease-in-out infinite; }
        .pattern-arrow-dash { animation: patternArrowDash .45s ease-out both; }
        .pattern-orbit-spark { transform-box: fill-box; transform-origin: center; animation: patternOrbit 1.8s ease-in-out infinite; }
        .number-card-fly { transform-box: fill-box; transform-origin: center; animation: numberCardFly .58s cubic-bezier(.2,.75,.3,1) both; }
        .number-stop-pulse { transform-box: fill-box; transform-origin: center; animation: numberStopPulse 1s ease-in-out infinite; }
        .number-hop-trail { animation: numberHopTrail .65s ease-out both; }
        .number-rocket-wiggle { transform-box: fill-box; transform-origin: center; animation: rocketWiggle 1.4s ease-in-out infinite; }
        .data-chart-spark { transform-box: fill-box; transform-origin: center; animation: patternOrbit 1.6s ease-in-out infinite; }
        .pattern-win-star { transform-box: fill-box; transform-origin: center; animation: patternWinStar .55s cubic-bezier(.2,.75,.3,1) both; }
        .pattern-wrong-nudge { animation: patternWrongNudge .3s ease-in-out; }
        @media (prefers-reduced-motion: reduce) {
          .pattern-token-pop, .data-picture-pop, .pattern-card-hop, .pattern-arrow-dash,
          .pattern-orbit-spark, .number-card-fly, .number-stop-pulse, .number-hop-trail,
          .number-rocket-wiggle, .data-chart-spark, .pattern-win-star, .pattern-wrong-nudge {
            animation: none !important;
          }
          .pattern-token-pop, .data-picture-pop, .number-card-fly, .pattern-win-star {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>

      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 py-10 pb-24">
        <header className={`mb-6 rounded-3xl border p-5 shadow-lg shadow-cyan-950/10 md:p-8 ${card}`}>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-bold text-cyan-600 dark:text-cyan-300">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            {content.common.gradeLabel}
          </div>
          <h1 className="font-display text-2xl font-extrabold leading-tight md:text-4xl">{renderMath(lesson.title)}</h1>
          <p className={`mt-2 text-sm leading-relaxed md:text-base ${muted}`}>{lesson.subtitle}</p>
        </header>

        <section className={`mb-5 rounded-2xl border p-5 md:p-6 ${isDark ? "border-cyan-400/25 bg-cyan-950/45 text-white" : "border-cyan-200 bg-cyan-50 text-slate-800"}`}>
          <h2 className={`mb-2 flex items-center gap-2 text-lg font-extrabold ${isDark ? "text-cyan-200" : "text-cyan-800"}`}>
            <Sparkles className="h-5 w-5" aria-hidden="true" />{content.common.summaryTitle}
          </h2>
          <p className="text-sm leading-relaxed md:text-base"><strong>{lesson.highlightTerm}</strong> {renderMath(lesson.summary)}</p>
          <blockquote className={`mt-4 rounded-xl border-l-4 px-4 py-3 text-sm leading-relaxed ${isDark ? "border-amber-300 bg-amber-400/10 text-amber-100" : "border-amber-400 bg-amber-100/70 text-amber-950"}`}>
            <strong className="mr-1">{content.common.tipLabel}</strong>{renderMath(lesson.quote)}
          </blockquote>
          <div className={`mt-5 rounded-2xl border p-3 md:p-4 ${isDark ? "border-white/10 bg-white/5" : "border-cyan-100 bg-white/75"}`}>
            <p className={`mb-3 text-center text-sm font-bold ${muted}`}>{lesson.visualLabel}</p>
            <SceneVisual scene={lesson.examples[0].scene} label={lesson.visualLabel} common={content.common} animated />
          </div>
        </section>

        <section className={`mb-7 rounded-2xl border p-5 md:p-6 ${isDark ? "border-violet-400/20 bg-violet-950/35" : "border-violet-200 bg-violet-50/80"}`}>
          <h2 className={`mb-4 text-lg font-extrabold ${isDark ? "text-violet-200" : "text-violet-900"}`}>{lesson.stepsTitle}</h2>
          <ol className="grid gap-3 sm:grid-cols-2">
            {lesson.steps.map((step, index) => (
              <li key={`${lessonId}-step-${index}`} className={`flex items-start gap-3 rounded-xl border p-3 text-sm leading-relaxed ${isDark ? "border-white/10 bg-white/5 text-white/80" : "border-violet-100 bg-white text-slate-700"}`}>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-500/15 font-bold text-violet-600 dark:text-violet-200">{index + 1}</span>
                <span>{renderMath(step)}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="mb-8" aria-labelledby="patterns-data-examples-title">
          <h2 id="patterns-data-examples-title" className={`mb-4 text-xl font-extrabold ${isDark ? "text-white" : "text-slate-800"}`}>{content.common.exampleTitle}</h2>
          <div className="grid gap-4">
            {lesson.examples.map((example, index) => (
              <article key={`${lessonId}-example-${index}`} className={`rounded-2xl border p-4 md:p-5 ${card}`}>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-extrabold">{index + 1}. {example.title}</h3>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${
                    example.difficulty === "easy"
                      ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-200"
                      : example.difficulty === "medium"
                        ? "bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-200"
                        : "bg-rose-100 text-rose-800 dark:bg-rose-400/15 dark:text-rose-200"
                  }`}>{content.common.difficulty[example.difficulty]}</span>
                </div>
                <SceneVisual scene={example.scene} label={lesson.visualLabel} common={content.common} />
                <p className={`mt-3 text-sm leading-relaxed ${muted}`}><strong>{content.common.questionLabel}:</strong> {renderMath(example.question)}</p>
                <div className={`mt-3 rounded-xl p-3 ${isDark ? "bg-violet-400/10" : "bg-violet-50"}`}>
                  <p className={`text-xs font-bold uppercase tracking-wide ${isDark ? "text-violet-200" : "text-violet-800"}`}>{content.common.explanationLabel}</p>
                  <p className={`mt-1 text-sm leading-relaxed ${muted}`}>{renderMath(example.explanation)}</p>
                  <p className={`mt-2 text-sm font-bold ${isDark ? "text-emerald-200" : "text-emerald-800"}`}>
                    {content.common.answerLabel}: {example.scene.type === "picture-pattern" ? renderMath(`${tokenLabel(example.answer, content.common)}`) : renderMath(example.answer)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={`mb-8 overflow-hidden rounded-3xl border shadow-lg ${card}`} aria-labelledby="patterns-data-game-title">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-black/5 p-5 dark:border-white/10 md:p-6">
            <div>
              <h2 id="patterns-data-game-title" className="text-lg font-extrabold md:text-xl">{lesson.activityTitle}</h2>
              <p className={`mt-1 text-sm leading-relaxed ${muted}`}>{lesson.activityDescription}</p>
            </div>
            <div className={`rounded-full px-3 py-1.5 text-xs font-bold ${isDark ? "bg-emerald-400/10 text-emerald-200" : "bg-emerald-100 text-emerald-800"}`}>
              {content.common.progressLabel}: {completedRounds}
            </div>
          </div>
          <div className="p-4 md:p-6">
            <div className="flex flex-wrap justify-end gap-2">
              {scene.type === "picture-data" && votesShown > 0 && (
                <button type="button" onClick={resetActivity} className={`inline-flex min-h-10 items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold transition ${isDark ? "bg-white/10 text-white hover:bg-white/15" : "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"}`}>
                  <Database className="h-4 w-4" aria-hidden="true" />{content.common.resetVotes}
                </button>
              )}
              <button type="button" onClick={replayAnimation} className={`inline-flex min-h-10 items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold transition hover:scale-105 ${isDark ? "bg-white/10 text-white hover:bg-white/15" : "bg-violet-100 text-violet-800 hover:bg-violet-200"}`}>
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                {scene.type === "picture-pattern" ? content.common.replayPattern : content.common.replay}
              </button>
            </div>
            <div key={replayKey} className="mt-2">
              <SceneVisual
                scene={scene}
                label={lesson.visualLabel}
                common={content.common}
                revealAnswer={feedback === "correct" ? challenge.answer : undefined}
                votesShown={scene.type === "picture-data" ? votesShown : undefined}
                animated
              />
            </div>
            {scene.type === "picture-data" && (
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={addVote}
                  disabled={votesShown >= scene.votes.length}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-emerald-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Database className="h-4 w-4" aria-hidden="true" />{content.common.addVote}
                </button>
                <span className={`rounded-full px-3 py-2 text-xs font-bold ${isDark ? "bg-white/10 text-white/80" : "bg-emerald-50 text-emerald-800"}`}>
                  {content.common.voteProgress}: {renderMath(`$${votesShown}$ / $${scene.votes.length}$`)}
                </span>
              </div>
            )}
            <p className={`mt-4 text-center text-sm font-bold ${isDark ? "text-white" : "text-slate-800"}`}>{lesson.activityPrompt}</p>
            <p className="mx-auto mt-2 max-w-2xl text-center text-lg font-extrabold leading-relaxed" aria-live="polite">
              {renderMath(challenge.question)}
            </p>
            {scene.type === "picture-data" && canAnswer && (
              <p className={`mt-3 text-center text-xs font-bold ${isDark ? "text-emerald-200" : "text-emerald-800"}`} role="status">{content.common.votesComplete}</p>
            )}
            <div className={`mx-auto mt-4 grid max-w-2xl grid-cols-1 gap-2 ${
              scene.type === "picture-pattern" ? "sm:grid-cols-3" : "sm:grid-cols-3"
            }`}>
              {challenge.choices.map((choice, index) => {
                const isSelected = selectedAnswer === choice;
                const isCorrectAnswer = feedback === "correct" && choice === correctAnswer;
                const isWrongAnswer = feedback === "incorrect" && isSelected;
                return (
                  <button
                    key={`${roundIndex}-${choice}-${index}`}
                    type="button"
                    aria-label={`${accessibleText(lesson.activityPrompt)} ${scene.type === "picture-pattern" ? tokenLabel(choice, content.common) : accessibleText(choice)}`}
                    aria-pressed={isSelected}
                    disabled={!canAnswer || feedback === "correct"}
                    onClick={() => chooseAnswer(choice)}
                    className={`min-h-14 rounded-xl border-2 px-3 py-2 text-base font-extrabold transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-55 ${
                      isCorrectAnswer
                        ? "border-emerald-500 bg-emerald-100 text-emerald-800 dark:bg-emerald-400/20 dark:text-emerald-100"
                        : isWrongAnswer
                          ? "border-rose-500 bg-rose-100 text-rose-800 dark:bg-rose-400/20 dark:text-rose-100"
                          : isDark
                            ? "border-white/15 bg-white/5 text-white hover:bg-white/10"
                            : "border-sky-200 bg-white text-slate-800 hover:bg-sky-50"
                    }`}
                    style={{ animationDelay: `${index * 110}ms` }}
                  >
                    {scene.type === "picture-pattern"
                      ? <ShapeChoice token={choice} common={content.common} />
                      : renderMath(choice)}
                  </button>
                );
              })}
            </div>
            {feedback && (
              <div className={`mt-4 text-center text-sm font-bold ${feedback === "correct" ? "text-emerald-700 dark:text-emerald-200" : "text-rose-700 dark:text-rose-200"}`} role="status">
                {feedback === "correct" && celebrate(roundIndex)}
                <p className={feedback === "incorrect" ? "pattern-wrong-nudge" : ""}>
                  {feedback === "correct" ? <><CheckCircle2 className="mr-1 inline h-5 w-5" aria-hidden="true" />{content.common.correct}</> : content.common.incorrect}
                </p>
              </div>
            )}
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              {feedback === "incorrect" && (
                <button type="button" onClick={retryChallenge} className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 py-2 text-sm font-bold transition ${isDark ? "border-sky-300/30 text-sky-100 hover:bg-white/10" : "border-sky-300 text-sky-800 hover:bg-sky-50"}`}>
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />{content.common.retry}
                </button>
              )}
              {feedback === "correct" && (
                <button type="button" onClick={nextChallenge} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-sky-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-sky-700">
                  {content.common.nextChallenge}<ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </section>

        <button type="button" onClick={() => navigate("/buku-animasi-matematika")} className={`mx-auto flex min-h-11 items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold ${isDark ? "text-white/80 hover:bg-white/10" : "text-slate-700 hover:bg-white/70"}`}>
          <ArrowRight className="h-4 w-4 rotate-180" aria-hidden="true" />{content.common.back}
        </button>
      </div>
    </main>
  );
};

export default PatternsAndDataPage;
