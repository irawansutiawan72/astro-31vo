import ExamBrowserTryOutBasePage from "../exam-browser/ExamBrowserTryOutBasePage";
import { tryOut5QuestionsSource } from "@/data/tka/tryOut5QuestionsSource";
import { toTryOutQuestions } from "./tryOutQuestionAdapter";

const TKATryOut5Page = () => (
  <ExamBrowserTryOutBasePage
    packageNumber={5}
    questions={toTryOutQuestions(tryOut5QuestionsSource)}
    contexts={[]}
  />
);

export default TKATryOut5Page;
