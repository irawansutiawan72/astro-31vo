import {
  AnimatedBookLessonPage,
  type AnimatedBookLesson,
} from "@/pages/buku-animasi-matematika/sd/Kelas4Page";
import {
  GRADE_6_LESSON_ID_GROUPS,
  GRADE_6_LESSONS,
  type Grade6LessonId,
} from "@/data/sdKelas6";

type Props = { lessonId: Grade6LessonId };
const LESSON_ORDER = GRADE_6_LESSON_ID_GROUPS.flat();

export default function Kelas6Page({ lessonId }: Props) {
  const lessonIndex = LESSON_ORDER.indexOf(lessonId);
  return (
    <AnimatedBookLessonPage
      lesson={GRADE_6_LESSONS[lessonId] satisfies AnimatedBookLesson}
      grade={6}
      lessonNumber={lessonIndex + 1}
      lessonCount={LESSON_ORDER.length}
    />
  );
}
