import { lazy, useMemo } from "react";
import { Navigate, useParams } from "react-router-dom";
import { SD_ANIMATED_BOOK_TOPICS, SD_GRADE_2_CHAPTER_TRANSLATIONS } from "@/data/sdAnimatedBookTopics";
import type { SubmaterialEntry } from "@/data/mga-k7/types";
import { useLanguage } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import { buildSDTopicGameQuestions } from "./pages/sd/tugas-latihan-mandiri/SDPracticePage";

const SubmaterialGameVariantsChooser = lazy(
  () => import("@/components/mga-k7/SubmaterialGameVariantsChooser"),
);
const SubmaterialGameDispatcher = lazy(
  () => import("@/components/mga-k7/SubmaterialGameDispatcher"),
);

const toPlainMath = (text: string) =>
  text
    .replace(/\$([^$]+)\$/g, "$1")
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, "$1/$2")
    .replace(/\\times/g, "×")
    .replace(/\\div/g, "÷")
    .replace(/\\cdot/g, "·")
    .replace(/\\pi/g, "π")
    .replace(/\\%/g, "%")
    .replace(/\{,\}/g, ",");

export default function SDGameTopicPage() {
  const { grade: gradeParam, chapterIndex: chapterParam, topicIndex: topicParam, variant } = useParams();
  const { language } = useLanguage();
  const grade = Number(gradeParam);
  const chapterIndex = Number(chapterParam);
  const topicIndex = Number(topicParam);
  const gradeData = SD_ANIMATED_BOOK_TOPICS.find((entry) => entry.grade === grade);
  const chapters = grade === 2
    ? pickLang(SD_GRADE_2_CHAPTER_TRANSLATIONS, language)
    : gradeData?.chapters;
  const chapter = chapters?.[chapterIndex];
  const topic = chapter?.topics[topicIndex];
  const topicPath = `/numatik-gamez/sd/${grade}/${chapterIndex}/${topicIndex}`;

  const entry = useMemo<SubmaterialEntry | undefined>(() => {
    if (!topic || !chapter) return undefined;
    const questions = buildSDTopicGameQuestions(topic, chapter.title, grade, chapterIndex, topicIndex)
      .map((question) => ({
        ...question,
        question: toPlainMath(question.question),
        options: question.options.map(toPlainMath),
      }));

    return {
      slug: `kelas-${grade}-bab-${chapterIndex}-subtopik-${topicIndex}`,
      label: topic,
      emoji: "🎮",
      parentSlug: "sd",
      parentLabel: `Kelas ${grade}`,
      questions: {
        meteor: questions,
        flappyRocket: questions.map(({ question, options, correctIndex }) => ({
          q: question,
          opts: options,
          ans: correctIndex,
        })),
        tembakTank: questions.map(({ question, options, correctIndex }) => ({
          q: question,
          opts: options,
          ans: correctIndex,
        })),
        spaceImpact: questions.map(({ question, options, correctIndex }) => ({
          q: question,
          ans: Number(options[correctIndex]?.replace("−", "-")) || 0,
        })),
        turtleRun: questions.map(({ question, options, correctIndex }, index) => ({
          q: question,
          opts: options,
          correctIndex,
          bonus: 25 + (index % 3) * 5,
        })),
        snake: questions.map(({ question, options, correctIndex }) => ({
          question,
          options,
          correctIdx: correctIndex,
        })),
      },
    };
  }, [chapter, chapterIndex, grade, topic, topicIndex]);

  if (!entry || !Number.isInteger(chapterIndex) || !Number.isInteger(topicIndex)) {
    return <Navigate to="/numatik-gamez" replace />;
  }

  if (variant) {
    return (
      <SubmaterialGameDispatcher
        entryOverride={entry}
        backPathOverride={topicPath}
      />
    );
  }

  return (
    <SubmaterialGameVariantsChooser
      entryOverride={entry}
      gameBasePath={topicPath}
      parentPathOverride="/numatik-gamez"
      gradeLabelOverride={`SD · KELAS ${grade}`}
    />
  );
}
