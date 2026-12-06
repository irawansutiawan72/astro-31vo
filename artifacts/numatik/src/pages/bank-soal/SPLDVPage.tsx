import OlympiadBankPage from "@/components/bank-soal/OlympiadBankPage";
import { latihanOlimpiade } from "@/pages/OlimpiadeSPLDVPage";
import { useLanguage } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import { SPLDV_TRANSLATIONS } from "./SPLDVTranslations";

export default function SPLDVPage() {
  const { language } = useLanguage();
  const translations = pickLang(SPLDV_TRANSLATIONS, language);
  const questions = latihanOlimpiade.map((question, index) => ({
    ...question,
    soal: translations.questions[index]?.soal ?? question.soal,
    options: translations.questions[index]?.options.length
      ? translations.questions[index].options
      : question.options,
  }));

  return (
    <OlympiadBankPage
      title={translations.title}
      topicLabel={translations.topicLabel}
      questionLabel={translations.questionLabel}
      questions={questions}
      backPath="/bank-soal"
      uiText={translations.ui}
    />
  );
}
