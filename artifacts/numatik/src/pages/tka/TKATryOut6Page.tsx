import ExamBrowserTryOutBasePage from "../exam-browser/ExamBrowserTryOutBasePage";
import { tryOut6QuestionsSource } from "@/data/tka/tryOut6QuestionsSource";
import { toTryOutQuestions } from "./tryOutQuestionAdapter";

const TKATryOut6Page = () => (
  <ExamBrowserTryOutBasePage
    packageNumber={6}
    questions={toTryOutQuestions(tryOut6QuestionsSource)}
    contexts={[]}
  />
);

export default TKATryOut6Page;
