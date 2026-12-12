import ExamBrowserTryOutBasePage from "../exam-browser/ExamBrowserTryOutBasePage";
import { tryOut7QuestionsSource } from "@/data/tka/tryOut7QuestionsSource";
import { toTryOutQuestions } from "./tryOutQuestionAdapter";

const TKATryOut7Page = () => (
  <ExamBrowserTryOutBasePage
    packageNumber={7}
    questions={toTryOutQuestions(tryOut7QuestionsSource)}
    contexts={[]}
  />
);

export default TKATryOut7Page;
