import ExamBrowserTryOutBasePage from "../exam-browser/ExamBrowserTryOutBasePage";
import { tryOut8QuestionsSource } from "@/data/tka/tryOut8QuestionsSource";
import { tryOut8Explanations } from "@/data/tka/tryOut8Explanations";
import { toTryOutQuestions } from "./tryOutQuestionAdapter";

const TKATryOut8Page = () => (
  <ExamBrowserTryOutBasePage
    packageNumber={8}
    questions={toTryOutQuestions(tryOut8QuestionsSource, tryOut8Explanations)}
    contexts={[]}
  />
);

export default TKATryOut8Page;
