import ExamBrowserTryOutBasePage, {
  CONTEXTS,
  QUESTIONS,
} from "../exam-browser/ExamBrowserTryOutBasePage";
import { tryOut3Explanations } from "@/data/tka/tryOut3Explanations";

const TKATryOut3Page = () => (
  <ExamBrowserTryOutBasePage
    packageNumber={3}
    contexts={CONTEXTS}
    questions={QUESTIONS.map((question) => ({
      ...question,
      discussion: tryOut3Explanations[question.number],
    }))}
  />
);

export default TKATryOut3Page;
