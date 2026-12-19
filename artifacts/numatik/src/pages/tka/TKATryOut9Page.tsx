import ExamBrowserTryOutBasePage from "../exam-browser/ExamBrowserTryOutBasePage";
import { tryOut9QuestionsSource } from "@/data/tka/tryOut9QuestionsSource";
import { tryOut9Explanations } from "@/data/tka/tryOut9Explanations";
import { toTryOutQuestions } from "./tryOutQuestionAdapter";

const TKATryOut9Page = () => (
  <ExamBrowserTryOutBasePage
    packageNumber={9}
    questions={toTryOutQuestions(tryOut9QuestionsSource, tryOut9Explanations)}
    contexts={[]}
  />
);

export default TKATryOut9Page;
