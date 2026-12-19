import ExamBrowserTryOutBasePage from "../exam-browser/ExamBrowserTryOutBasePage";
import { tryOut10QuestionsSource } from "@/data/tka/tryOut10QuestionsSource";
import { tryOut10Explanations } from "@/data/tka/tryOut10Explanations";
import { toTryOutQuestions } from "./tryOutQuestionAdapter";

const TKATryOut10Page = () => (
  <ExamBrowserTryOutBasePage
    packageNumber={10}
    questions={toTryOutQuestions(tryOut10QuestionsSource, tryOut10Explanations)}
    contexts={[]}
  />
);

export default TKATryOut10Page;
