import {
  AnimatedBookLessonPage,
  type AnimatedBookLesson,
} from "@/pages/buku-animasi-matematika/sd/Kelas4Page";
import {
  GRADE_5_LESSON_ID_GROUPS,
  GRADE_5_LESSONS,
  type Grade5LessonId,
} from "@/data/sdKelas5";
import JaringJaringKubusKelas5Page from "./JaringJaringKubusKelas5Page";

type Props = { lessonId: Grade5LessonId };
const LESSON_ORDER = GRADE_5_LESSON_ID_GROUPS.flat();

export default function Kelas5Page({ lessonId }: Props) {
  if (lessonId === "g5-cube-net") {
    return <JaringJaringKubusKelas5Page />;
  }

  const lessonIndex = LESSON_ORDER.indexOf(lessonId);
  return (
    <AnimatedBookLessonPage
      lesson={GRADE_5_LESSONS[lessonId] satisfies AnimatedBookLesson}
      grade={5}
      lessonNumber={lessonIndex + 1}
      lessonCount={LESSON_ORDER.length}
    />
  );
}
