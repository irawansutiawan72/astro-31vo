import ExamBrowserTryOutBasePage from "../exam-browser/ExamBrowserTryOutBasePage";
import { tryOut7QuestionsSource } from "@/data/tka/tryOut7QuestionsSource";
import { tryOut7Explanations } from "@/data/tka/tryOut7Explanations";
import { toTryOutQuestions } from "./tryOutQuestionAdapter";

const TKATryOut7Page = () => (
  <ExamBrowserTryOutBasePage
    packageNumber={7}
    questions={toTryOutQuestions(tryOut7QuestionsSource, tryOut7Explanations)}
    contexts={[]}
  />
);

export default TKATryOut7Page;
