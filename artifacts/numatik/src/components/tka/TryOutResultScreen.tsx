import { useEffect, useState, type CSSProperties } from "react";
import { ArrowLeft, BookOpenCheck, RotateCcw } from "lucide-react";
import type { TryOutQuestion } from "@/pages/exam-browser/ExamBrowserTryOutBasePage";

type Props = {
  fullName: string;
  school: string;
  questions: TryOutQuestion[];
  answers: Record<number, number>;
  violations: number;
  finishedReason: "manual" | "time-up" | "security-violation";
  onReview: () => void;
  onRestart: () => void;
  onMenu: () => void;
};

const isQuestionAnswered = (
  question: TryOutQuestion,
  answers: Record<number, number>,
) => {
  const answer = answers[question.number];
  return answer !== undefined && (question.kind === "single" || answer !== 0);
};

const confettiColors = ["#22d3ee", "#34d399", "#fbbf24", "#f472b6", "#a78bfa"];
const confetti = Array.from({ length: 36 }, (_, index) => ({
  left: `${(index * 37) % 100}%`,
  delay: `${(index % 12) * 0.11}s`,
  duration: `${2.8 + (index % 7) * 0.3}s`,
  color: confettiColors[index % confettiColors.length],
  rotation: `${(index * 61) % 360}deg`,
  width: `${6 + (index % 4) * 2}px`,
  height: `${9 + (index % 5) * 2}px`,
}));

const encouragementFor = (percentage: number) => {
  if (percentage >= 85) return "Luar biasa! Kerja kerasmu membuahkan hasil.";
  if (percentage >= 70) return "Hebat! Kamu sudah menguasai banyak materi.";
  if (percentage >= 50) return "Terus berlatih, kemampuanmu akan semakin kuat.";
  return "Jangan menyerah. Setiap latihan membawamu lebih dekat ke tujuan.";
};

const reasonLabel = (reason: Props["finishedReason"]) => {
  if (reason === "time-up") return "Waktu habis";
  if (reason === "security-violation") return "3 kali pelanggaran";
  return "Dikumpulkan peserta";
};

const TryOutResultScreen = ({
  fullName,
  school,
  questions,
  answers,
  violations,
  finishedReason,
  onReview,
  onRestart,
  onMenu,
}: Props) => {
  const correct = questions.reduce((total, question) => {
    const answer = answers[question.number];
    return total + (
      isQuestionAnswered(question, answers) && answer === question.correct ? 1 : 0
    );
  }, 0);
  const answered = questions.filter((question) =>
    isQuestionAnswered(question, answers),
  ).length;
  const wrong = answered - correct;
  const blank = questions.length - answered;
  const percentage = questions.length > 0
    ? Math.round((correct / questions.length) * 100)
    : 0;
  const [animatedPercentage, setAnimatedPercentage] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setAnimatedPercentage(percentage);
      return;
    }

    let frame = 0;
    const startedAt = performance.now();
    const duration = 1_200;
    const animate = (now: number) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setAnimatedPercentage(Math.round(percentage * eased));
      if (progress < 1) frame = window.requestAnimationFrame(animate);
    };
    frame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frame);
  }, [percentage]);

  const isLowScore = percentage < 50;

  return (
    <main className="tryout-result relative isolate flex min-h-screen items-center justify-center overflow-hidden px-4 py-10 sm:px-6">
      <div className="tryout-result-stars pointer-events-none absolute inset-0" aria-hidden="true">
        {Array.from({ length: 24 }, (_, index) => (
          <span
            key={index}
            className="tryout-result-star absolute"
            style={{
              left: `${(index * 43 + 7) % 100}%`,
              top: `${(index * 29 + 11) % 100}%`,
              animationDelay: `${(index % 9) * 0.35}s`,
              fontSize: `${8 + (index % 4) * 3}px`,
            }}
          >
            ✦
          </span>
        ))}
      </div>
      {percentage >= 50 && (
        <div className="pointer-events-none absolute inset-x-0 top-0 h-72 overflow-hidden" aria-hidden="true">
          {confetti.map((piece, index) => (
            <span
              key={index}
              className="tryout-result-confetti absolute -top-5 rounded-sm"
              style={{
                left: piece.left,
                width: piece.width,
                height: piece.height,
                backgroundColor: piece.color,
                animationDelay: piece.delay,
                animationDuration: piece.duration,
                ["--confetti-rotation" as string]: piece.rotation,
              } as CSSProperties}
            />
          ))}
        </div>
      )}

      <section className="tryout-result-card relative z-10 w-full max-w-3xl rounded-3xl p-5 backdrop-blur-md sm:p-8">
        <div className="mb-6 text-center">
          <div className="tryout-result-logo mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-3xl">
            <img
              src="/logo-numatik.png"
              alt="Logo Numatik"
              className="block h-full w-full rounded-[inherit] object-cover"
            />
          </div>
          <p className="tryout-result-eyebrow text-xs font-bold uppercase tracking-[0.2em]">
            Hasil Try Out TKA
          </p>
          <h1 className="tryout-result-heading mt-2 font-display text-2xl font-black sm:text-4xl">
            {isLowScore ? `Tetap semangat, ${fullName}! 💪` : `Selamat, ${fullName}! 🎉`}
          </h1>
          <p className="tryout-result-muted mt-2 text-sm">{school}</p>
        </div>

        <div className="tryout-result-score rounded-2xl p-5 text-center sm:p-7">
          <p className="tryout-result-score-label text-sm font-semibold">Skor kamu: {correct} / {questions.length}</p>
          <p className="tryout-result-score-total mt-1 font-display text-6xl font-black leading-none sm:text-7xl">
            {animatedPercentage}
            <span className="tryout-result-score-denom ml-2 text-2xl font-bold">/ 100</span>
          </p>
          <p className={`tryout-result-encouragement mt-4 text-sm font-bold ${isLowScore ? "is-low" : "is-positive"}`}>
            {encouragementFor(percentage)}
          </p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {[
            { label: "Benar", value: correct, tone: "positive" },
            { label: "Salah", value: wrong, tone: "danger" },
            { label: "Kosong", value: blank, tone: "neutral" },
            { label: "Pelanggaran", value: violations, tone: "warning" },
            { label: "Alasan dikumpulkan", value: reasonLabel(finishedReason), tone: "neutral" },
          ].map((item) => (
            <div key={item.label} className="tryout-result-stat rounded-xl p-3">
              <span className="tryout-result-stat-label block text-[11px]">{item.label}</span>
              <strong className={`tryout-result-stat-value is-${item.tone} mt-1 block text-sm`}>{item.value}</strong>
            </div>
          ))}
        </div>

        {finishedReason === "security-violation" && (
          <p className="tryout-result-auto-submit mt-4 text-center text-sm font-semibold">
            Ujian dikumpulkan otomatis karena 3 kali pelanggaran.
          </p>
        )}

        <div className="mt-7 grid gap-3 sm:grid-cols-3">
          <button
            onClick={onReview}
            className="tryout-result-button is-primary inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition"
          >
            <BookOpenCheck className="h-4 w-4" /> Lihat Pembahasan
          </button>
          <button
            onClick={onRestart}
            className="tryout-result-button is-secondary inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition"
          >
            <RotateCcw className="h-4 w-4" /> Ulangi Try Out
          </button>
          <button
            onClick={onMenu}
            className="tryout-result-button is-tertiary inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition"
          >
            <ArrowLeft className="h-4 w-4" /> Kembali ke Menu
          </button>
        </div>
      </section>

      <style>{`
        .tryout-result {
          --result-bg: radial-gradient(ellipse at 50% 0%, #172554 0%, #0b1226 48%, #070b16 100%);
          --result-panel: linear-gradient(145deg, rgba(20, 33, 65, .97), rgba(10, 17, 36, .98));
          --result-surface: rgba(8, 15, 32, .62);
          --result-stat-surface: rgba(255, 255, 255, .045);
          --result-text: #f8fafc;
          --result-muted: #bdc9dc;
          --result-faint: #91a1bb;
          --result-accent: #67e8f9;
          --result-accent-alt: #a78bfa;
          --result-warm: #facc15;
          --result-positive: #6ee7b7;
          --result-danger: #fda4af;
          --result-warning: #fcd34d;
          --result-neutral: #e2e8f0;
          --result-border: rgba(148, 205, 255, .2);
          --result-glow: rgba(34, 211, 238, .28);
          --result-shadow: rgba(2, 8, 23, .62);
          min-height: 100vh;
          color: var(--result-text);
          background: var(--result-bg);
        }
        [data-theme="ocean"] .tryout-result {
          --result-bg: radial-gradient(ellipse at 50% 0%, #0c4569 0%, #05223a 48%, #031526 100%);
          --result-panel: linear-gradient(145deg, rgba(13, 61, 93, .97), rgba(4, 33, 56, .98));
          --result-surface: rgba(1, 25, 43, .58);
          --result-accent: #5de0ff;
          --result-accent-alt: #42d4c5;
          --result-warm: #ffd37a;
          --result-border: rgba(120, 200, 240, .28);
          --result-glow: rgba(93, 224, 255, .32);
          --result-shadow: rgba(0, 15, 30, .58);
        }
        [data-theme="light"] .tryout-result {
          --result-bg: radial-gradient(ellipse at 50% 0%, #d7efff 0%, #eef7ff 46%, #f5f8fc 100%);
          --result-panel: linear-gradient(145deg, rgba(255, 255, 255, .98), rgba(239, 248, 255, .98));
          --result-surface: rgba(255, 255, 255, .86);
          --result-stat-surface: rgba(3, 105, 161, .055);
          --result-text: #12324b;
          --result-muted: #405b72;
          --result-faint: #536b80;
          --result-accent: #0369a1;
          --result-accent-alt: #0f766e;
          --result-warm: #a16207;
          --result-positive: #047857;
          --result-danger: #be123c;
          --result-warning: #a16207;
          --result-neutral: #243b53;
          --result-border: rgba(3, 105, 161, .22);
          --result-glow: rgba(2, 132, 199, .2);
          --result-shadow: rgba(12, 74, 110, .16);
        }
        [data-theme="forest"] .tryout-result {
          --result-bg: radial-gradient(ellipse at 50% 0%, #d8f6df 0%, #effcf3 48%, #f6fbf7 100%);
          --result-panel: linear-gradient(145deg, rgba(255, 255, 255, .98), rgba(240, 253, 244, .98));
          --result-surface: rgba(255, 255, 255, .87);
          --result-stat-surface: rgba(21, 128, 61, .055);
          --result-text: #17452b;
          --result-muted: #3e654d;
          --result-faint: #567461;
          --result-accent: #15803d;
          --result-accent-alt: #0f766e;
          --result-warm: #a16207;
          --result-positive: #047857;
          --result-danger: #be123c;
          --result-warning: #a16207;
          --result-neutral: #284a34;
          --result-border: rgba(21, 128, 61, .22);
          --result-glow: rgba(21, 128, 61, .2);
          --result-shadow: rgba(20, 83, 45, .15);
        }
        [data-theme="sunset"] .tryout-result {
          --result-bg: radial-gradient(ellipse at 50% 0%, #c8efff 0%, #e8f7ff 48%, #f5fafe 100%);
          --result-panel: linear-gradient(145deg, rgba(255, 255, 255, .98), rgba(237, 248, 255, .98));
          --result-surface: rgba(255, 255, 255, .88);
          --result-stat-surface: rgba(3, 105, 161, .055);
          --result-text: #123d58;
          --result-muted: #42637a;
          --result-faint: #5a7488;
          --result-accent: #0369a1;
          --result-accent-alt: #f97316;
          --result-warm: #c2410c;
          --result-positive: #047857;
          --result-danger: #be123c;
          --result-warning: #a16207;
          --result-neutral: #26475e;
          --result-border: rgba(3, 105, 161, .22);
          --result-glow: rgba(3, 105, 161, .19);
          --result-shadow: rgba(12, 74, 110, .15);
        }
        [data-theme="pastel"] .tryout-result {
          --result-bg: radial-gradient(ellipse at 50% 0%, #f1e7ff 0%, #fff2f7 48%, #fffaf4 100%);
          --result-panel: linear-gradient(145deg, rgba(255, 255, 255, .98), rgba(255, 248, 253, .98));
          --result-surface: rgba(255, 255, 255, .88);
          --result-stat-surface: rgba(103, 88, 212, .055);
          --result-text: #3e315f;
          --result-muted: #635875;
          --result-faint: #766b84;
          --result-accent: #6758d4;
          --result-accent-alt: #db2777;
          --result-warm: #a16207;
          --result-positive: #047857;
          --result-danger: #be123c;
          --result-warning: #a16207;
          --result-neutral: #4b3b65;
          --result-border: rgba(103, 88, 212, .2);
          --result-glow: rgba(103, 88, 212, .18);
          --result-shadow: rgba(71, 62, 132, .15);
        }
        .tryout-result-stars { z-index: 0; }
        .tryout-result-star {
          color: color-mix(in srgb, var(--result-accent) 74%, var(--result-warm));
          text-shadow: 0 0 14px var(--result-glow);
        }
        .tryout-result-card {
          isolation: isolate;
          border: 1px solid var(--result-border);
          background: var(--result-panel);
          box-shadow: 0 28px 80px var(--result-shadow), 0 0 42px var(--result-glow);
        }
        .tryout-result-card::before,
        .tryout-result-card::after {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          content: "";
          pointer-events: none;
        }
        .tryout-result-card::before {
          z-index: 2;
          inset: -1px;
          padding: 2px;
          background: linear-gradient(125deg, var(--result-accent), var(--result-accent-alt), var(--result-warm), var(--result-accent));
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          opacity: .72;
          animation: tryout-result-frame 2.8s ease-in-out infinite;
        }
        .tryout-result-card::after {
          z-index: 0;
          background: linear-gradient(112deg, transparent 20%, color-mix(in srgb, var(--result-accent) 8%, transparent) 48%, transparent 72%);
          transform: translateX(-120%);
          animation: tryout-result-sheen 7s ease-in-out infinite;
        }
        .tryout-result-card > * {
          position: relative;
          z-index: 1;
        }
        .tryout-result-logo {
          position: relative;
          border: 1px solid color-mix(in srgb, var(--result-accent) 45%, transparent);
          background: color-mix(in srgb, var(--result-accent) 10%, var(--result-surface));
          box-shadow: 0 0 28px var(--result-glow), inset 0 1px 0 rgba(255, 255, 255, .55);
        }
        .tryout-result-logo::before {
          position: absolute;
          inset: -7px;
          border: 1px solid color-mix(in srgb, var(--result-warm) 55%, transparent);
          border-radius: 1.3rem;
          content: "";
          animation: tryout-result-logo-glow 2.8s ease-in-out infinite;
        }
        .tryout-result-eyebrow {
          color: var(--result-accent);
          text-shadow: 0 0 16px var(--result-glow);
        }
        .tryout-result-heading { color: var(--result-text); }
        .tryout-result-muted,
        .tryout-result-score-label { color: var(--result-muted); }
        .tryout-result-score {
          border: 1px solid color-mix(in srgb, var(--result-accent) 26%, transparent);
          background: linear-gradient(145deg, color-mix(in srgb, var(--result-accent) 10%, var(--result-surface)), var(--result-surface));
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, .18), 0 12px 30px color-mix(in srgb, var(--result-glow) 42%, transparent);
        }
        .tryout-result-score-total { color: var(--result-accent); text-shadow: 0 0 24px var(--result-glow); }
        .tryout-result-score-denom { color: var(--result-muted); }
        .tryout-result-encouragement.is-low { color: var(--result-warm); }
        .tryout-result-encouragement.is-positive { color: var(--result-positive); }
        .tryout-result-stat {
          min-width: 0;
          border: 1px solid var(--result-border);
          background: var(--result-stat-surface);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, .14);
        }
        .tryout-result-stat-label { color: var(--result-faint); }
        .tryout-result-stat-value { overflow-wrap: anywhere; }
        .tryout-result-stat-value.is-positive { color: var(--result-positive); }
        .tryout-result-stat-value.is-danger,
        .tryout-result-auto-submit { color: var(--result-danger); }
        .tryout-result-stat-value.is-warning { color: var(--result-warning); }
        .tryout-result-stat-value.is-neutral { color: var(--result-text); }
        .tryout-result-button {
          border: 1px solid var(--result-border);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, .14), 0 7px 16px color-mix(in srgb, var(--result-shadow) 52%, transparent);
        }
        .tryout-result-button:hover { transform: translateY(-2px); }
        .tryout-result-button:active { transform: translateY(0) scale(.99); }
        .tryout-result-button:focus-visible {
          outline: 3px solid var(--result-warm);
          outline-offset: 3px;
        }
        .tryout-result-button.is-primary {
          border-color: color-mix(in srgb, var(--result-accent) 42%, transparent);
          background: linear-gradient(135deg, color-mix(in srgb, var(--result-accent) 20%, var(--result-surface)), color-mix(in srgb, var(--result-accent-alt) 15%, var(--result-surface)));
          color: var(--result-accent);
        }
        .tryout-result-button.is-secondary {
          border-color: color-mix(in srgb, var(--result-positive) 36%, transparent);
          background: color-mix(in srgb, var(--result-positive) 9%, var(--result-surface));
          color: var(--result-positive);
        }
        .tryout-result-button.is-tertiary {
          background: var(--result-stat-surface);
          color: var(--result-text);
        }
        @keyframes tryout-result-twinkle {
          0%, 100% { opacity: .2; transform: scale(.75) rotate(0deg); }
          50% { opacity: 1; transform: scale(1.25) rotate(22deg); }
        }
        @keyframes tryout-result-fall {
          to { transform: translate3d(35px, 320px, 0) rotate(var(--confetti-rotation)); opacity: 0; }
        }
        @keyframes tryout-result-frame {
          0%, 100% { opacity: .42; filter: brightness(.9) drop-shadow(0 0 4px var(--result-glow)); }
          50% { opacity: 1; filter: brightness(1.3) drop-shadow(0 0 14px var(--result-glow)); }
        }
        @keyframes tryout-result-sheen {
          0%, 25% { transform: translateX(-120%); }
          65%, 100% { transform: translateX(120%); }
        }
        @keyframes tryout-result-logo-glow {
          0%, 100% { opacity: .3; transform: scale(.96); }
          50% { opacity: .9; transform: scale(1.06); }
        }
        .tryout-result-star { animation: tryout-result-twinkle 2.8s ease-in-out infinite; }
        .tryout-result-confetti { animation: tryout-result-fall 3.2s ease-in forwards; }
        @media (prefers-reduced-motion: reduce) {
          .tryout-result-star,
          .tryout-result-confetti,
          .tryout-result-card::before,
          .tryout-result-card::after,
          .tryout-result-logo::before {
            animation: none !important;
          }
          .tryout-result-button { transition: none !important; }
        }
      `}</style>
    </main>
  );
};

export default TryOutResultScreen;
