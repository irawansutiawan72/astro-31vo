import { useMemo, useState } from "react";
import { InlineMath } from "react-katex";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, BookOpen, CheckCircle2, ChevronDown, FileText, Lightbulb } from "lucide-react";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";
import { playPopSound } from "@/hooks/useAudio";
import { useLanguage } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import { SD_ANIMATED_BOOK_TOPICS, SD_GRADE_2_CHAPTER_TRANSLATIONS } from "@/data/sdAnimatedBookTopics";
import { buildSDTopicGameQuestions, type SDTopicGameQuestion } from "./pages/tugas-latihan-mandiri/sd/SDPracticePage";

type QuestionCategory = "Mudah" | "Sedang" | "Sulit" | "Kontekstual";
type BankQuestion = SDTopicGameQuestion & {
  category: QuestionCategory;
  number: number;
};

const QUESTION_GROUPS: { category: QuestionCategory; indices: number[]; color: string }[] = [
  { category: "Mudah", indices: [0, 1], color: "border-emerald-300/30 bg-emerald-300/10 text-emerald-100" },
  { category: "Sedang", indices: [2, 3], color: "border-amber-300/30 bg-amber-300/10 text-amber-100" },
  { category: "Sulit", indices: [7, 4, 5, 6], color: "border-fuchsia-300/30 bg-fuchsia-300/10 text-fuchsia-100" },
  { category: "Kontekstual", indices: [8, 9, 7], color: "border-cyan-300/30 bg-cyan-300/10 text-cyan-100" },
];

const MathText = ({ text }: { text: string }) => (
  <>
    {text.split(/(\$[^$]+\$)/g).map((part, index) =>
      part.startsWith("$") && part.endsWith("$")
        ? <InlineMath key={index} math={part.slice(1, -1)} />
        : part,
    )}
  </>
);

export default function BankSoalSDPage() {
  const navigate = useNavigate();
  const { grade: gradeParam, chapterIndex: chapterParam } = useParams();
  const { language } = useLanguage();
  const [openGrade, setOpenGrade] = useState<number | null>(1);
  const grade = gradeParam === undefined ? undefined : Number(gradeParam);
  const chapterIndex = chapterParam === undefined ? undefined : Number(chapterParam);
  const gradeData = grade === undefined
    ? undefined
    : SD_ANIMATED_BOOK_TOPICS.find((item) => item.grade === grade);
  const chapters = grade === 2
    ? pickLang(SD_GRADE_2_CHAPTER_TRANSLATIONS, language)
    : gradeData?.chapters;
  const chapter = chapterIndex === undefined ? undefined : chapters?.[chapterIndex];

  const questions = useMemo(() => {
    if (!chapter || grade === undefined || chapterIndex === undefined) return [];
    const topicQuestionSets = chapter.topics.map((topic, topicIndex) =>
      buildSDTopicGameQuestions(topic, chapter.title, grade, chapterIndex, topicIndex),
    );
    const selectedKeys = new Set<string>();
    const chapterQuestions: BankQuestion[] = [];

    for (const group of QUESTION_GROUPS) {
      let groupQuestions = 0;
      const addQuestion = (topicIndex: number, questionIndex: number) => {
        const key = `${topicIndex}:${questionIndex}`;
        const question = topicQuestionSets[topicIndex]?.[questionIndex];
        if (!question || selectedKeys.has(key) || groupQuestions >= 5) return;
        selectedKeys.add(key);
        chapterQuestions.push({ ...question, category: group.category, number: chapterQuestions.length + 1 });
        groupQuestions += 1;
      };

      for (const questionIndex of group.indices) {
        for (let topicIndex = 0; topicIndex < topicQuestionSets.length && groupQuestions < 5; topicIndex += 1) {
          addQuestion(topicIndex, questionIndex);
        }
      }

      for (let topicIndex = 0; topicIndex < topicQuestionSets.length && groupQuestions < 5; topicIndex += 1) {
        for (let questionIndex = 0; questionIndex < topicQuestionSets[topicIndex].length && groupQuestions < 5; questionIndex += 1) {
          addQuestion(topicIndex, questionIndex);
        }
      }
    }
    return chapterQuestions;
  }, [chapter, chapterIndex, grade]);

  const hasTopicParams = gradeParam !== undefined || chapterParam !== undefined;
  if (hasTopicParams && (!chapter || !Number.isInteger(grade) || !Number.isInteger(chapterIndex))) {
    return <Navigate to="/sd/bank-soal" replace />;
  }

  if (chapter && grade !== undefined && chapterIndex !== undefined) {
    return (
      <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
        <Starfield />
        <PageNavigation prevPath="/sd/bank-soal" />
        <main className="relative z-10 mx-auto w-full max-w-4xl px-4 py-8 md:py-12">
          <button
            type="button"
            onClick={() => navigate("/sd/bank-soal")}
            className="mb-6 inline-flex items-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-sm text-white/75 hover:bg-white/10"
          >
            <ArrowLeft size={16} /> Kembali ke topik
          </button>
          <header className="mb-7 text-center">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-cyan-300/10 px-4 py-2 text-xs font-bold tracking-wide text-cyan-200">
              <FileText size={15} /> BANK SOAL · SD KELAS {grade}
            </div>
            <h1 className="font-display text-2xl font-bold text-cyan-100 md:text-3xl">{chapter.title}</h1>
            <p className="mt-2 text-sm text-white/60">20 soal dengan variasi mudah, sedang, sulit, dan kontekstual.</p>
          </header>
          <div className="flex flex-col gap-7">
            {QUESTION_GROUPS.map((group) => {
              const groupQuestions = questions.filter((question) => question.category === group.category);
              return (
                <section key={group.category} className="flex flex-col gap-4">
                  <h2 className={`w-fit rounded-full border px-4 py-2 text-sm font-bold ${group.color}`}>
                    {group.category} · {groupQuestions.length} soal
                  </h2>
                  {groupQuestions.map((question) => (
                    <article key={question.number} className="rounded-2xl border border-white/10 bg-slate-900/80 p-5">
                      <h3 className="mb-4 font-semibold leading-relaxed">
                        <span className="mr-2 text-cyan-200">{question.number}.</span>
                        <MathText text={question.question} />
                      </h3>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {question.options.map((option, optionIndex) => (
                          <div
                            key={`${question.number}-${optionIndex}`}
                            className={`rounded-xl border px-3 py-2.5 text-sm ${
                              optionIndex === question.correctIndex
                                ? "border-emerald-400/60 bg-emerald-400/10 text-emerald-100"
                                : "border-white/10 bg-white/[0.03] text-white/80"
                            }`}
                          >
                            <span className="mr-2 text-xs font-bold text-white/45">{String.fromCharCode(65 + optionIndex)}.</span>
                            <MathText text={option} />
                            {optionIndex === question.correctIndex && <CheckCircle2 className="ml-2 inline h-4 w-4" />}
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 space-y-3 rounded-xl border border-white/10 bg-white/[0.04] p-4 text-sm">
                        <p>
                          <strong className="text-emerald-200">Jawaban:</strong>{" "}
                          <MathText text={question.answer} />
                        </p>
                        <p className="flex items-start gap-2 text-amber-100/90">
                          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                          <span><strong>Tips dan trik:</strong> <MathText text={question.tip} /></span>
                        </p>
                        <div>
                          <strong className="text-cyan-200">Step by step penyelesaian:</strong>
                          <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-white/75">
                            {question.steps.map((step, stepIndex) => (
                              <li key={`${question.number}-${stepIndex}`}><MathText text={step} /></li>
                            ))}
                          </ol>
                        </div>
                      </div>
                    </article>
                  ))}
                </section>
              );
            })}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <Starfield />
      <PageNavigation prevPath="/menu" />
      <main className="relative z-10 mx-auto w-full max-w-4xl px-4 py-8 md:py-12">
        <header className="mb-8 text-center">
          <FileText className="mx-auto mb-4 h-12 w-12 text-cyan-200" />
          <h1 className="font-display text-2xl font-bold text-cyan-100 md:text-3xl">BANK SOAL MATEMATIKA SD</h1>
          <p className="mt-2 text-sm text-white/65">Pilih kelas, lalu pilih topik dari Buku Animasi Matematika.</p>
        </header>
        <div className="space-y-4">
          {SD_ANIMATED_BOOK_TOPICS.map((gradeItem) => {
            const gradeChapters = gradeItem.grade === 2
              ? pickLang(SD_GRADE_2_CHAPTER_TRANSLATIONS, language)
              : gradeItem.chapters;
            const isOpen = openGrade === gradeItem.grade;
            return (
              <section key={gradeItem.grade} className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/75">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenGrade(isOpen ? null : gradeItem.grade)}
                  className="flex w-full items-center gap-3 px-5 py-4 text-left hover:bg-white/5"
                >
                  <BookOpen className="h-5 w-5 text-cyan-200" />
                  <span className="flex-1 font-display font-bold">Kelas {gradeItem.grade}</span>
                  <span className="text-xs text-white/50">{gradeChapters.length} topik</span>
                  <ChevronDown className={`h-4 w-4 text-cyan-200 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
                {isOpen && (
                  <div className="grid gap-2 border-t border-white/10 p-3 sm:grid-cols-2">
                    {gradeChapters.map((topic, chapterIndex) => (
                      <button
                        key={`${gradeItem.grade}-${chapterIndex}`}
                        type="button"
                        onClick={() => {
                          playPopSound();
                          navigate(`/sd/bank-soal/${gradeItem.grade}/${chapterIndex}`);
                        }}
                        className="flex min-h-14 items-center gap-3 rounded-xl border border-cyan-200/15 bg-cyan-300/[0.04] px-4 py-3 text-left transition hover:border-cyan-200/50 hover:bg-cyan-300/10"
                      >
                        <FileText className="h-4 w-4 shrink-0 text-cyan-200" />
                        <span className="flex-1 text-sm text-white/85">{topic.title}</span>
                        <span className="text-[10px] font-bold text-cyan-200">BUKA</span>
                      </button>
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </main>
    </div>
  );
}
