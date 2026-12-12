import ExamBrowserTryOutBasePage from "../exam-browser/ExamBrowserTryOutBasePage";
import { tryOut5QuestionsSource } from "@/data/tka/tryOut5QuestionsSource";
import { tryOut5Explanations } from "@/data/tka/tryOut5Explanations";
import { toTryOutQuestions } from "./tryOutQuestionAdapter";

const TKATryOut5Page = () => (
  <ExamBrowserTryOutBasePage
    packageNumber={5}
    questions={toTryOutQuestions(tryOut5QuestionsSource, tryOut5Explanations)}
    contexts={[]}
  />
);

export default TKATryOut5Page;
