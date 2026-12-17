import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, BookOpen, CalendarDays, CheckCircle2, Clock3, RotateCcw, Sparkles } from "lucide-react";
import { InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";
import { playPopSound } from "@/hooks/useAudio";
import { pickLang } from "@/lib/pickLang";
import {
  SD_GRADE_2_TIME_TRANSLATIONS,
  type Grade2TimeLessonId,
} from "@/data/sdWaktuKelas2";

type Props = { lessonId: Grade2TimeLessonId };
type Feedback = "correct" | "incorrect" | null;
type Lesson = (typeof SD_GRADE_2_TIME_TRANSLATIONS)["id"]["lessons"][Grade2TimeLessonId];
type Example = Lesson["examples"][number];
type Model = Example["model"];
type CommonText = (typeof SD_GRADE_2_TIME_TRANSLATIONS)["id"]["common"];
type PlaygroundSettings = Lesson["playground"];

const DATE_LOCALES: Record<Language, string> = {
  id: "id-ID",
  en: "en-US",
  "ms-MY": "ms-MY",
  ja: "ja-JP",
  "zh-CN": "zh-CN",
  ru: "ru-RU",
};

const renderMath = (text: string) =>
  text.split(/(\$[^$\n]+\$)/g).map((part, index) => {
    if (part.startsWith("$") && part.endsWith("$")) {
      return <InlineMath key={index} math={part.slice(1, -1)} />;
    }
    return <span key={index}>{part}</span>;
  });

const formatClockTime = (hour: number, minute: number) => `${hour}:${String(minute).padStart(2, "0")}`;

const ClockIllustration = ({
  hour,
  minute,
  common,
  label,
  showDigital = true,
  animated = false,
}: {
  hour: number;
  minute: number;
  common: CommonText;
  label: string;
  showDigital?: boolean;
  animated?: boolean;
}) => {
  const centerX = 180;
  const centerY = 155;
  const radius = 125;
  const hourAngle = ((hour % 12) + minute / 60) * 30 - 90;
  const minuteAngle = minute * 6 - 90;
  const handPoint = (angle: number, length: number) => ({
    x: centerX + length * Math.cos((angle * Math.PI) / 180),
    y: centerY + length * Math.sin((angle * Math.PI) / 180),
  });
  const hourEnd = handPoint(hourAngle, 65);
  const minuteEnd = handPoint(minuteAngle, 94);
  const timeLabel = showDigital ? formatClockTime(hour, minute) : label;

  return (
    <figure className="mx-auto w-full max-w-md rounded-3xl border-2 border-sky-100 bg-gradient-to-br from-sky-50 via-white to-amber-50 p-3 sm:p-5">
      <figcaption className="sr-only">{label}</figcaption>
      <svg viewBox="0 0 360 350" role="img" aria-label={`${label}${showDigital ? ` ${timeLabel}` : ""}`} className="mx-auto w-full">
        <title>{label}</title>
        <circle cx={centerX} cy={centerY} r={radius + 8} fill="#e0f2fe" />
        <circle cx={centerX} cy={centerY} r={radius} fill="white" stroke="#0284c7" strokeWidth="5" />
        {Array.from({ length: 60 }, (_, index) => {
          const angle = (index * 6 - 90) * (Math.PI / 180);
          const major = index % 5 === 0;
          const innerRadius = major ? radius - 16 : radius - 9;
          return (
            <line
              key={`minute-mark-${index}`}
              x1={centerX + innerRadius * Math.cos(angle)}
              y1={centerY + innerRadius * Math.sin(angle)}
              x2={centerX + (radius - 4) * Math.cos(angle)}
              y2={centerY + (radius - 4) * Math.sin(angle)}
              stroke={major ? "#0c4a6e" : "#7dd3fc"}
              strokeWidth={major ? 3 : 1.4}
            />
          );
        })}
        {Array.from({ length: 12 }, (_, index) => {
          const number = index === 0 ? 12 : index;
          const angle = (number * 30 - 90) * (Math.PI / 180);
          const textX = centerX + 96 * Math.cos(angle);
          const textY = centerY + 96 * Math.sin(angle) + 6;
          return (
            <text key={`hour-${number}`} x={textX} y={textY} textAnchor="middle" fill="#0c4a6e" fontSize="19" fontWeight="800">
              {number}
            </text>
          );
        })}
        <line x1={centerX} y1={centerY} x2={hourEnd.x} y2={hourEnd.y} stroke="#f97316" strokeWidth="9" strokeLinecap="round" />
        <line
          x1={centerX}
          y1={centerY}
          x2={minuteEnd.x}
          y2={minuteEnd.y}
          stroke="#0284c7"
          strokeWidth="5"
          strokeLinecap="round"
          className={animated ? "clock-minute-hand" : undefined}
        />
        <circle cx={centerX} cy={centerY} r="9" fill="#facc15" stroke="#92400e" strokeWidth="3" />
        {showDigital && (
          <text x="180" y="330" textAnchor="middle" fill="#0f172a" fontSize="25" fontWeight="800">
            {formatClockTime(hour, minute)}
          </text>
        )}
      </svg>
      <div className="mt-1 flex flex-wrap justify-center gap-x-4 gap-y-1 text-center text-xs font-bold text-slate-600">
        <span><span className="mr-1 inline-block h-2 w-5 rounded-full bg-orange-500 align-middle" />{common.hourHand}</span>
        <span><span className="mr-1 inline-block h-1 w-5 rounded-full bg-sky-600 align-middle" />{common.minuteHand}</span>
      </div>
    </figure>
  );
};

const CalendarIllustration = ({
  monthIndex,
  day,
  common,
  language,
  label,
}: {
  monthIndex: number;
  day: number;
  common: CommonText;
  language: Language;
  label: string;
}) => {
  const firstWeekday = new Date(2024, monthIndex, 1).getDay();
  const daysInMonth = new Date(2024, monthIndex + 1, 0).getDate();
  const dateText = new Intl.DateTimeFormat(DATE_LOCALES[language], { day: "numeric", month: "long" })
    .format(new Date(2024, monthIndex, day));
  const dateCells = Array.from({ length: Math.ceil((firstWeekday + daysInMonth) / 7) * 7 }, (_, index) => {
    const date = index - firstWeekday + 1;
    return date > 0 && date <= daysInMonth ? date : null;
  });

  return (
    <figure className="mx-auto w-full max-w-xl rounded-3xl border-2 border-violet-100 bg-gradient-to-br from-violet-50 via-white to-cyan-50 p-4 sm:p-6">
      <figcaption className="sr-only">{label}</figcaption>
      <div role="img" aria-label={`${label}: ${dateText}`} className="overflow-hidden rounded-2xl border border-violet-200 bg-white shadow-sm">
        <div className="flex items-center justify-center gap-2 bg-violet-600 px-3 py-3 text-lg font-extrabold text-white">
          <CalendarDays className="h-5 w-5" aria-hidden="true" />
          {common.months[monthIndex]}
        </div>
        <div className="grid grid-cols-7 gap-1 p-2 text-center">
          {common.weekdaysShort.map((weekday, index) => (
            <span key={`weekday-${index}`} className="py-1 text-xs font-extrabold text-violet-800">{weekday}</span>
          ))}
          {dateCells.map((date, index) => (
            <span
              key={`date-${index}`}
              className={`flex aspect-square items-center justify-center rounded-full text-sm font-bold ${
                date === day
                  ? "bg-amber-400 text-amber-950 ring-2 ring-amber-600 calendar-date-selected"
                  : date
                    ? "text-slate-700"
                    : "text-transparent"
              }`}
              aria-current={date === day ? "date" : undefined}
            >
              {date ?? " "}
            </span>
          ))}
        </div>
      </div>
      <p className="mt-3 text-center text-sm font-extrabold text-violet-900">{common.selectedDate}: {dateText}</p>
    </figure>
  );
};

const TimeIllustration = ({
  model,
  common,
  language,
  label,
  showDigital = true,
  animated = false,
}: {
  model: Model;
  common: CommonText;
  language: Language;
  label: string;
  showDigital?: boolean;
  animated?: boolean;
}) => model.kind === "clock"
  ? <ClockIllustration hour={model.hour} minute={model.minute} common={common} label={label} showDigital={showDigital} animated={animated} />
  : <CalendarIllustration monthIndex={model.monthIndex} day={model.day} common={common} language={language} label={label} />;

const InteractivePlayground = ({
  settings,
  common,
  language,
  isDark,
}: {
  settings: PlaygroundSettings;
  common: CommonText;
  language: Language;
  isDark: boolean;
}) => {
  const [hour, setHour] = useState(settings.kind === "calendar" ? 3 : settings.hour);
  const [minute, setMinute] = useState(settings.kind === "clock-basic" || settings.kind === "clock-minutes" ? settings.minute : 0);
  const [monthIndex, setMonthIndex] = useState(settings.kind === "calendar" ? settings.monthIndex : 3);
  const [day, setDay] = useState(settings.kind === "calendar" ? settings.day : 15);
  const surface = isDark ? "border-white/10 bg-white/5" : "border-sky-100 bg-white/85";
  const secondaryText = isDark ? "text-white/70" : "text-slate-600";
  const buttonClass = isDark
    ? "border-white/15 bg-slate-900 text-white hover:bg-slate-800"
    : "border-sky-200 bg-white text-slate-800 hover:bg-sky-50";

  const adjustHour = (amount: number) => {
    playPopSound();
    setHour((value) => ((value - 1 + amount + 12) % 12) + 1);
  };
  const adjustMinutes = (amount: number) => {
    playPopSound();
    const nextMinute = minute + amount;
    if (nextMinute >= 60) {
      setHour((value) => (value % 12) + 1);
      setMinute(nextMinute - 60);
    } else if (nextMinute < 0) {
      setHour((value) => (value === 1 ? 12 : value - 1));
      setMinute(nextMinute + 60);
    } else {
      setMinute(nextMinute);
    }
  };
  const adjustDate = (amount: number) => {
    playPopSound();
    const nextDate = new Date(2024, monthIndex, day + amount);
    setMonthIndex(nextDate.getMonth());
    setDay(nextDate.getDate());
  };
  const adjustMonth = (amount: number) => {
    playPopSound();
    const nextMonth = (monthIndex + amount + 12) % 12;
    const daysInNextMonth = new Date(2024, nextMonth + 1, 0).getDate();
    setMonthIndex(nextMonth);
    setDay((value) => Math.min(value, daysInNextMonth));
  };

  return (
    <section className={`mb-7 overflow-hidden rounded-3xl border p-5 shadow-lg md:p-7 ${isDark ? "border-amber-300/20 bg-slate-950/75 text-white" : "border-amber-200 bg-gradient-to-br from-amber-50 via-white to-cyan-50 text-slate-800"}`}>
      <div className="flex items-center justify-center gap-3">
        <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full ${isDark ? "bg-amber-400/15 text-amber-200" : "bg-amber-100 text-amber-700"}`}>
          {settings.kind === "calendar" ? <CalendarDays className="h-9 w-9" aria-hidden="true" /> : <Clock3 className="h-9 w-9" aria-hidden="true" />}
        </div>
        <div className="max-w-2xl">
          <h2 className={`text-xl font-extrabold ${isDark ? "text-amber-200" : "text-amber-900"}`}>{settings.title}</h2>
          <p className={`mt-1 text-sm leading-relaxed ${secondaryText}`}>{settings.description}</p>
        </div>
      </div>
      <div className={`mt-4 rounded-3xl border p-3 sm:p-5 ${surface}`}>
        {(settings.kind === "clock-basic" || settings.kind === "clock-minutes") && (
          <>
            <ClockIllustration hour={hour} minute={minute} common={common} label={settings.title} animated />
            <p className={`mt-3 text-center text-sm font-bold ${secondaryText}`} aria-live="polite">
              {common.currentTime}: {formatClockTime(hour, minute)}
            </p>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              <button type="button" onClick={() => adjustHour(-1)} className={`min-h-10 rounded-xl border px-3 py-2 text-xs font-bold sm:text-sm ${buttonClass}`}>{common.hourBack}</button>
              <button type="button" onClick={() => adjustHour(1)} className={`min-h-10 rounded-xl border px-3 py-2 text-xs font-bold sm:text-sm ${buttonClass}`}>{common.hourForward}</button>
              {settings.kind === "clock-basic" ? (
                <button
                  type="button"
                  aria-pressed={minute === 30}
                  onClick={() => {
                    playPopSound();
                    setMinute((value) => value === 0 ? 30 : 0);
                  }}
                  className="min-h-10 rounded-xl bg-sky-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-sky-700 sm:text-sm"
                >
                  {minute === 0 ? common.showHalfHour : common.showFullHour}
                </button>
              ) : (
                <>
                  <button type="button" onClick={() => adjustMinutes(-5)} className={`min-h-10 rounded-xl border px-3 py-2 text-xs font-bold sm:text-sm ${buttonClass}`}>{common.minuteBack}</button>
                  <button type="button" onClick={() => adjustMinutes(5)} className="min-h-10 rounded-xl bg-sky-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-sky-700 sm:text-sm">{common.minuteForward}</button>
                </>
              )}
            </div>
          </>
        )}
        {settings.kind === "calendar" && (
          <>
            <CalendarIllustration monthIndex={monthIndex} day={day} common={common} language={language} label={settings.title} />
            <p className={`mt-3 text-center text-sm font-bold ${secondaryText}`}>{common.calendarPrompt}</p>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              <button type="button" onClick={() => adjustDate(-1)} className={`min-h-10 rounded-xl border px-3 py-2 text-xs font-bold sm:text-sm ${buttonClass}`}>{common.previousDay}</button>
              <button type="button" onClick={() => adjustDate(1)} className="min-h-10 rounded-xl bg-violet-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-violet-700 sm:text-sm">{common.nextDay}</button>
              <button type="button" onClick={() => adjustMonth(-1)} className={`min-h-10 rounded-xl border px-3 py-2 text-xs font-bold sm:text-sm ${buttonClass}`}>{common.previousMonth}</button>
              <button type="button" onClick={() => adjustMonth(1)} className={`min-h-10 rounded-xl border px-3 py-2 text-xs font-bold sm:text-sm ${buttonClass}`}>{common.nextMonth}</button>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

const TimePage = ({ lessonId }: Props) => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { isDark, theme } = useTheme();
  const content = pickLang(SD_GRADE_2_TIME_TRANSLATIONS, language);
  const lesson = content.lessons[lessonId];
  const [roundIndex, setRoundIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [completedRounds, setCompletedRounds] = useState(0);
  const challenge = lesson.examples[roundIndex % lesson.examples.length];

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

  const chooseAnswer = (answer: string) => {
    if (feedback === "correct") return;
    playPopSound();
    setSelectedAnswer(answer);
    const isCorrect = answer === challenge.answer;
    setFeedback(isCorrect ? "correct" : "incorrect");
    if (isCorrect) setCompletedRounds((previous) => previous + 1);
  };
  const nextChallenge = () => {
    playPopSound();
    setRoundIndex((previous) => (previous + 1) % lesson.examples.length);
    setSelectedAnswer(null);
    setFeedback(null);
  };
  const retryChallenge = () => {
    setSelectedAnswer(null);
    setFeedback(null);
  };

  return (
    <main className={`relative min-h-screen overflow-x-hidden ${outerBg}`}>
      {isDark && <Starfield />}
      <PageNavigation prevPath="/buku-animasi-matematika" />
      <style>{`
        @keyframes clockBuddyFloat {
          0%, 100% { transform: translateY(0) rotate(-1deg); }
          50% { transform: translateY(-5px) rotate(1deg); }
        }
        @keyframes clockHandSweep {
          from { transform: rotate(-8deg); }
          to { transform: rotate(0); }
        }
        .clock-minute-hand { transform-box: fill-box; transform-origin: center; animation: clockHandSweep .55s ease-out both; }
        .calendar-date-selected { animation: clockBuddyFloat 1.4s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .clock-minute-hand, .calendar-date-selected { animation: none !important; }
        }
      `}</style>

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 py-10 pb-24">
        <header className={`mb-6 rounded-3xl border p-5 shadow-lg shadow-cyan-950/10 md:p-8 ${card}`}>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-bold text-cyan-600 dark:text-cyan-300">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            {content.common.gradeLabel}
          </div>
          <h1 className="font-display text-2xl font-extrabold leading-tight md:text-4xl">{renderMath(lesson.title)}</h1>
          <p className={`mt-2 text-sm leading-relaxed md:text-base ${muted}`}>{lesson.subtitle}</p>
        </header>

        <section className={`mb-6 rounded-3xl border p-5 shadow-md md:p-7 ${isDark ? "border-cyan-400/25 bg-cyan-950/45 text-white" : "border-cyan-200 bg-cyan-50 text-slate-800"}`}>
          <h2 className={`mb-2 flex items-center gap-2 text-lg font-extrabold ${isDark ? "text-cyan-200" : "text-cyan-800"}`}>
            <Sparkles className="h-5 w-5" aria-hidden="true" />
            {content.common.summaryTitle}
          </h2>
          <p className="text-sm leading-relaxed md:text-base">
            <strong>{lesson.highlightTerm}</strong> {renderMath(lesson.summary)}
          </p>
          <blockquote className={`mt-4 rounded-xl border-l-4 px-4 py-3 text-sm leading-relaxed ${isDark ? "border-amber-300 bg-amber-400/10 text-amber-100" : "border-amber-400 bg-amber-100/70 text-amber-950"}`}>
            <strong className="mr-1">{content.common.tipLabel}</strong>{renderMath(lesson.quote)}
          </blockquote>
          <div className={`mt-5 rounded-2xl border p-3 md:p-4 ${isDark ? "border-white/10 bg-white/5" : "border-cyan-100 bg-white/75"}`}>
            <p className={`mb-3 text-center text-sm font-bold ${muted}`}>{lesson.visualLabel}</p>
            <TimeIllustration model={lesson.examples[0].model} common={content.common} language={language} label={lesson.visualLabel} animated />
          </div>
        </section>

        <InteractivePlayground key={lessonId} settings={lesson.playground} common={content.common} language={language} isDark={isDark} />

        <section className={`mb-7 rounded-2xl border p-5 md:p-6 ${isDark ? "border-violet-400/20 bg-violet-950/35" : "border-violet-200 bg-violet-50/80"}`}>
          <h2 className={`mb-4 text-lg font-extrabold ${isDark ? "text-violet-200" : "text-violet-900"}`}>{lesson.stepsTitle}</h2>
          <ol className="grid gap-3 sm:grid-cols-2">
            {lesson.steps.map((step, index) => (
              <li key={`${lessonId}-step-${index}`} className={`flex items-start gap-3 rounded-xl border p-3 text-sm leading-relaxed ${isDark ? "border-white/10 bg-white/5 text-white/80" : "border-violet-100 bg-white text-slate-700"}`}>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-500/15 font-bold text-violet-600 dark:text-violet-200">{index + 1}</span>
                {renderMath(step)}
              </li>
            ))}
          </ol>
        </section>

        <section className="mb-8" aria-labelledby="time-examples-title">
          <h2 id="time-examples-title" className={`mb-4 text-xl font-extrabold ${isDark ? "text-white" : "text-slate-800"}`}>{content.common.exampleTitle}</h2>
          <div className="grid gap-4 md:grid-cols-2">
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
                <TimeIllustration model={example.model} common={content.common} language={language} label={`${example.title}: ${lesson.visualLabel}`} />
                <p className={`mt-3 text-sm leading-relaxed ${muted}`}>
                  <strong>{content.common.questionLabel}:</strong> {renderMath(example.question)}
                </p>
                <div className={`mt-3 rounded-xl p-3 ${isDark ? "bg-violet-400/10" : "bg-violet-50"}`}>
                  <p className={`text-xs font-bold uppercase tracking-wide ${isDark ? "text-violet-200" : "text-violet-800"}`}>{content.common.explanationLabel}</p>
                  <p className={`mt-1 text-sm leading-relaxed ${muted}`}>{renderMath(example.explanation)}</p>
                  <p className={`mt-2 text-sm font-bold ${isDark ? "text-emerald-200" : "text-emerald-800"}`}>
                    {content.common.answerLabel}: {renderMath(example.answer)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={`mb-8 overflow-hidden rounded-3xl border shadow-lg ${card}`} aria-labelledby="time-game-title">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-black/5 p-5 dark:border-white/10 md:p-6">
            <div>
              <h2 id="time-game-title" className="text-lg font-extrabold md:text-xl">{lesson.activityTitle}</h2>
              <p className={`mt-1 text-sm leading-relaxed ${muted}`}>{lesson.activityDescription}</p>
            </div>
            <div className={`rounded-full px-3 py-1.5 text-xs font-bold ${isDark ? "bg-emerald-400/10 text-emerald-200" : "bg-emerald-100 text-emerald-800"}`}>
              {content.common.progressLabel}: {completedRounds}
            </div>
          </div>
          <div className="p-4 md:p-6">
            <div key={roundIndex}>
              <TimeIllustration model={challenge.model} common={content.common} language={language} label={lesson.visualLabel} showDigital={false} animated />
            </div>
            <p className={`mt-4 text-center text-sm font-bold ${muted}`}>{lesson.activityPrompt}</p>
            <p className="mx-auto mt-2 max-w-2xl text-center text-lg font-extrabold leading-relaxed" aria-live="polite">
              {renderMath(challenge.question)}
            </p>
            <div className="mx-auto mt-4 grid max-w-2xl grid-cols-1 gap-2 sm:grid-cols-3">
              {challenge.choices.map((choice, index) => {
                const isSelected = selectedAnswer === choice;
                const isCorrectAnswer = feedback === "correct" && choice === challenge.answer;
                const isWrongAnswer = feedback === "incorrect" && isSelected;
                return (
                  <button
                    key={`${roundIndex}-${choice}-${index}`}
                    type="button"
                    aria-label={`${content.common.activityPrompt} ${choice.replace(/\$/g, "")}`}
                    aria-pressed={isSelected}
                    disabled={feedback === "correct"}
                    onClick={() => chooseAnswer(choice)}
                    className={`min-h-12 rounded-xl border-2 px-3 py-2 text-base font-extrabold transition active:scale-95 disabled:cursor-default ${
                      isCorrectAnswer
                        ? "border-emerald-500 bg-emerald-100 text-emerald-800 dark:bg-emerald-400/20 dark:text-emerald-100"
                        : isWrongAnswer
                          ? "border-rose-500 bg-rose-100 text-rose-800 dark:bg-rose-400/20 dark:text-rose-100"
                          : isDark
                            ? "border-white/15 bg-white/5 text-white hover:bg-white/10"
                            : "border-sky-200 bg-white text-slate-800 hover:bg-sky-50"
                    }`}
                  >
                    {renderMath(choice)}
                  </button>
                );
              })}
            </div>
            {feedback && (
              <p className={`mt-4 flex items-center justify-center gap-2 text-center text-sm font-bold ${feedback === "correct" ? "text-emerald-700 dark:text-emerald-200" : "text-rose-700 dark:text-rose-200"}`} role="status">
                {feedback === "correct" && <CheckCircle2 className="h-5 w-5" aria-hidden="true" />}
                {feedback === "correct" ? content.common.correct : content.common.incorrect}
              </p>
            )}
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              {feedback === "incorrect" && (
                <button type="button" onClick={retryChallenge} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-sky-300 px-4 py-2 text-sm font-bold text-sky-800 transition hover:bg-sky-50 dark:border-sky-300/30 dark:text-sky-100 dark:hover:bg-white/10">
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

export default TimePage;
